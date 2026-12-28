#!/usr/bin/env node
/**
 * Ratna's Kindergarten — Littleo CSS dependency localizer
 * Run from the project root with: node tools/localize-littleo-css.mjs
 *
 * Downloads Littleo-hosted stylesheets and their same-host CSS imports/url() assets.
 * A stylesheet href is rewritten only after its file downloads successfully.
 * Failed resources retain the original remote URL so this tool never creates
 * broken local references by pretending an unavailable file exists.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');
const HOST = 'demo.casethemes.net';
const PREFIX = '/littleo/';
const VENDOR_DIR = 'littleo-vendor';
const MANIFEST_OUT = path.join(ROOT, 'tools', 'littleo-css-localization-result.json');
const REPORT_OUT = path.join(ROOT, 'LITTLEO-CSS-DOWNLOAD-RESULTS.txt');
const PAGES = (await fs.readdir(PUBLIC)).filter((f) => /^ratna-.*\.html$/i.test(f)).sort();

// Original Littleo source locations for the local CSS files already bundled in
// V6.4.0. These origins are used only to resolve CSS-relative font/image URLs;
// the existing Ratna CSS files themselves are preserved.
const LOCAL_CSS_ORIGINS = {
  '/littleo-css/main.css': 'https://demo.casethemes.net/littleo/wp-content/plugins/case-addons/assets/css/main.css',
  '/littleo-css/font-awesome-pro.css': 'https://demo.casethemes.net/littleo/wp-content/plugins/case-addons/assets/libs/font-awesome-pro/css/all.min.css',
  '/littleo-css/contact-form-7.css': 'https://demo.casethemes.net/littleo/wp-content/plugins/contact-form-7/includes/css/styles.css',
  '/littleo-css/custom-frontend.min.css': 'https://demo.casethemes.net/littleo/wp-content/uploads/elementor/css/custom-frontend.min.css',
  '/littleo-css/grid.css': 'https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/css/grid.css',
  '/littleo-css/hint.min.css': 'https://demo.casethemes.net/littleo/wp-content/plugins/woo-smart-compare/assets/libs/hint/hint.min.css',
  '/littleo-css/perfect-scrollbar.css': 'https://demo.casethemes.net/littleo/wp-content/plugins/woo-smart-compare/assets/libs/perfect-scrollbar/css/custom-theme.css',
  '/littleo-css/theme-style.css': 'https://demo.casethemes.net/littleo/wp-content/themes/littleo/assets/css/style.css',
  '/littleo-css/post-7.css': 'https://demo.casethemes.net/littleo/wp-content/uploads/elementor/css/post-7.css',
  '/littleo-css/post-12.css': 'https://demo.casethemes.net/littleo/wp-content/uploads/elementor/css/post-12.css',
  '/littleo-css/post-31.css': 'https://demo.casethemes.net/littleo/wp-content/uploads/elementor/css/post-31.css',
  '/littleo-css/post-73.css': 'https://demo.casethemes.net/littleo/wp-content/uploads/elementor/css/post-73.css',
  '/littleo-css/post-90.css': 'https://demo.casethemes.net/littleo/wp-content/uploads/elementor/css/post-90.css',
  '/littleo-css/post-1423.css': 'https://demo.casethemes.net/littleo/wp-content/uploads/elementor/css/post-1423.css',
  '/littleo-css/post-1893.css': 'https://demo.casethemes.net/littleo/wp-content/uploads/elementor/css/post-1893.css',
  '/littleo-css/post-1895.css': 'https://demo.casethemes.net/littleo/wp-content/uploads/elementor/css/post-1895.css',
  '/littleo-css/post-3221.css': 'https://demo.casethemes.net/littleo/wp-content/uploads/elementor/css/post-3221.css'
};

const stats = { cssDownloaded: 0, assetsDownloaded: 0, cssFailed: 0, assetsFailed: 0, cssReused: 0, assetsReused: 0 };
const results = [];
const external = new Set();
const failed = [];
const cssLocalByKey = new Map();
const cssDone = new Set();
const cssInProgress = new Set();
const assetDone = new Set();

function sourceKey(url) { return `${url.origin}${url.pathname}`; }
function safeRelativePath(url) {
  let pathname = decodeURIComponent(url.pathname);
  if (pathname.startsWith(PREFIX)) pathname = pathname.slice(PREFIX.length);
  pathname = pathname.replace(/^\/+/, '');
  const clean = path.posix.normalize(pathname);
  if (!clean || clean === '.' || clean.startsWith('../') || clean.includes('/../')) {
    throw new Error(`Unsafe source path: ${url.pathname}`);
  }
  return clean;
}
function vendorPath(url) {
  const relative = safeRelativePath(url);
  const disk = path.join(PUBLIC, VENDOR_DIR, ...relative.split('/'));
  const localUrl = `/${VENDOR_DIR}/${relative.split('/').map(encodeURIComponent).join('/')}`;
  return { disk, localUrl, relative };
}
function existingMediaPath(url) {
  const m = url.pathname.match(/\/wp-content\/uploads\/(2026)\/(0[789])\/(.+)$/i);
  if (!m) return null;
  const relative = `ratna-assets/media/${m[1]}/${m[2]}/${m[3]}`;
  const disk = path.join(PUBLIC, ...relative.split('/'));
  return { disk, localUrl: `/${relative.split('/').map(encodeURIComponent).join('/')}` };
}
function isLittleo(url) { return url.hostname === HOST && (url.pathname.startsWith(PREFIX) || url.pathname.startsWith('/wp-content/')); }
function isProjectLocalAsset(value) {
  return /^\/(ratna-assets|images|illustrations|logo|littleo-css|littleo-vendor|shared)(\/|$)/i.test(value);
}
function sha256(buffer) { return crypto.createHash('sha256').update(buffer).digest('hex'); }
async function ensureDir(file) { await fs.mkdir(path.dirname(file), { recursive: true }); }
async function fetchBytes(url) {
  const response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(45000), headers: { 'user-agent': 'RatnaKindergartenAssetLocalizer/1.0' } });
  if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  if (!buffer.length) throw new Error('Empty response');
  return buffer;
}
async function downloadAsset(url) {
  const media = existingMediaPath(url);
  if (media) {
    try {
      await fs.access(media.disk);
      stats.assetsReused++;
      results.push({ type: 'asset', source: url.href, local: media.localUrl, status: 'reused-existing-ratna-media' });
      return media.localUrl;
    } catch {}
  }
  const key = sourceKey(url);
  if (assetDone.has(key)) return vendorPath(url).localUrl;
  const target = vendorPath(url);
  try {
    try {
      await fs.access(target.disk);
      stats.assetsReused++;
      assetDone.add(key);
      results.push({ type: 'asset', source: url.href, local: target.localUrl, status: 'reused-local-cache' });
      return target.localUrl;
    } catch {}
    const bytes = await fetchBytes(url);
    await ensureDir(target.disk);
    await fs.writeFile(target.disk, bytes);
    stats.assetsDownloaded++;
    assetDone.add(key);
    results.push({ type: 'asset', source: url.href, local: target.localUrl, bytes: bytes.length, sha256: sha256(bytes), status: 'downloaded' });
    return target.localUrl;
  } catch (error) {
    stats.assetsFailed++;
    failed.push({ type: 'asset', url: url.href, error: error.message });
    return null;
  }
}
function parseCssUrlRefs(css) {
  const refs = [];
  const re = /url\(\s*(['"]?)(.*?)\1\s*\)/gi;
  let m;
  while ((m = re.exec(css))) {
    const value = m[2].trim();
    if (!value || /^(data:|blob:|#)/i.test(value) || isProjectLocalAsset(value)) continue;
    refs.push({ value, start: m.index, end: re.lastIndex });
  }
  return refs;
}
function parseImports(css) {
  const refs = [];
  const re = /@import\s+(?:url\(\s*)?(['"]?)([^'"\)\s;]+)\1\s*\)?([^;]*);/gi;
  let m;
  while ((m = re.exec(css))) refs.push({ value: m[2], suffix: m[3] || '', start: m.index, end: re.lastIndex });
  return refs;
}
async function saveStylesheet(url) {
  const key = sourceKey(url);
  if (cssDone.has(key)) return cssLocalByKey.get(key) || vendorPath(url).localUrl;
  if (cssInProgress.has(key)) return cssLocalByKey.get(key) || vendorPath(url).localUrl;
  cssInProgress.add(key);
  const target = vendorPath(url);
  try {
    let original;
    try {
      original = await fs.readFile(target.disk, 'utf8');
      stats.cssReused++;
    } catch {
      const bytes = await fetchBytes(url);
      original = bytes.toString('utf8');
      if (/^\s*(?:<!doctype\s+html|<html\b)/i.test(original.slice(0, 500))) {
        throw new Error('Expected a CSS response but received an HTML document.');
      }
      await ensureDir(target.disk);
      await fs.writeFile(target.disk, original, 'utf8');
      stats.cssDownloaded++;
    }
    cssLocalByKey.set(key, target.localUrl);

    // Resolve @import first, keeping the imported CSS beside its source-path mirror.
    let rewritten = original;
    const imports = parseImports(original);
    for (const imp of imports.reverse()) {
      let resolved;
      try { resolved = new URL(imp.value, url); } catch { continue; }
      if (!isLittleo(resolved)) { external.add(resolved.href); continue; }
      const local = await saveStylesheet(resolved);
      if (local) rewritten = rewritten.slice(0, imp.start) + `@import url("${local}")${imp.suffix};` + rewritten.slice(imp.end);
      else rewritten = rewritten.slice(0, imp.start) + `@import url("${resolved.href}")${imp.suffix};` + rewritten.slice(imp.end);
    }

    // Download same-host font/image/CSS url() resources. Existing V6.4 media
    // is reused from /ratna-assets/media rather than duplicated.
    const urls = parseCssUrlRefs(rewritten);
    for (const ref of urls.reverse()) {
      let resolved;
      try { resolved = new URL(ref.value, url); } catch { continue; }
      if (!isLittleo(resolved)) { external.add(resolved.href); continue; }
      const local = resolved.pathname.toLowerCase().endsWith('.css')
        ? await saveStylesheet(resolved)
        : await downloadAsset(resolved);
      const replacement = local || resolved.href;
      rewritten = rewritten.slice(0, ref.start) + `url("${replacement}")` + rewritten.slice(ref.end);
    }
    await fs.writeFile(target.disk, rewritten, 'utf8');
    cssDone.add(key);
    results.push({ type: 'css', source: url.href, local: target.localUrl, bytes: Buffer.byteLength(rewritten), sha256: sha256(Buffer.from(rewritten)), status: 'downloaded-or-reused' });
    return target.localUrl;
  } catch (error) {
    stats.cssFailed++;
    failed.push({ type: 'css', url: url.href, error: error.message });
    return null;
  } finally {
    cssInProgress.delete(key);
  }
}

// Also inspect CSS already local in V6.4.0. Their relative url() paths
// were written for the original Littleo directory tree, so resolve against
// the original stylesheet URL and rewrite only after each asset is saved.
const localCssResults = [];
for (const [localHref, source] of Object.entries(LOCAL_CSS_ORIGINS)) {
  const disk = path.join(PUBLIC, ...localHref.replace(/^\//, '').split('/'));
  let css;
  try { css = await fs.readFile(disk, 'utf8'); } catch { continue; }
  const sourceUrl = new URL(source);
  const before = css;
  const imports = parseImports(css);
  for (const imp of imports.reverse()) {
    let resolved;
    try { resolved = new URL(imp.value, sourceUrl); } catch { continue; }
    if (!isLittleo(resolved)) { external.add(resolved.href); continue; }
    const local = await saveStylesheet(resolved);
    const replacement = local ? `@import url(\"${local}\")${imp.suffix};` : `@import url(\"${resolved.href}\")${imp.suffix};`;
    css = css.slice(0, imp.start) + replacement + css.slice(imp.end);
  }
  const refs = parseCssUrlRefs(css);
  for (const ref of refs.reverse()) {
    let resolved;
    try { resolved = new URL(ref.value, sourceUrl); } catch { continue; }
    if (!isLittleo(resolved)) { external.add(resolved.href); continue; }
    const local = resolved.pathname.toLowerCase().endsWith('.css')
      ? await saveStylesheet(resolved)
      : await downloadAsset(resolved);
    css = css.slice(0, ref.start) + `url(\"${local || resolved.href}\")` + css.slice(ref.end);
  }
  if (css !== before) await fs.writeFile(disk, css, 'utf8');
  localCssResults.push({ file: localHref, dependenciesUpdated: css !== before });
}

const pageResults = [];
for (const pageName of PAGES) {
  const disk = path.join(PUBLIC, pageName);
  let html = await fs.readFile(disk, 'utf8');
  const before = html;
  const tagRe = /<link\b[^>]*>/gi;
  const tags = [...html.matchAll(tagRe)];
  for (const match of tags.reverse()) {
    const tag = match[0];
    if (!/\brel\s*=\s*(['"])[^'"]*\bstylesheet\b[^'"]*\1/i.test(tag)) continue;
    const hrefMatch = tag.match(/\bhref\s*=\s*(['"])(.*?)\1/i);
    if (!hrefMatch) continue;
    const rawHref = hrefMatch[2];
    let url;
    try { url = new URL(rawHref, 'https://demo.casethemes.net/littleo/'); } catch { continue; }
    if (!isLittleo(url)) continue;
    const local = await saveStylesheet(url);
    if (local) {
      const newTag = tag.replace(hrefMatch[0], `href="${local}"`);
      html = html.slice(0, match.index) + newTag + html.slice(match.index + tag.length);
    }
  }
  if (html !== before) await fs.writeFile(disk, html, 'utf8');
  pageResults.push({ page: pageName, rewritten: html !== before });
}

const manifest = {
  generatedAt: new Date().toISOString(),
  projectBaseline: 'V6.4.0',
  note: 'Only successful Littleo-hosted stylesheets are rewritten. Failed CSS links remain remote; failed CSS asset URLs remain absolute remote URLs.',
  stats, localCssResults, pages: pageResults, results, failed, externalReferencesLeft: [...external].sort()
};
await fs.mkdir(path.dirname(MANIFEST_OUT), { recursive: true });
await fs.writeFile(MANIFEST_OUT, JSON.stringify(manifest, null, 2), 'utf8');
const lines = [
  'Ratna Kindergarten — Littleo CSS localisation result',
  `Generated: ${manifest.generatedAt}`,
  `Production pages scanned: ${PAGES.length}`,
  `Stylesheets downloaded: ${stats.cssDownloaded}`,
  `Stylesheets reused: ${stats.cssReused}`,
  `CSS assets downloaded: ${stats.assetsDownloaded}`,
  `CSS assets reused (including V6.4 local media): ${stats.assetsReused}`,
  `Failed stylesheet downloads: ${stats.cssFailed}`,
  `Failed CSS asset downloads: ${stats.assetsFailed}`,
  `External non-Littleo URLs left untouched: ${external.size}`,
  '',
  'Page rewrite status:',
  ...pageResults.map(x => `- ${x.page}: ${x.rewritten ? 'updated' : 'no change'}`),
  '', 'Failures:',
  ...(failed.length ? failed.map(x => `- ${x.type}: ${x.url} — ${x.error}`) : ['- None']),
  '', 'External references left untouched:',
  ...(external.size ? [...external].sort().map(x => `- ${x}`) : ['- None'])
];
await fs.writeFile(REPORT_OUT, lines.join('\n') + '\n', 'utf8');
console.log(lines.join('\n'));
console.log(`\nDetailed manifest: ${path.relative(ROOT, MANIFEST_OUT)}`);
