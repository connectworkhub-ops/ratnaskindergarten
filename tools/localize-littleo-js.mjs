#!/usr/bin/env node
/**
 * Ratna's Kindergarten — Littleo JavaScript localizer
 * Run from the project root with: node tools/localize-littleo-js.mjs
 *
 * Downloads JavaScript files referenced by the six production HTML pages from
 * demo.casethemes.net and rewrites only script src attributes for successful
 * downloads. Original script order, attributes, inline script blocks and page
 * markup are retained. A small WordPress emoji settings JSON reference is
 * rewritten only when its matching script file is successfully localised.
 *
 * This tool deliberately does NOT remove WordPress, WooCommerce, Elementor,
 * Contact Form 7 or theme scripts. Removal requires a separate interaction
 * audit and browser regression test.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';


const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');
const HOST = 'demo.casethemes.net';
const BASE = 'https://demo.casethemes.net/littleo/';
const JS_DIR = 'littleo-js';
const MANIFEST_OUT = path.join(ROOT, 'tools', 'littleo-js-localization-result.json');
const REPORT_OUT = path.join(ROOT, 'LITTLEO-JS-DOWNLOAD-RESULTS.txt');
const PAGES = (await fs.readdir(PUBLIC)).filter((f) => /^ratna-.*\.html$/i.test(f)).sort();

const stats = {
  pagesScanned: PAGES.length,
  scriptSrcReferences: 0,
  uniqueScriptSources: 0,
  scriptsDownloaded: 0,
  scriptsReused: 0,
  scriptSourcesResolvedViaFallback: 0,
  failedScriptDownloads: 0,
  emojiConfigReferencesLocalised: 0,
  externalReferencesLeftUntouched: 0
};
const results = [];
const failures = [];
const fallbacks = [];
const external = new Set();
const localByKey = new Map();
const pageResults = [];

function canonicalKey(url) { return `${url.origin}${url.pathname}`; }
function isLittleoScript(url) {
  return url.hostname === HOST && (
    url.pathname.startsWith('/littleo/') ||
    url.pathname.startsWith('/wp-content/') ||
    url.pathname.startsWith('/wp-includes/')
  );
}
function safeRelativePath(url) {
  let pathname = decodeURIComponent(url.pathname);
  let namespace;
  if (pathname.startsWith('/littleo/')) {
    namespace = 'littleo';
    pathname = pathname.slice('/littleo/'.length);
  } else if (pathname.startsWith('/wp-content/') || pathname.startsWith('/wp-includes/')) {
    // Gallery contains WordPress scripts requested from the domain root. Keep
    // them separate from similarly named files under /littleo/; they may differ.
    namespace = 'root';
    pathname = pathname.replace(/^\/+/, '');
  } else {
    throw new Error(`Unsupported source path: ${url.pathname}`);
  }
  const clean = path.posix.normalize(`${namespace}/${pathname}`);
  if (!clean || clean === '.' || clean.startsWith('../') || clean.includes('/../')) {
    throw new Error(`Unsafe source path: ${url.pathname}`);
  }
  return clean;
}
function vendorPath(url) {
  const relative = safeRelativePath(url);
  const disk = path.join(PUBLIC, JS_DIR, ...relative.split('/'));
  const localUrl = `/${JS_DIR}/${relative.split('/').map(encodeURIComponent).join('/')}`;
  return { disk, localUrl, relative };
}
function sha256(buffer) { return crypto.createHash('sha256').update(buffer).digest('hex'); }
async function ensureDir(file) { await fs.mkdir(path.dirname(file), { recursive: true }); }
async function readValidCachedScript(file) {
  try {
    const buffer = await fs.readFile(file);
    if (!buffer.length) return null;
    const head = buffer.subarray(0, 1000).toString('utf8').trimStart();
    if (/^(?:<!doctype\s+html|<html\b|<head\b|<body\b)/i.test(head)) return null;
    return buffer;
  } catch { return null; }
}
async function fetchBytes(url) {
  const response = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(45000),
    headers: { 'user-agent': 'RatnaKindergartenJavaScriptLocalizer/1.0' }
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);
  const contentType = response.headers.get('content-type') || '';
  if (/text\/html/i.test(contentType)) throw new Error(`Expected JavaScript but server returned ${contentType}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  if (!buffer.length) throw new Error('Empty response');
  const head = buffer.subarray(0, 1500).toString('utf8').trimStart();
  if (/^(?:<!doctype\s+html|<html\b|<head\b|<body\b)/i.test(head)) {
    throw new Error('Expected JavaScript but received an HTML document (possibly a blocked request or error page).');
  }
  return buffer;
}
async function downloadScript(url, usedBy, sourceKind = 'script-src') {
  const key = canonicalKey(url);
  if (localByKey.has(key)) return localByKey.get(key);

  // Some Gallery HTML contains WordPress-root paths (e.g. /wp-includes/...),
  // although the actual WordPress installation lives under /littleo/.
  // Try the exact source first. Only if it fails, try the same path below
  // /littleo/. This avoids conflating valid root files with install-prefixed ones.
  const candidates = [url];
  if (url.pathname.startsWith('/wp-content/') || url.pathname.startsWith('/wp-includes/')) {
    candidates.push(new URL(`/littleo${url.pathname}${url.search}`, url.origin));
  }

  let lastError = null;
  for (let index = 0; index < candidates.length; index++) {
    const candidate = candidates[index];
    const target = vendorPath(candidate);
    try {
      let buffer = await readValidCachedScript(target.disk);
      let status;
      if (buffer) {
        stats.scriptsReused++;
        status = index === 0 ? 'reused-local-cache' : 'reused-littleo-install-fallback';
      } else {
        buffer = await fetchBytes(candidate);
        await ensureDir(target.disk);
        await fs.writeFile(target.disk, buffer);
        stats.scriptsDownloaded++;
        status = index === 0 ? 'downloaded' : 'downloaded-from-littleo-install-fallback';
      }
      if (index > 0) {
        stats.scriptSourcesResolvedViaFallback++;
        fallbacks.push({
          source: url.href,
          resolvedFrom: candidate.href,
          local: target.localUrl,
          usedBy: [...new Set(usedBy)].sort(),
          reason: 'The domain-root URL failed; the same WordPress-relative path was available under the /littleo/ installation prefix.'
        });
      }
      const record = {
        type: 'javascript', source: url.href, local: target.localUrl,
        bytes: buffer.length, sha256: sha256(buffer), status,
        ...(index > 0 ? { resolvedFrom: candidate.href } : {}),
        sourceKind, usedBy: [...new Set(usedBy)].sort()
      };
      results.push(record);
      localByKey.set(key, target.localUrl);
      return target.localUrl;
    } catch (error) {
      lastError = error;
    }
  }

  stats.failedScriptDownloads++;
  failures.push({ type: 'javascript', url: url.href, sourceKind,
    usedBy: [...new Set(usedBy)].sort(), error: lastError?.message || 'Unknown download error' });
  return null;
}
function resolveLittleo(value) {
  const cleaned = String(value || '').replace(/&amp;/g, '&').trim();
  if (!cleaned || /^(?:data:|blob:|javascript:|#)/i.test(cleaned)) return null;
  let url;
  try { url = new URL(cleaned, BASE); } catch { return null; }
  return isLittleoScript(url) ? url : null;
}
function collectScriptTags(html) {
  const tags = [];
  const re = /<script\b[^>]*>/gi;
  let m;
  while ((m = re.exec(html))) tags.push({ tag: m[0], start: m.index, end: re.lastIndex });
  return tags;
}

// First collect unique explicit script src URLs and where each one is used.
const usage = new Map();
for (const pageName of PAGES) {
  const html = await fs.readFile(path.join(PUBLIC, pageName), 'utf8');
  for (const item of collectScriptTags(html)) {
    const srcMatch = item.tag.match(/\bsrc\s*=\s*(["'])(.*?)\1/i);
    if (!srcMatch) continue;
    stats.scriptSrcReferences++;
    const value = srcMatch[2];
    const url = resolveLittleo(value);
    if (url) {
      const key = canonicalKey(url);
      if (!usage.has(key)) usage.set(key, { url, pages: new Set() });
      usage.get(key).pages.add(pageName);
    } else if (/^https?:\/\//i.test(value) || value.startsWith('//')) {
      external.add(value);
    }
  }
}

// Include the WordPress emoji fallback source stored in inline JSON settings.
// It is downloaded and changed only when it is a Littleo-hosted JS resource.
const emojiConfigs = [];
for (const pageName of PAGES) {
  const disk = path.join(PUBLIC, pageName);
  const html = await fs.readFile(disk, 'utf8');
  const re = /(<script\b(?=[^>]*\bid\s*=\s*(["'])wp-emoji-settings\2)[^>]*>)([\s\S]*?)(<\/script\s*>)/i;
  const match = html.match(re);
  if (!match) continue;
  try {
    const config = JSON.parse(match[3].trim());
    const source = config?.source?.concatemoji;
    const url = resolveLittleo(source);
    if (url) {
      const key = canonicalKey(url);
      if (!usage.has(key)) usage.set(key, { url, pages: new Set() });
      usage.get(key).pages.add(pageName);
      emojiConfigs.push({ pageName, key, url });
    } else if (source && /^https?:\/\//i.test(source)) {
      external.add(source);
    }
  } catch (error) {
    failures.push({ type: 'emoji-config', page: pageName, error: `Could not parse wp-emoji-settings JSON: ${error.message}` });
  }
}
stats.uniqueScriptSources = usage.size;

// Download in a stable order to keep reports reproducible and avoid excessive
// parallel requests to the source host.
for (const [key, item] of [...usage.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  await downloadScript(item.url, [...item.pages], emojiConfigs.some(x => x.key === key) ? 'script-src-and-emoji-config' : 'script-src');
}

// Rewrite successful script src attributes only; preserve order and all other
// attributes. Failed requests keep their original URLs so no broken local path
// is introduced.
for (const pageName of PAGES) {
  const disk = path.join(PUBLIC, pageName);
  const before = await fs.readFile(disk, 'utf8');
  let html = before;
  const tags = collectScriptTags(html);
  let rewrittenCount = 0;
  for (const item of tags.reverse()) {
    const srcMatch = item.tag.match(/\bsrc\s*=\s*(["'])(.*?)\1/i);
    if (!srcMatch) continue;
    const url = resolveLittleo(srcMatch[2]);
    if (!url) continue;
    const local = localByKey.get(canonicalKey(url));
    if (!local) continue;
    const newTag = item.tag.replace(srcMatch[0], `src="${local}"`);
    if (newTag !== item.tag) {
      html = html.slice(0, item.start) + newTag + html.slice(item.end);
      rewrittenCount++;
    }
  }

  // Update the emoji fallback URL in JSON only if the corresponding JS file
  // was saved. JSON is kept valid and all other keys/values remain unchanged.
  const emojiRe = /(<script\b(?=[^>]*\bid\s*=\s*(["'])wp-emoji-settings\2)[^>]*>)([\s\S]*?)(<\/script\s*>)/i;
  const emojiMatch = html.match(emojiRe);
  if (emojiMatch) {
    try {
      const config = JSON.parse(emojiMatch[3].trim());
      const sourceValue = config?.source?.concatemoji;
      const emojiUrl = resolveLittleo(sourceValue);
      const local = emojiUrl ? localByKey.get(canonicalKey(emojiUrl)) : null;
      if (local && config.source.concatemoji !== local) {
        const updatedBody = emojiMatch[3].replace(
          /(\"concatemoji\"\s*:\s*)(["']).*?\2/,
          (_match, prefix, quote) => `${prefix}${quote}${local}${quote}`
        );
        const replacement = `${emojiMatch[1]}${updatedBody}${emojiMatch[4]}`;
        html = html.replace(emojiRe, replacement);
        stats.emojiConfigReferencesLocalised++;
      }
    } catch (error) {
      failures.push({ type: 'emoji-config-rewrite', page: pageName, error: error.message });
    }
  }

  if (html !== before) await fs.writeFile(disk, html, 'utf8');
  pageResults.push({ page: pageName, scriptSrcReferences: collectScriptTags(before).filter(x => /\bsrc\s*=/i.test(x.tag)).length, scriptSrcRewritten: rewrittenCount, changed: html !== before });
}

stats.externalReferencesLeftUntouched = external.size;
const manifest = {
  generatedAt: new Date().toISOString(),
  projectBaseline: 'V6.5.0',
  note: 'Only successful Littleo-hosted JavaScript sources are rewritten. Script order and all non-src attributes are preserved. Failed resources remain at their original source URLs. WordPress/WooCommerce/Elementor scripts are not removed in this pass.',
  stats, pages: pageResults, results, fallbacks, failures,
  externalReferencesLeftUntouched: [...external].sort()
};
await fs.mkdir(path.dirname(MANIFEST_OUT), { recursive: true });
await fs.writeFile(MANIFEST_OUT, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
const lines = [
  'Ratna Kindergarten — Littleo JavaScript localisation result',
  `Generated: ${manifest.generatedAt}`,
  `Production pages scanned: ${stats.pagesScanned}`,
  `Script src references scanned: ${stats.scriptSrcReferences}`,
  `Unique Littleo script sources (including emoji fallback config): ${stats.uniqueScriptSources}`,
  `JavaScript files downloaded: ${stats.scriptsDownloaded}`,
  `JavaScript files reused: ${stats.scriptsReused}`,
  `Root-path sources resolved through /littleo/ fallback: ${stats.scriptSourcesResolvedViaFallback}`,
  `Failed JavaScript downloads: ${stats.failedScriptDownloads}`,
  `Emoji fallback config references localised: ${stats.emojiConfigReferencesLocalised}`,
  `External non-Littleo script references left untouched: ${stats.externalReferencesLeftUntouched}`,
  '', 'Page rewrite status:',
  ...pageResults.map(x => `- ${x.page}: ${x.scriptSrcRewritten} script src value(s) rewritten`),
  '', 'Failures:',
  ...(failures.length ? failures.map(x => `- ${x.type}: ${x.url || x.page || ''} — ${x.error}`) : ['- None']),
  '', 'Root-path fallbacks:',
  ...(fallbacks.length ? fallbacks.map(x => `- ${x.source} -> ${x.local} (fetched/reused from ${x.resolvedFrom})`) : ['- None']),
  '', 'External references left untouched:',
  ...(external.size ? [...external].sort().map(x => `- ${x}`) : ['- None']),
  '', 'Downloaded/reused sources:',
  ...(results.length ? results.map(x => `- ${x.source} -> ${x.local} (${x.status}; ${x.bytes} bytes; sha256 ${x.sha256})`) : ['- None'])
];
await fs.writeFile(REPORT_OUT, lines.join('\n') + '\n', 'utf8');
console.log(lines.join('\n'));
console.log(`\nDetailed manifest: ${path.relative(ROOT, MANIFEST_OUT)}`);
