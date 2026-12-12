// SPDX-License-Identifier: MIT
/**
 * Whitepapers: studies of Ethiopian systems (script, calendar, languages, identity, services) that
 * inform EGDS. Each paper is one Markdown (.md) or MDX (.mdx) file in content/whitepapers/ with a
 * front-matter block. MDX files are rendered as Markdown: JSX, import and export are not run yet,
 * and the build stops with a clear message if a paper uses them.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const DIR = 'content/whitepapers';
export const STATUSES = { draft: 'Draft', review: 'In review', published: 'Published' };
const REQUIRED = ['title', 'summary', 'authors', 'date', 'status', 'topics'];

/** A small front-matter parser: `key: value`, `key: [a, b]` and `- item` lists. No nesting. */
export function frontMatter(src, file) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) throw new Error(`${file}: starts without a front-matter block (--- … ---)`);
  const data = {};
  let list = null;
  for (const raw of m[1].split(/\r?\n/)) {
    const line = raw.replace(/\s+#.*$/, '');
    if (!line.trim()) continue;
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && list) {
      data[list].push(unquote(item[1]));
      continue;
    }
    const kv = line.match(/^([a-z][a-z0-9_-]*):\s*(.*)$/i);
    if (!kv) throw new Error(`${file}: cannot read front-matter line "${raw}"`);
    const [, k, v] = kv;
    if (v === '') {
      data[k] = [];
      list = k;
    } else if (/^\[.*\]$/.test(v)) {
      data[k] = v.slice(1, -1).split(',').map((s) => unquote(s.trim())).filter(Boolean);
      list = null;
    } else {
      data[k] = unquote(v);
      list = null;
    }
  }
  return { data, body: src.slice(m[0].length) };
}
const unquote = (s) => s.replace(/^(['"])(.*)\1$/, '$2');

function checkMdx(body, file) {
  const lines = body.replace(/```[\s\S]*?```/g, '').split('\n');
  const bad = lines.findIndex((l) => /^(import|export)\s/.test(l) || /<[A-Z][A-Za-z0-9]*[\s/>]/.test(l));
  if (bad >= 0)
    throw new Error(`${file}: line "${lines[bad].trim()}" uses MDX syntax (import, export or a <Component>). Whitepapers are rendered as Markdown for now: use Markdown, HTML tables or images instead.`);
}

/** Every paper, newest first. Files starting with "_" (the template) and README.md are skipped. */
export function loadPapers(root) {
  const papers = [];
  for (const f of readdirSync(join(root, DIR)).sort()) {
    if (f.startsWith('_') || f === 'README.md' || !/\.mdx?$/.test(f)) continue;
    const file = `${DIR}/${f}`;
    const { data, body } = frontMatter(readFileSync(join(root, file), 'utf8'), file);
    for (const k of REQUIRED) if (!data[k] || (Array.isArray(data[k]) && !data[k].length)) throw new Error(`${file}: front matter needs "${k}"`);
    if (!STATUSES[data.status]) throw new Error(`${file}: status must be one of ${Object.keys(STATUSES).join(', ')}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) throw new Error(`${file}: date must be YYYY-MM-DD`);
    if (f.endsWith('.mdx')) checkMdx(body, file);
    if (/^#\s/m.test(body)) throw new Error(`${file}: the title comes from the front matter; start the body at "##"`);
    for (const k of ['authors', 'topics']) if (!Array.isArray(data[k])) data[k] = [data[k]];
    papers.push({ ...data, slug: f.replace(/\.mdx?$/, ''), file, body, licence: data.licence ?? 'CC BY 4.0', language: data.language ?? 'en' });
  }
  return papers.sort((a, b) => b.date.localeCompare(a.date));
}
