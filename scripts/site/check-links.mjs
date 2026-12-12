// SPDX-License-Identifier: MIT
/** Fails if any relative href or src in an HTML page under site/ points at a file that does not exist. */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = join(dirname(fileURLToPath(import.meta.url)), '../../site');
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const broken = [];
let pages = 0;
for (const file of walk(SITE).filter((f) => f.endsWith('.html'))) {
  pages++;
  const html = readFileSync(file, 'utf8').replace(/<template[\s\S]*?<\/template>/g, '');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|#|data:)/.test(url)) continue;
    let target = normalize(join(dirname(file), url.split(/[?#]/)[0]));
    if (url.endsWith('/')) target = join(target, 'index.html');
    if (!existsSync(target)) broken.push(`${file.slice(SITE.length + 1)} → ${url}`);
  }
}
if (broken.length) {
  console.error(`✖ ${broken.length} broken link(s):\n  ${[...new Set(broken)].join('\n  ')}`);
  process.exit(1);
}
console.log(`✔ All relative links resolve in ${pages} pages.`);
