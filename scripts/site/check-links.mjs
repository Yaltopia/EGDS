// SPDX-License-Identifier: MIT
/**
 * Fails if any relative href or src in an HTML page under site/ points at a file that does not exist,
 * or if a page uses the same id twice. A repeated id breaks aria-labelledby, aria-describedby and
 * label for: assistive technology finds only the first element with that id.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = join(dirname(fileURLToPath(import.meta.url)), '../../site');
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const broken = [];
const repeated = [];
let pages = 0;
for (const file of walk(SITE).filter((f) => f.endsWith('.html'))) {
  pages++;
  const page = file.slice(SITE.length + 1).replaceAll('\\', '/');
  const html = readFileSync(file, 'utf8').replace(/<template[\s\S]*?<\/template>/g, '');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|#|data:)/.test(url)) continue;
    let target = normalize(join(dirname(file), url.split(/[?#]/)[0]));
    if (url.endsWith('/')) target = join(target, 'index.html');
    if (!existsSync(target)) broken.push(`${page} → ${url}`);
  }
  // Templates are inert until cloned, and scripts only hold strings, so neither counts.
  const markup = html.replace(/<script\b[\s\S]*?<\/script>/g, '');
  const seen = new Set();
  for (const [, id] of markup.matchAll(/\sid="([^"]+)"/g)) {
    if (seen.has(id)) repeated.push(`${page} → id="${id}"`);
    seen.add(id);
  }
}
if (broken.length) {
  console.error(`✖ ${broken.length} broken link(s):\n  ${[...new Set(broken)].join('\n  ')}`);
}
if (repeated.length) {
  console.error(`✖ ${repeated.length} repeated id(s):\n  ${[...new Set(repeated)].join('\n  ')}`);
}
if (broken.length || repeated.length) process.exit(1);
console.log(`✔ All relative links resolve and every id is unique in ${pages} pages.`);
