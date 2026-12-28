import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

// Run from the project root with: node tools/localize-littleo-media.mjs
// Downloads only image/media files from the Littleo uploads directory.
// Rewrites references only for files that were successfully downloaded and verified.

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, '..');
const publicDir = path.join(projectRoot, 'public');
const manifestPath = path.join(scriptDir, 'littleo-media-manifest.json');
const outputRoot = path.join(publicDir, 'ratna-assets', 'media');
const stagingRoot = path.join(projectRoot, '.littleo-media-staging');
const reportPath = path.join(projectRoot, 'LITTLEO-MEDIA-DOWNLOAD-RESULTS.txt');
const allowedExt = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.avif']);
const concurrency = 4;
const retries = 2;

function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
async function walk(dir) {
  const out = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const ent of entries) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (['node_modules', '.next', '.git', 'ratna-assets'].includes(ent.name)) continue;
      out.push(...await walk(full));
    } else if (ent.isFile() && /\.(html|css|js|jsx|json)$/i.test(ent.name)) out.push(full);
  }
  return out;
}
function normalizeAssetUrl(raw) {
  const cleaned = raw.replace(/&amp;/g, '&').replace(/[;,]+$/, '');
  let u;
  try { u = new URL(cleaned); } catch { return null; }
  if (u.hostname !== 'demo.casethemes.net' || !u.pathname.startsWith('/littleo/wp-content/uploads/')) return null;
  if (!allowedExt.has(path.extname(u.pathname).toLowerCase())) return null;
  return { url: `${u.origin}${u.pathname}`, pathname: u.pathname };
}
function relativeTarget(pathname) {
  const rel = pathname.split('/wp-content/uploads/')[1];
  return rel ? path.join(outputRoot, ...rel.split('/')) : null;
}
function localPublicUrl(pathname) {
  const rel = pathname.split('/wp-content/uploads/')[1];
  return `/ratna-assets/media/${rel.split('/').map(encodeURIComponent).join('/')}`;
}
async function downloadOne(asset) {
  const target = relativeTarget(asset.pathname);
  const rel = path.relative(projectRoot, target);
  const tempTarget = path.join(stagingRoot, rel);
  await fs.mkdir(path.dirname(tempTarget), { recursive: true });
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(asset.url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 RatnaKindergartenAssetLocalizer/1.0',
          'Referer': 'https://demo.casethemes.net/littleo/'
        },
        signal: AbortSignal.timeout(30000)
      });
      if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);
      const type = (response.headers.get('content-type') || '').toLowerCase();
      if (type.includes('text/html')) throw new Error(`Unexpected HTML response (${type})`);
      const buf = Buffer.from(await response.arrayBuffer());
      if (!buf.length) throw new Error('Empty response body');
      await fs.writeFile(tempTarget, buf);
      return { ...asset, ok: true, bytes: buf.length, sha256: crypto.createHash('sha256').update(buf).digest('hex'), tempTarget, target, type };
    } catch (err) {
      lastError = err;
      if (attempt < retries) await sleep(800 * (attempt + 1));
    }
  }
  return { ...asset, ok: false, error: String(lastError?.message || lastError) };
}
async function runPool(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      results[i] = await fn(items[i]);
      console.log(`${i + 1}/${items.length} ${results[i].ok ? 'OK' : 'FAIL'} ${items[i].url}`);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function main() {
  const rawManifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  const unique = new Map();
  for (const entry of rawManifest.assets || []) {
    const n = normalizeAssetUrl(entry.url);
    if (n) unique.set(n.url, n);
  }
  const assets = [...unique.values()];
  if (!assets.length) throw new Error('No Littleo image/media URLs were found in the manifest.');
  await fs.rm(stagingRoot, { recursive: true, force: true });
  await fs.mkdir(stagingRoot, { recursive: true });
  console.log(`Downloading ${assets.length} unique Littleo image/media files...`);
  const results = await runPool(assets, concurrency, downloadOne);
  const successes = results.filter(x => x.ok);
  const failures = results.filter(x => !x.ok);

  // Promote verified downloads into public only after all transfers are complete.
  for (const item of successes) {
    await fs.mkdir(path.dirname(item.target), { recursive: true });
    await fs.copyFile(item.tempTarget, item.target);
  }

  // Rewrite references only for successful downloads. Failed files remain untouched remotely.
  if (successes.length) {
    const replacement = new Map(successes.map(x => [x.url, localPublicUrl(x.pathname)]));
    const textFiles = await walk(publicDir);
    let rewrittenFiles = 0;
    let replacementCount = 0;
    const remoteRx = /https?:\/\/demo\.casethemes\.net\/littleo\/wp-content\/uploads\/[^\s"'<>\)]+/gi;
    for (const file of textFiles) {
      let content = await fs.readFile(file, 'utf8');
      let changed = false;
      const next = content.replace(remoteRx, raw => {
        const n = normalizeAssetUrl(raw);
        if (!n) return raw;
        const local = replacement.get(n.url);
        if (!local) return raw;
        changed = true;
        replacementCount++;
        return local;
      });
      if (changed) {
        await fs.writeFile(file, next, 'utf8');
        rewrittenFiles++;
      }
    }
    console.log(`Rewrote ${replacementCount} media references across ${rewrittenFiles} files.`);
  }

  const lines = [
    'Ratna Kindergarten — Littleo Media Localisation Result',
    `Project: ${projectRoot}`,
    `Assets in manifest: ${assets.length}`,
    `Downloaded successfully: ${successes.length}`,
    `Failed: ${failures.length}`,
    '',
    'Successful files:',
    ...successes.map(x => `OK ${x.url} -> ${localPublicUrl(x.pathname)} (${x.bytes} bytes; sha256 ${x.sha256})`),
    '',
    'Failed files:',
    ...failures.map(x => `FAIL ${x.url} :: ${x.error}`),
    '',
    'Only successful assets were rewritten to local references. Re-run this script after resolving failed downloads.'
  ];
  await fs.writeFile(reportPath, lines.join('\n'), 'utf8');
  await fs.rm(stagingRoot, { recursive: true, force: true });
  console.log(`\nResult report written to: ${reportPath}`);
  console.log(`Local assets folder: ${outputRoot}`);
  if (failures.length) process.exitCode = 1;
}

main().catch(err => {
  console.error('Localisation failed:', err);
  process.exitCode = 1;
});
