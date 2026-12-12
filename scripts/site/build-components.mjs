// SPDX-License-Identifier: MIT
/**
 * Builds the component explorer, site/<lang>/components/index.html, from scripts/site/registry.mjs,
 * and syncs the real package CSS into site/vendor/egds/ so previews use exactly what ships.
 * Also renders CHANGELOG.md as site/<lang>/changelog/index.html.
 *
 *   node scripts/site/build-components.mjs           write the pages
 *   node scripts/site/build-components.mjs --check   fail if any page is missing or stale (CI)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { components, groups, LANGS, REVIEW, strings } from './registry.mjs';
import { flattenTokens } from '../../packages/tokens/src/resolve.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const SITE = join(ROOT, 'site');
const CHECK = process.argv.includes('--check');
const REPO = 'https://github.com/Yaltopia/EGDS';
const POLICY_KEYS = [
  ['use', 'Use it when'],
  ['dont', 'Do not use it when'],
  ['rules', 'Rules'],
  ['a11y', 'Accessibility'],
  ['content', 'Content and language'],
];

// ---------------------------------------------------------------- validation: every component has a full policy
const problems = [];
for (const c of components) {
  for (const k of ['id', 'name', 'group', 'status', 'summary', 'preview', 'policy']) {
    if (!c[k]) problems.push(`${c.id ?? '?'}: missing ${k}`);
  }
  if (!groups.includes(c.group)) problems.push(`${c.id}: unknown group ${c.group}`);
  if (!['stable', 'draft'].includes(c.status)) problems.push(`${c.id}: status must be stable or draft`);
  for (const [k] of POLICY_KEYS) {
    if (!c.policy?.[k]?.length) problems.push(`${c.id}: usage policy needs at least one "${k}" entry`);
  }
}
if (problems.length) {
  console.error(`✖ Component registry is incomplete:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

// ---------------------------------------------------------------- helpers
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const dedent = (s) => s.replace(/^\n+|\s+$/g, '');
const previewLang = (code) => (code === 'aa' ? 'en' : code);

function navLabel(lang) {
  const home = readFileSync(join(SITE, lang, 'index.html'), 'utf8');
  const m = home.match(/<a class="nav__link" href="[^"]*components[^"]*">(.*?)<\/a>/);
  return m ? m[1] : 'Components';
}

// ---------------------------------------------------------------- page body
function item(c, lang, i) {
  const t = strings(previewLang(lang));
  const html = dedent(c.preview(t));
  const tabs = [['preview', 'Preview'], ['html', 'HTML'], ...(c.react ? [['react', 'React']] : [])];
  const prev = components[i - 1];
  const next = components[i + 1];
  const badge =
    c.status === 'stable'
      ? '<span class="cx-badge cx-badge--stable">Stable</span>'
      : '<span class="cx-badge cx-badge--draft">Draft · RFC open</span>';

  return `<section class="cx-item" id="c-${c.id}" aria-labelledby="c-${c.id}-h" data-cx-item="${c.id}">
<p class="cx-item__crumb">${c.group}</p>
<div class="cx-item__head"><h2 id="c-${c.id}-h">${c.name}</h2>${badge}</div>
<p class="cx-item__summary">${inline(c.summary)}</p>
<div class="cx-demo" data-cx-demo>
<div class="cx-demo__bar">
<div class="cx-tabs" role="tablist" aria-label="${c.name} views">
${tabs.map(([k, l], j) => `<button type="button" role="tab" id="c-${c.id}-tab-${k}" aria-controls="c-${c.id}-${k}" aria-selected="${j === 0}" tabindex="${j === 0 ? 0 : -1}" data-cx-tab="${k}">${l}</button>`).join('\n')}
</div>
<div class="cx-demo__tools">
<label class="cx-lang"><span class="egds-visually-hidden">Preview language</span><select data-cx-lang>
${LANGS.map((l) => `<option value="${l.code}" lang="${l.code}"${l.code === lang ? ' selected' : ''}>${l.name}</option>`).join('\n')}
</select></label>
<div class="cx-seg" role="group" aria-label="Preview width"><button type="button" aria-pressed="true" data-cx-width="full">Desktop</button><button type="button" aria-pressed="false" data-cx-width="mobile">Mobile</button></div>
</div>
</div>
<div class="cx-panel cx-panel--preview is-on" role="tabpanel" id="c-${c.id}-preview" aria-labelledby="c-${c.id}-tab-preview" data-cx-panel="preview">
<div class="cx-canvas" data-cx-canvas lang="${previewLang(lang)}">
${html}
</div>
</div>
<div class="cx-panel" role="tabpanel" id="c-${c.id}-html" aria-labelledby="c-${c.id}-tab-html" data-cx-panel="html">
<button type="button" class="cx-copy" data-cx-copy>Copy</button>
<pre tabindex="0"><code data-cx-code>${esc(html)}</code></pre>
</div>
${
  c.react
    ? `<div class="cx-panel" role="tabpanel" id="c-${c.id}-react" aria-labelledby="c-${c.id}-tab-react" data-cx-panel="react">
<button type="button" class="cx-copy" data-cx-copy>Copy</button>
<pre tabindex="0"><code data-cx-react>${esc(dedent(c.react(t)))}</code></pre>
</div>`
    : ''
}
${LANGS.map((l) => `<template data-cx-tpl="${l.code}">${dedent(c.preview(strings(previewLang(l.code))))}</template>`).join('\n')}
${c.react ? LANGS.map((l) => `<template data-cx-react-tpl="${l.code}">${esc(dedent(c.react(strings(previewLang(l.code)))))}</template>`).join('\n') : ''}
</div>
<div class="cx-policy">
<h3>Usage policy</h3>
<div class="cx-policy__grid">
${POLICY_KEYS.map(
  ([k, label]) => `<div class="cx-policy__block cx-policy__block--${k}">
<h4>${label}</h4>
<ul>
${c.policy[k].map((r) => `<li>${inline(r)}</li>`).join('\n')}
</ul>
</div>`,
).join('\n')}
</div>
</div>
<div class="cx-item__foot">
<p>${c.source ? `Source: <a href="${REPO}/blob/main/${c.source}">${c.source}</a>` : `Reference markup only. <a href="${REPO}/issues/new?template=component_proposal.yml&amp;title=${encodeURIComponent(`RFC: ${c.name}`)}">Take part in the RFC</a>`} · <a href="${REPO}/issues/new?template=bug_report.yml&amp;title=${encodeURIComponent(`${c.name}: `)}">Report a problem</a></p>
<p class="cx-ports">Available for: ${c.react ? '<span class="cx-port cx-port--on">React</span>' : ''}<span class="cx-port cx-port--on">HTML</span><a class="cx-port" href="${REPO}/issues?q=${encodeURIComponent(`is:issue label:php-port "PHP port: ${c.name}"`)}">PHP · planned</a></p>
<p class="cx-pager">${prev ? `<a href="#c-${prev.id}" rel="prev">← ${prev.name}</a>` : '<span></span>'}${next ? `<a href="#c-${next.id}" rel="next">${next.name} →</a>` : ''}</p>
</div>
</section>`;
}

function main(lang) {
  const stable = components.filter((c) => c.status === 'stable').length;
  const title = navLabel(lang);
  return `<main id="top" class="cx" data-cx-lang-default="${lang}">
<div class="wrap cx__wrap">
<aside class="cx__side" aria-label="Component list">
<div class="cx__filter"><label class="egds-visually-hidden" for="cx-filter">Filter components</label><input id="cx-filter" type="search" placeholder="Filter components" autocomplete="off" spellcheck="false" data-cx-filter><kbd aria-hidden="true">/</kbd></div>
<nav class="cx__nav" aria-label="Components">
${groups
  .map(
    (g) => `<p class="cx__group">${g}</p>
<ul>
${components
  .filter((c) => c.group === g)
  .map((c) => `<li><a href="#c-${c.id}" data-cx-link="${c.id}"><span>${c.name}</span><i class="cx-dot cx-dot--${c.status}" aria-label="${c.status}"></i></a></li>`)
  .join('\n')}
</ul>`,
  )
  .join('\n')}
<p class="cx__empty" data-cx-empty hidden>No component matches.</p>
</nav>
<p class="cx__legend"><span><i class="cx-dot cx-dot--stable"></i> Stable, in <code>@egds/react</code></span><span><i class="cx-dot cx-dot--draft"></i> Draft, reference HTML</span></p>
</aside>
<div class="cx__content" lang="en">
<header class="cx__intro">
<h1${lang === 'en' ? '' : ` lang="${lang === 'aa' ? 'en' : lang}"`}>${title}</h1>
<p class="cx__lead">Every EGDS component with a live preview, copy-ready code and its usage policy. Switch the preview language to test it in Ethiopic and Latin script.</p>
<ul class="cx__stats"><li><b>${stable}</b> stable</li><li><b>${components.length - stable}</b> draft</li><li><b>${LANGS.length}</b> preview languages</li></ul>
<p class="cx__notice">Sample text in ${REVIEW.map((c) => LANGS.find((l) => l.code === c).name).join(', ')} awaits review by native-speaker language reviewers. Qafaraf shows English until a translator joins. <a href="${REPO}/issues/new?template=translation.yml">Suggest a better translation</a></p>
</header>
${components.map((c, i) => item(c, lang, i)).join('\n')}
</div>
</div>
</main>`;
}

// ---------------------------------------------------------------- page shell from the language's doc page
function page(lang) {
  const tpl = readFileSync(join(SITE, lang, 'attribution', 'index.html'), 'utf8');
  const head = tpl.slice(0, tpl.indexOf('<main'));
  const tail = tpl.slice(tpl.indexOf('</main>') + '</main>'.length);
  const label = navLabel(lang).replace(/<[^>]+>/g, '');
  return (
    head
      .replace(/<title>[^<]*<\/title>/, `<title>${label}: EGDS</title>`)
      .replace(
        /<meta name="description" content="[^"]*"\/>/,
        '<meta name="description" content="Every EGDS component with a live preview, code and usage policy, in six languages."/>',
      )
      .replace(
        '<link rel="stylesheet" href="../../egds.css"/>',
        '<link rel="stylesheet" href="../../egds.css"/><link rel="stylesheet" href="../../vendor/egds/tokens.css"/><link rel="stylesheet" href="../../vendor/egds/styles.css"/><link rel="stylesheet" href="../../egds-drafts.css"/><link rel="stylesheet" href="../../components.css"/>',
      ) +
    main(lang) +
    tail.replace('</body>', '<script type="module" src="../../components.js"></script></body>')
  );
}

// ---------------------------------------------------------------- changelog page, rendered from CHANGELOG.md
const CHANGELOG_LABEL = { en: 'Changelog', am: 'የለውጥ መዝገብ', om: 'Galmee jijjiiramaa', ti: 'መዝገብ ለውጥታት', so: 'Diiwaanka isbeddelka', aa: 'Changelog' };

/** A small Markdown renderer for the subset CHANGELOG.md uses: headings, nested lists, paragraphs, links, bold, italic, code. */
function markdown(md) {
  const refs = {};
  md = md.replace(/^\[([^\]]+)\]:\s*(\S+)\s*$/gm, (_, k, u) => ((refs[k.toLowerCase()] = u), ''));
  const url = (u) => (/^(https?:|mailto:|#)/.test(u) ? u : `${REPO}/blob/main/${u.replace(/^\.\//, '')}`);
  const span = (t) =>
    esc(t)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, x, u) => `<a href="${url(u.replace(/&amp;/g, '&'))}">${x}</a>`)
      .replace(/\[([^\]]+)\](?!\()/g, (m, x) => (refs[x.toLowerCase()] ? `<a href="${refs[x.toLowerCase()]}">${x}</a>` : m))
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[\s(])_([^_]+)_(?=[\s).,:;]|$)/g, '$1<em>$2</em>');
  const slug = (t) => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const out = [];
  const stack = []; // open list depths
  let para = [];
  const flushPara = () => {
    if (!para.length) return;
    out.push(`<p>${span(para.join(' '))}</p>`);
    para = [];
  };
  const closeLists = (depth = -1) => {
    while (stack.length && stack.at(-1) > depth) {
      out.push('</li></ul>');
      stack.pop();
    }
  };
  for (const line of md.split('\n')) {
    const h = line.match(/^(#{1,3})\s+(.*)$/);
    const li = line.match(/^(\s*)-\s+(.*)$/);
    if (h) {
      flushPara();
      closeLists();
      const lvl = h[1].length;
      const text = span(h[2]);
      out.push(lvl === 1 ? '' : `<h${lvl} id="${slug(h[2])}">${text}</h${lvl}>`);
    } else if (li) {
      flushPara();
      const d = li[1].length;
      if (!stack.length || d > stack.at(-1)) {
        out.push('<ul><li>');
        stack.push(d);
      } else {
        closeLists(d);
        out.push('</li><li>');
      }
      out.push(span(li[2]));
    } else if (/^\s+\S/.test(line) && stack.length) out.push(' ' + span(line.trim()));
    else if (!line.trim()) flushPara();
    else {
      closeLists();
      para.push(line.trim());
    }
  }
  flushPara();
  closeLists();
  return out.join('\n');
}

function changelogPage(lang) {
  const tpl = readFileSync(join(SITE, lang, 'attribution', 'index.html'), 'utf8');
  const head = tpl.slice(0, tpl.indexOf('<main'));
  const tail = tpl.slice(tpl.indexOf('</main>') + '</main>'.length);
  const label = CHANGELOG_LABEL[lang];
  const md = readFileSync(join(ROOT, 'CHANGELOG.md'), 'utf8');
  const h1 = lang === 'en' || lang === 'aa' ? '' : ` lang="${lang}"`;
  return (
    head
      .replace(/<title>[^<]*<\/title>/, `<title>${label}: EGDS</title>`)
      .replace(/<meta name="description" content="[^"]*"\/>/, '<meta name="description" content="Every notable change to the Ethiopian Government Design System, newest first."/>') +
    `<main id="top" class="doc-page"><div class="wrap"><article class="prose changelog" lang="en"><h1${h1}>${label}</h1>
<p class="changelog__src">Rendered from <a href="${REPO}/blob/main/CHANGELOG.md">CHANGELOG.md</a> in <a href="${REPO}">github.com/Yaltopia/EGDS</a>. Release history: <a href="${REPO}/releases">GitHub releases</a>.</p>
${markdown(md.slice(md.indexOf('\n')))}
</article></div></main>` +
    tail
  );
}

// ---------------------------------------------------------------- outputs
const outputs = new Map();
const header = '/* Synced from packages/ by scripts/site/build-components.mjs. Do not edit. SPDX-License-Identifier: MIT */\n';
const flat = flattenTokens(JSON.parse(readFileSync(join(ROOT, 'packages/tokens/src/tokens.json'), 'utf8')));
outputs.set(
  'site/vendor/egds/tokens.css',
  `${header}:root {\n${Object.entries(flat).map(([n, v]) => `  --egds-${n}: ${v};`).join('\n')}\n}\n`,
);
outputs.set('site/vendor/egds/styles.css', header + readFileSync(join(ROOT, 'packages/react/src/styles.css'), 'utf8'));
for (const { code } of LANGS) {
  outputs.set(`site/${code}/components/index.html`, page(code));
  outputs.set(`site/${code}/changelog/index.html`, changelogPage(code));
}

let stale = 0;
for (const [rel, content] of outputs) {
  const file = join(ROOT, rel);
  const current = existsSync(file) ? readFileSync(file, 'utf8') : null;
  if (current === content) continue;
  if (CHECK) {
    console.error(`✖ ${rel} is ${current === null ? 'missing' : 'out of date'}`);
    stale++;
  } else {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
    console.log(`wrote ${rel}`);
  }
}
if (CHECK && stale) {
  console.error('\nRun `pnpm site:build` and commit the result.');
  process.exit(1);
}
console.log(`✔ Component explorer: ${components.length} components × ${LANGS.length} languages${CHECK ? ' up to date' : ''}.`);
