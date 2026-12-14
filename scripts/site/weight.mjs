// SPDX-License-Identifier: MIT
/**
 * What one component costs a page: its HTML and the CSS rules it uses (from the stable and draft
 * stylesheets), gzipped, and any script it needs. Times are transfer only, on the WebPageTest
 * connection profiles; loading it as a separate file adds one round trip. The site build shows
 * this on every component and fails when one is over BUDGET.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

/** Per component, gzipped: under 14 KB fits the first round trip of a new connection (TCP initial window). */
export const BUDGET = 14 * 1024;
export const NETWORKS = [
  { id: '2g', name: '2G', kbps: 280, rtt: 800 },
  { id: '3g', name: '3G', kbps: 1600, rtt: 300 },
  { id: '4g', name: '4G', kbps: 9000, rtt: 170 },
];
/** Scripts a component needs to work fully, beyond its markup (site paths). */
const SCRIPTS = {
  search: ['site/egds-search-core.js'],
  'date-picker': ['site/egds-site.js', 'site/egds-calendar.js'],
  'ethiopian-date-input': ['site/egds-site.js', 'site/egds-calendar.js'],
};

/** Split CSS into top-level blocks: { prelude, body } (at-rules keep their inner text in body). */
function blocks(css) {
  const out = [];
  let i = 0;
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    let depth = 1;
    let j = open + 1;
    while (j < css.length && depth) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') depth--;
      j++;
    }
    out.push({ prelude: css.slice(i, open).trim(), body: css.slice(open + 1, j - 1) });
    i = j;
  }
  return out;
}

const uses = (prelude, classes) => [...prelude.matchAll(/\.(egds-[\w-]+)/g)].some(([, c]) => classes.has(c));

/** The CSS rules that style any of the classes, keeping @media and @container around them. */
function rulesFor(css, classes) {
  let out = '';
  const anim = new Set();
  for (const b of blocks(css)) {
    if (/^@(media|container|supports|layer)/.test(b.prelude)) {
      const inner = rulesFor(b.body, classes);
      if (inner.css) out += `${b.prelude}{${inner.css}}`;
      inner.anim.forEach((a) => anim.add(a));
    } else if (!b.prelude.startsWith('@') && uses(b.prelude, classes)) {
      out += `${b.prelude}{${b.body.trim()}}`;
      for (const [, n] of b.body.matchAll(/animation(?:-name)?\s*:\s*([\w-]+)/g)) anim.add(n);
    }
  }
  return { css: out, anim };
}

export function makeWeigher(root) {
  const css = ['site/vendor/egds/styles.css', 'site/egds-drafts.css'].map((f) => readFileSync(join(root, f), 'utf8')).join('\n');
  const keyframes = blocks(css.replace(/\/\*[\s\S]*?\*\//g, '')).filter((b) => b.prelude.startsWith('@keyframes'));
  const gz = (s) => gzipSync(s, { level: 9 }).length;
  return (id, html) => {
    const classes = new Set([...html.matchAll(/class="([^"]+)"/g)].flatMap(([, c]) => c.split(/\s+/)).filter((c) => c.startsWith('egds-')));
    const { css: rules, anim } = rulesFor(css, classes);
    const kf = keyframes.filter((k) => anim.has(k.prelude.split(/\s+/)[1])).map((k) => `${k.prelude}{${k.body}}`).join('');
    const js = (SCRIPTS[id] ?? []).map((f) => readFileSync(join(root, f), 'utf8')).join('\n');
    const parts = { html: gz(html), css: gz(rules + kf), js: js ? gz(js) : 0 };
    const total = parts.html + parts.css + parts.js;
    const times = NETWORKS.map((n) => ({ ...n, ms: Math.round((total * 8) / n.kbps) }));
    return { ...parts, total, times, scripts: SCRIPTS[id] ?? [] };
  };
}

export const kb = (b) => (b < 1024 ? `${b} B` : `${(b / 1024).toFixed(1)} KB`);
