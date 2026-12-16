// SPDX-License-Identifier: MIT
/** First-load page budgets. Resource bytes are gzipped at level 9, matching weight.mjs. */
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

export const PAGE_BUDGET = 200 * 1024;
export const SEARCH_INDEX_BUDGET = 8 * 1024;
const gz = (value) => gzipSync(value, { level: 9 }).length;
const EXTENSIONS = new Set(['.css', '.js', '.woff', '.woff2', '.ttf', '.otf', '.svg', '.png', '.jpg', '.jpeg', '.webp']);
const URL_RE = /(?:href|src)=["']([^"']+)["']/g;
const CSS_URL_RE = /url\(["']?([^"')]+)["']?\)/g;
const FONT_FACE_RE = /@font-face\s*\{([\s\S]*?)\}/g;
const RANGE_RE = /U\+([0-9A-F]+)(?:-([0-9A-F]+))?/gi;

function filesUnder(dir, extension) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...filesUnder(file, extension));
    else if (!extension || file.endsWith(extension)) out.push(file);
  }
  return out;
}

function visibleText(html) {
  return html.replace(/<head[\s\S]*?<\/head>/gi, '').replace(/<(script|style|template|noscript)[^>]*>[\s\S]*?<\/\1>/gi, '').replace(/<[^>]+>/g, ' ');
}

function rangesOf(value) {
  return [...value.matchAll(RANGE_RE)].map(([, from, to]) => [parseInt(from, 16), parseInt(to ?? from, 16)]);
}

function matchesVisibleText(text, ranges) {
  for (const char of text) {
    const code = char.codePointAt(0);
    if (ranges.some(([from, to]) => code >= from && code <= to)) return true;
  }
  return false;
}

function localResource(root, from, href) {
  if (!href || href.startsWith('#') || /^(?:https?:|data:|mailto:|javascript:)/i.test(href)) return null;
  const file = resolve(from, href.split('#')[0].split('?')[0]);
  return file.startsWith(root) && EXTENSIONS.has(extname(file)) ? file : null;
}

function pageWeight(root, file) {
  const html = readFileSync(file, 'utf8');
  const resources = new Map();
  const add = (resource, kind) => {
    if (!resource || resources.has(resource)) return;
    resources.set(resource, { kind, bytes: gz(readFileSync(resource)) });
  };
  const pageDir = dirname(file);
  const linkedCss = [];
  for (const [, href] of html.matchAll(URL_RE)) {
    const resource = localResource(root, pageDir, href);
    if (!resource) continue;
    const extension = extname(resource);
    const kind = extension === '.css' ? 'css' : extension === '.js' ? 'js' : ['.woff', '.woff2', '.ttf', '.otf'].includes(extension) ? 'fonts' : 'assets';
    add(resource, kind);
    if (kind === 'css') linkedCss.push(resource);
  }
  const text = visibleText(html);
  for (const css of linkedCss) {
    const source = readFileSync(css, 'utf8');
    const cssWithoutFaces = source.replace(FONT_FACE_RE, '').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [, body] of source.matchAll(FONT_FACE_RE)) {
      if (/font-display\s*:\s*optional/i.test(body)) continue;
      const ranges = rangesOf(body.match(/unicode-range\s*:\s*([^;]+)/i)?.[1] ?? 'U+0-10FFFF');
      if (!matchesVisibleText(text, ranges)) continue;
      const family = body.match(/font-family\s*:\s*["']?([^,"';]+)["']?/i)?.[1]?.trim();
      if (family && !cssWithoutFaces.includes(`"${family}"`) && !cssWithoutFaces.includes(`'${family}'`)) continue;
      for (const [, href] of body.matchAll(CSS_URL_RE)) add(localResource(root, dirname(css), href), 'fonts');
    }
  }
  const parts = { html: gz(html), css: 0, js: 0, fonts: 0, assets: 0 };
  for (const { kind, bytes } of resources.values()) parts[kind] += bytes;
  return { file, parts, total: Object.values(parts).reduce((sum, bytes) => sum + bytes, 0), resources };
}

const format = (bytes) => (bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`);

export function measurePages(root) {
  return filesUnder(join(root, 'site'), '.html').filter((file) => file.endsWith('/index.html')).map((file) => pageWeight(root, file)).sort((a, b) => relative(join(root, 'site'), a.file).localeCompare(relative(join(root, 'site'), b.file)));
}

export function checkPageBudgets(root) {
  const pages = measurePages(root);
  console.log('\nPage first-load budget (gzipped, HTML + CSS + JS + fonts + local assets)');
  console.log('page'.padEnd(48) + 'html'.padStart(10) + 'css'.padStart(10) + 'js'.padStart(10) + 'fonts'.padStart(10) + 'assets'.padStart(10) + 'total'.padStart(10));
  for (const page of pages) {
    const name = relative(join(root, 'site'), page.file);
    const { parts } = page;
    console.log(name.padEnd(48) + [parts.html, parts.css, parts.js, parts.fonts, parts.assets, page.total].map(format).map((value) => value.padStart(10)).join(''));
  }
  const over = pages.filter((page) => page.total > PAGE_BUDGET);
  const indexes = filesUnder(join(root, 'site/search'), '.json').sort().map((file) => ({ file, bytes: gz(readFileSync(file)) }));
  console.log('\nSearch index budget (gzipped; fetched only when search opens)');
  for (const index of indexes) console.log(`${relative(join(root, 'site'), index.file).padEnd(24)}${format(index.bytes).padStart(10)}`);
  const largeIndexes = indexes.filter((index) => index.bytes > SEARCH_INDEX_BUDGET);
  if (over.length || largeIndexes.length) {
    console.error(`\n✖ Page budget limit is ${format(PAGE_BUDGET)}.`);
    for (const page of over) {
      console.error(`  ${relative(join(root, 'site'), page.file)}: ${format(page.total)} total`);
      for (const [resource, data] of [...page.resources].sort((a, b) => b[1].bytes - a[1].bytes).slice(0, 5)) console.error(`    ${relative(root, resource)}: ${format(data.bytes)} gzipped (${data.kind})`);
    }
    for (const index of largeIndexes) console.error(`  ${relative(join(root, 'site'), index.file)}: ${format(index.bytes)} exceeds ${format(SEARCH_INDEX_BUDGET)}`);
    return false;
  }
  console.log(`✔ ${pages.length} pages within ${format(PAGE_BUDGET)}; ${indexes.length} search indexes within ${format(SEARCH_INDEX_BUDGET)}.`);
  return true;
}
