// SPDX-License-Identifier: MIT
/**
 * Builds the component explorer, site/<lang>/components/index.html, from scripts/site/registry.mjs,
 * and syncs the real package CSS into site/vendor/egds/ so previews use exactly what ships.
 * Also renders the documentation pages (CONTRIBUTING.md, CHANGELOG.md, …) and the contribute hub for every language.
 *
 *   node scripts/site/build-components.mjs           write the pages
 *   node scripts/site/build-components.mjs --check   fail if any page is missing or stale (CI)
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { components, groups, LANGS, PREVIEW_LANGS, REVIEW, strings } from './registry.mjs';
import { flattenTokens } from '../../packages/tokens/src/resolve.mjs';
import { styles as reactStyles } from '../../packages/react/scripts/css.mjs';
import { Marked, Renderer } from 'marked';
import { directory, footer, nav, plain } from './chrome.mjs';
import { guidePage, themePage } from './pages-theme.mjs';
import { setupPage } from './pages-setup.mjs';
import { BUDGET, kb, makeWeigher, NETWORKS } from './weight.mjs';
import { checkPageBudgets } from './page-budget.mjs';
import { llmsFull, llmsIndex, rulesFile } from './llms.mjs';
import { withLandingPictures } from './pages-landing.mjs';
import { languageMap, robots, sitemap, withSeo } from './seo.mjs';
import { DIR as WP_DIR, loadPapers, STATUSES } from './whitepapers.mjs';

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

const navLabel = (lang) => plain(lang, 'components');

// ---------------------------------------------------------------- page body
let weigher;
const weights = new Map();
function weightOf(c) {
  if (!weights.has(c.id)) {
    weigher ??= makeWeigher(ROOT);
    const all = dedent(c.preview(strings('en'))) + (c.states ?? []).map((s, i) => s.html(strings('en'), `w${i}`)).join('');
    weights.set(c.id, weigher(c.id, all));
  }
  return weights.get(c.id);
}

function weightPanel(c) {
  const w = weightOf(c);
  const max = Math.max(...w.times.map((t) => t.ms), 1);
  return `<section class="cx-weight" aria-labelledby="c-${c.id}-w">
<h3 id="c-${c.id}-w">Weight and speed</h3>
<p class="cx-weight__lead">What this component adds to a page, with every state it can be in: <b>${kb(w.total)}</b> gzipped (HTML ${kb(w.html)}, CSS ${kb(w.css)}${w.js ? `, script ${kb(w.js)}` : ', no script needed'}). The budget is ${kb(BUDGET)} per component, what arrives in the first round trip.</p>
<ul class="cx-weight__bars">${w.times
    .map((t) => `<li><span class="cx-weight__net">${t.name}</span><span class="cx-weight__bar" aria-hidden="true"><i style="inline-size:${Math.max(2, Math.round((t.ms / max) * 100))}%"></i></span><span class="cx-weight__ms">${t.ms < 1000 ? `${t.ms} ms` : `${(t.ms / 1000).toFixed(1)} s`}</span></li>`)
    .join('')}</ul>
<p class="cx-weight__note">Transfer time on the WebPageTest profiles (${NETWORKS.map((n) => `${n.name} ${n.kbps >= 1000 ? `${n.kbps / 1000} Mbps` : `${n.kbps} kbps`}`).join(', ')}). As its own file it also waits one round trip (${NETWORKS.map((n) => `${n.rtt} ms`).join(', ')}), so ship its CSS in your one stylesheet. Fonts and <code>tokens.css</code> are shared by every component and not counted.${w.scripts.length ? ` Script: ${w.scripts.map((f) => `<code>${f.replace('site/', '')}</code>`).join(', ')}, shared with other components.` : ''}</p>
</section>`;
}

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
${PREVIEW_LANGS.map((l) => `<option value="${l.code}" lang="${l.code}"${l.dir ? ` dir="${l.dir}"` : ''}${l.code === lang ? ' selected' : ''}>${l.name}</option>`).join('\n')}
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
${PREVIEW_LANGS.map((l) => `<template data-cx-tpl="${l.code}">${dedent(c.preview(strings(previewLang(l.code))))}</template>`).join('\n')}
${c.react ? PREVIEW_LANGS.map((l) => `<template data-cx-react-tpl="${l.code}">${esc(dedent(c.react(strings(previewLang(l.code)))))}</template>`).join('\n') : ''}
</div>
${
  c.states
    ? `<div class="cx-states">
<h3>States</h3>
<p class="cx-states__lead">Every state this component can be in, shown at rest. Hover, focus and pressed are drawn with <code>data-state</code> so you can see them without a pointer.</p>
<ul class="cx-states__grid">
${c.states
  .map(
    (s, j) => `<li class="cx-state">
<p class="cx-state__label">${s.label}</p>
<div class="cx-canvas cx-state__canvas" lang="${previewLang(lang)}">
${dedent(s.html(t, `st-${c.id}-${j}`))}
</div>
</li>`,
  )
  .join('\n')}
</ul>
</div>`
    : ''
}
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
${weightPanel(c)}
<div class="cx-item__foot">
<p>${c.source ? `Source: <a href="${REPO}/blob/main/${c.source}">${c.source}</a>` : `Reference markup only. <a href="${REPO}/issues/new?template=component_proposal.yml&amp;title=${encodeURIComponent(`RFC: ${c.name}`)}">Take part in the RFC</a>`} · <a href="${REPO}/issues/new?template=bug_report.yml&amp;title=${encodeURIComponent(`${c.name}: `)}">Report a problem</a></p>
${c.credit ? `<p class="cx-credit">Credit: ${inline(c.credit)}</p>` : ''}
<p class="cx-ports">Available for: ${c.react ? '<span class="cx-port cx-port--on">React</span>' : ''}<span class="cx-port cx-port--on">HTML</span><span class="cx-port-note">The HTML works as it is in Laravel Blade, Django, Rails and any other server templates.</span></p>
<p class="cx-pager">${prev ? `<a href="#c-${prev.id}" rel="prev">← ${prev.name}</a>` : '<span></span>'}${next ? `<a href="#c-${next.id}" rel="next">${next.name} →</a>` : ''}</p>
</div>
</section>`;
}

/** Other words people use for a component, so the filter and the site search find it. */
const ALIASES = {
  button: 'cta action submit icon', 'exit-this-page': 'quick exit escape safety', 'skip-link': 'skip to content keyboard',
  header: 'navbar top bar masthead menu', 'service-navigation': 'navbar menu', 'side-navigation': 'sidebar menu', footer: 'bottom links',
  breadcrumbs: 'path trail', 'back-link': 'return previous', 'step-indicator': 'progress wizard stepper steps', tabs: 'tab panel',
  pagination: 'pages next previous pager', 'language-switcher': 'translation locale language', alert: 'message toast callout',
  'notification-banner': 'toast message announcement', 'phase-banner': 'beta alpha', 'cookie-banner': 'consent privacy',
  'error-summary': 'validation errors form', 'error-message': 'validation invalid', 'confirmation-panel': 'success done complete receipt',
  'warning-text': 'caution important', 'inset-text': 'quote callout note', feedback: 'rating survey', tag: 'badge chip pill status label',
  'public-service-banner': 'emergency notice', 'text-input': 'textbox field input form', fieldset: 'group legend', textarea: 'multiline long text',
  password: 'secret show hide', 'otp-input': 'one-time code verification sms pin', 'phone-number': 'mobile telephone +251',
  'ethiopian-date-input': 'calendar birthday date of birth day month year', 'date-picker': 'calendar date ethiopian ቀን',
  'fayda-id': 'national id identity number', 'fayda-sign-in': 'login sign in authentication account', 'ethiopian-name': 'full name father grandfather',
  address: 'kebele woreda zone region location', money: 'birr currency price amount payment', radios: 'radio option choice',
  checkboxes: 'checkbox tick multiple', select: 'dropdown combobox options', 'file-upload': 'attachment document upload',
  search: 'find query autocomplete suggestions', details: 'disclosure expand collapse more', accordion: 'collapse expand disclosure sections',
  'summary-list': 'check answers key value review', 'task-list': 'to do checklist steps', 'location-map': 'map address directions',
  table: 'data grid rows columns', colour: 'color palette tokens brand', typography: 'type font text headings ethiopic',
};
export const aliasesOf = (id) => ALIASES[id] ?? '';

function placeholderItem(c, lang) {
  return `<section class="cx-item" id="c-${c.id}" aria-labelledby="c-${c.id}-h" data-cx-item="${c.id}" data-cx-src="items/${c.id}.html">
<div class="cx-item__head"><h2 id="c-${c.id}-h"${lang === 'en' ? '' : ` lang="${lang === 'aa' ? 'en' : lang}"`}>${c.name}</h2></div>
</section>`;
}

function main(lang) {
  const stable = components.filter((c) => c.status === 'stable').length;
  const title = navLabel(lang);
  return `<main id="top" class="cx" data-cx-lang-default="${lang}">
<div class="wrap cx-mbar" data-cx-mbar>
<button class="cx-mbar__menu" type="button" aria-expanded="false" aria-controls="cx-side" data-cx-open><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><path d="M3 5.5h14M3 10h14M3 14.5h9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span class="cx-mbar__t"><small>Browse components</small><b data-cx-current>Introduction</b></span><span class="cx-mbar__pos" data-cx-pos></span></button>
<a class="cx-mbar__step" href="#top" data-cx-prev><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><path d="M12 4.5 6.5 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="egds-visually-hidden" data-cx-prev-l>Previous</span></a>
<a class="cx-mbar__step" href="#top" data-cx-next><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><path d="m8 4.5 5.5 5.5L8 15.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="egds-visually-hidden" data-cx-next-l>Next</span></a>
</div>
<div class="wrap cx__wrap">
<aside class="cx__side" id="cx-side" aria-label="Component list">
<div class="cx__side-head"><p class="cx__side-title">Components</p><button class="cx__side-close" type="button" aria-label="Close component list" data-cx-close><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>
<div class="cx__filter" role="search" aria-label="Components">
<label class="egds-visually-hidden" for="cx-filter">Find a component</label>
<svg class="cx__filter-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" stroke-width="2"/><path d="m13 13 4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
<input id="cx-filter" type="search" placeholder="Find a component" autocomplete="off" spellcheck="false" aria-describedby="cx-filter-count" data-cx-filter>
<button class="cx__filter-clear" type="button" aria-label="Clear" hidden data-cx-clear><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="m5.5 5.5 9 9m0-9-9 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
<kbd aria-hidden="true">/</kbd>
</div>
<p class="cx__count" id="cx-filter-count" aria-live="polite" data-cx-count></p>
<nav class="cx__nav" aria-label="Components">
<p class="cx__group">Start here</p>
<ul>
${guides().map((g) => `<li><a href="#c-${g.id}" data-cx-link="${g.id}" data-cx-keys="${esc(g.body.replace(/<[^>]+>/g, ' ').slice(0, 400))}"><span>${g.title}</span></a></li>`).join('\n')}
</ul>
${groups
  .map(
    (g) => `<p class="cx__group">${g}</p>
<ul>
${components
  .filter((c) => c.group === g)
  .map((c) => `<li><a href="#c-${c.id}" data-cx-link="${c.id}" data-cx-keys="${esc(`${c.group} ${aliasesOf(c.id)} ${c.summary.replace(/`/g, '')}`)}"><span>${c.name}</span><i class="cx-dot cx-dot--${c.status}" aria-label="${c.status}"></i></a></li>`)
  .join('\n')}
</ul>`,
  )
  .join('\n')}
<p class="cx__empty" data-cx-empty hidden>No component matches. Try another word, or <a href="${REPO}/issues/new?template=component_proposal.yml">propose a component</a>.</p>
</nav>
<p class="cx__legend"><span><i class="cx-dot cx-dot--stable"></i> Stable, in <code>@egds/react</code></span><span><i class="cx-dot cx-dot--draft"></i> Draft, reference HTML</span></p>
</aside>
<div class="cx__content" lang="en">
<header class="cx__intro">
<h1${lang === 'en' ? '' : ` lang="${lang === 'aa' ? 'en' : lang}"`}>${title}</h1>
<p class="cx__lead">Every EGDS component with a live preview, copy-ready code and its usage policy. Switch the preview language to test it in Ethiopic and Latin script.</p>
<ul class="cx__stats"><li><b>${stable}</b> stable</li><li><b>${components.length - stable}</b> draft</li><li><b>${PREVIEW_LANGS.length}</b> preview languages</li></ul>
<p class="cx__notice">Sample text in ${REVIEW.map((c) => PREVIEW_LANGS.find((l) => l.code === c).name).join(', ')} awaits review by native-speaker language reviewers. Qafaraf shows English until a translator joins. Arabic previews are right to left; text not yet translated shows in English. <a href="${REPO}/issues/new?template=translation.yml">Suggest a better translation</a></p>
</header>
${guides().map((g) => guideItem(g, lang)).join('\n')}
${components.map((c) => placeholderItem(c, lang)).join('\n')}
</div>
</div>
</main>`;
}

// ---------------------------------------------------------------- explorer guides (content/explorer/*.md), shown before the components
const GUIDE_DIR = join(ROOT, 'content/explorer');
let guideCache;
const guides = () => (guideCache ??= readdirSync(GUIDE_DIR)
  .filter((f) => /^\d+-.+\.md$/.test(f))
  .sort()
  .map((f) => {
    const file = `content/explorer/${f}`;
    const html = renderMarkdown(readFileSync(join(ROOT, file), 'utf8'), file);
    const title = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) ?? [])[1] ?? f;
    const body = html
      .replace(/<h1[^>]*>[\s\S]*?<\/h1>\n?/, '')
      .replace(/<(\/?)h([2-5])([^>]*)>/g, (_, sl, d, rest) => `<${sl}h${+d + 1}${rest.replace(/id="/, 'id="g-')}>`);
    return { id: f.replace(/^\d+-|\.md$/g, ''), file, title, body };
  }));

function guideItem(g, lang) {
  return `<section class="cx-item cx-guide" id="c-${g.id}" aria-labelledby="c-${g.id}-h" data-cx-item="${g.id}">
<p class="cx-item__crumb">Start here</p>
<div class="cx-item__head"><h2 id="c-${g.id}-h"${lang === 'en' || lang === 'aa' ? '' : ' lang="en"'}>${g.title}</h2></div>
<div class="prose doc-md cx-guide__body" lang="en">${g.body}</div>
${editBar(g.file)}
</section>`;
}

// ---------------------------------------------------------------- page shell from the language's doc page
function page(lang) {
  const tpl = readFileSync(join(SITE, lang, 'attribution', 'index.html'), 'utf8');
  const head = tpl
    .slice(0, tpl.indexOf('<main'))
    .replace('<script src="../../assets/backgrounds/backgrounds.js"></script>', '')
    .replace(/<link rel="(?:preload|modulepreload)" href="\.\.\/\.\.\/assets\/[^"]+"[^>]*\/>/g, '')
    .replace(/<link rel="stylesheet" href="\.\.\/\.\.\/assets\/[^"]+"\/>/g, '');
  const tail = tpl
    .slice(tpl.indexOf('</main>') + '</main>'.length)
    .replace('<script type="module" src="../../egds-community.js"></script>', '')
    .replace(/<script[^>]+src="\.\.\/\.\.\/(?:assets|egds-community\.js)[^"]+"[^>]*><\/script>/g, '');
  const label = navLabel(lang);
  return (
    head
      .replace(/<title>[^<]*<\/title>/, `<title>${label}: EGDS</title>`)
      .replace(
        /<meta name="description" content="[^"]*"\/>/,
        '<meta name="description" content="Every EGDS component with a live preview, code and usage policy, in six languages."/>',
      )
      .replace(
        '<link rel="stylesheet" href="../../egds.css"/>',
        '<link rel="stylesheet" href="../../egds.css"/><link rel="stylesheet" href="../../vendor/egds/tokens.css"/><link rel="stylesheet" href="../../vendor/egds/styles.css"/><link rel="stylesheet" href="../../components.css"/>',
      ) +
    main(lang) +
    tail.replace('</body>', '<script type="module" src="../../components-loader.js"></script></body>')
  );
}

// ---------------------------------------------------------------- documentation pages, rendered from the repository's Markdown
// The Markdown file is the single source: the site page can't drift from it, and "Edit this page" opens it on GitHub.
const LABELS = {
  changelog: { en: 'Changelog', am: 'የለውጥ መዝገብ', om: 'Galmee jijjiiramaa', ti: 'መዝገብ ለውጥታት', so: 'Diiwaanka isbeddelka', aa: 'Changelog' },
  contribute: { en: 'Contribute', am: 'ይሳተፉ', om: 'Gumaachi', ti: 'ኣበርክት', so: 'Ka qayb qaado', aa: 'Contribute' },
};
const DOCS = [
  { page: 'contributing', file: 'CONTRIBUTING.md' },
  { page: 'code-of-conduct', file: 'CODE_OF_CONDUCT.md' },
  { page: 'governance', file: 'GOVERNANCE.md' },
  { page: 'security', file: 'SECURITY.md' },
  { page: 'translations', file: 'docs/translations.md' },
  { page: 'changelog', file: 'CHANGELOG.md', title: (lang) => LABELS.changelog[lang] },
];
const PAGE_OF = Object.fromEntries(DOCS.map((d) => [d.file, d.page]));
const langAttr = (lang) => (lang === 'en' || lang === 'aa' ? '' : ` lang="${lang}"`);

/** Repository-relative link in a Markdown file → site page when one exists, else the file on GitHub. */
function docHref(href, fromFile) {
  const own = href.match(/^https:\/\/egds\.yaltopia\.com\/en\/([a-z-]+)\/(#.*)?$/);
  if (own) return `../${own[1]}/index.html${own[2] ?? ''}`;
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  const [path, hash = ''] = href.split('#');
  const target = join(dirname(fromFile), path).replace(/\\/g, '/');
  if (PAGE_OF[target]) return `../${PAGE_OF[target]}/index.html${hash ? `#${hash}` : ''}`;
  return `${REPO}/${/\.[a-z]+$/i.test(target) ? 'blob' : 'tree'}/main/${target}${hash ? `#${hash}` : ''}`;
}

function renderMarkdown(md, fromFile) {
  const slug = (t) => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
  const m = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        return `<h${depth} id="${slug(text)}">${text}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        return `<a href="${esc(docHref(href, fromFile))}"${title ? ` title="${esc(title)}"` : ''}>${text}</a>`;
      },
      table(token) {
        return `<div class="doc-table" tabindex="0" role="region" aria-label="Table">${Renderer.prototype.table.call(this, token)}</div>`;
      },
      code(token) {
        return Renderer.prototype.code.call(this, token).replace('<pre>', '<pre tabindex="0">');
      },
    },
  });
  return m.parse(md);
}

function shell(lang, title, description) {
  const tpl = readFileSync(join(SITE, lang, 'attribution', 'index.html'), 'utf8');
  const head = tpl
    .slice(0, tpl.indexOf('<main'))
    .replace(/<title>[^<]*<\/title>/, `<title>${title}: EGDS</title>`)
    .replace(/<meta name="description" content="[^"]*"\/>/, `<meta name="description" content="${esc(description)}"/>`);
  return { head, tail: tpl.slice(tpl.indexOf('</main>') + '</main>'.length) };
}

const editBar = (file) =>
  `<p class="doc-edit"><a href="${REPO}/edit/main/${file}">Edit this page on GitHub</a><a href="${REPO}/issues/new?template=bug_report.yml&amp;title=${encodeURIComponent(`Docs: ${file}: `)}">Report a problem with this page</a><span>Source: <a href="${REPO}/blob/main/${file}"><code>${file}</code></a></span></p>`;

function docPage(lang, { file, title }) {
  const md = readFileSync(join(ROOT, file), 'utf8');
  let html = renderMarkdown(md, file);
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) ?? [])[1]?.replace(/<[^>]+>/g, '') ?? file;
  const shown = title ? title(lang) : h1;
  html = html.replace(/<h1[^>]*>[\s\S]*?<\/h1>\n?/, '');
  const { head, tail } = shell(lang, shown, `${h1}: Ethiopian Government Design System.`);
  const note = lang === 'en' || lang === 'aa' ? '' : `<p class="doc-note">This page is in English. <a href="../translations/index.html">Help translate EGDS</a>.</p>`;
  return `${head}<main id="top" class="doc-page"><div class="wrap"><article class="prose doc-md${file === 'CHANGELOG.md' ? ' changelog' : ''}" lang="en"><h1${title ? langAttr(lang) : ''}>${shown}</h1>
${note}${html}${editBar(file)}</article></div></main>${tail}`;
}

// ---------------------------------------------------------------- whitepapers
const PAPERS = loadPapers(ROOT);
const enNote = (lang, up) => (lang === 'en' || lang === 'aa' ? '' : `<p class="doc-note">This page is in English. <a href="${up}translations/index.html">Help translate EGDS</a>.</p>`);
const fmtDate = (d) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`));
const paperMeta = (p) =>
  `<span class="wp-status wp-status--${p.status}">${STATUSES[p.status]}</span><span>${esc(p.authors.join(', '))}</span><span><time datetime="${p.date}">${fmtDate(p.date)}</time></span>`;

function whitepapersIndex(lang) {
  const { head, tail } = shell(lang, 'Whitepapers', 'Studies of Ethiopian systems that inform EGDS: script, calendar, languages, identity and public services.');
  const topics = [...new Set(PAPERS.flatMap((p) => p.topics))].sort();
  const cards = PAPERS.map(
    (p) => `<li class="wp-card"><a class="wp-card__link" href="${p.slug}/index.html"><h2 class="wp-card__title">${esc(p.title)}</h2></a><p class="wp-card__meta">${paperMeta(p)}</p><p class="wp-card__sum">${esc(p.summary)}</p><p class="wp-card__topics">${p.topics.map((t) => `<span class="wp-topic">${esc(t)}</span>`).join('')}</p></li>`,
  ).join('\n');
  return `${head}<main id="top" class="doc-page wp"><div class="wrap" lang="en">
<header class="wp-head"><p class="ct-eyebrow">Research</p><h1>Whitepapers</h1>
<p class="wp-lede">Studies of Ethiopian systems that shape how EGDS works: the Ethiopic script, the Ethiopian calendar and time, the working languages, digital identity and how people use public services. Anyone can write one, as a Markdown or MDX file, through a pull request.</p>
<p class="wp-actions"><a class="btn btn--primary" href="${REPO}/blob/main/${WP_DIR}/README.md">Write a whitepaper</a> <a class="btn btn--ghost" href="${REPO}/issues/new?template=whitepaper.yml">Propose a topic</a></p></header>
${enNote(lang, '../')}
${topics.length ? `<p class="wp-topics-all"><span class="t-label">Topics</span> ${topics.map((t) => `<span class="wp-topic">${esc(t)}</span>`).join('')}</p>` : ''}
<ul class="wp-list" role="list">${cards}</ul>
</div></main>${tail}`;
}

function whitepaperPage(lang, p) {
  const t = shell(lang, p.title, p.summary);
  const deeper = (h) => h.replaceAll('="../../', '="../../../');
  const html = renderMarkdown(p.body, p.file);
  return `${deeper(t.head)}<main id="top" class="doc-page wp-paper"><div class="wrap"><article class="prose doc-md" lang="${p.language}">
<p class="wp-back"><a href="../index.html">← All whitepapers</a></p><h1>${esc(p.title)}</h1>
<p class="wp-card__meta">${paperMeta(p)}</p><p class="wp-abstract"><strong>Summary.</strong> ${esc(p.summary)}</p>
${enNote(lang, '../../')}${html}
<p class="wp-licence">Licence: ${esc(p.licence)}. Cite as: ${esc(p.authors.join(', '))} (${p.date.slice(0, 4)}). <em>${esc(p.title)}</em>. Ethiopian Government Design System.</p>
${editBar(p.file)}</article></div></main>${deeper(t.tail)}`;
}

// ---------------------------------------------------------------- contribute hub
const ISSUES = (q) => `${REPO}/issues?q=${encodeURIComponent(`is:open ${q}`)}`;
const WAYS = [
  { key: 'good-first', icon: '01', title: 'Fix a good first issue', who: 'Developers new to EGDS', time: '1–3 hours', body: 'Small, well-described tasks with a clear definition of done. A maintainer will guide your first pull request.', links: [['See good first issues', ISSUES('label:"good first issue"')]] },
  { key: 'translation', icon: 'አ', title: 'Review a language', who: 'Native speakers of Afaan Oromoo, Tigrinya, Somali, Afar or Amharic', time: '30 minutes', body: 'Read a page in your language and correct what sounds wrong. No Git needed: write corrections in the issue.', links: [['Translation issues', ISSUES('label:translation')], ['How translation works', '../translations/index.html']] },
  { key: 'a11y', icon: 'A', title: 'Test accessibility', who: 'Screen-reader users, testers, people with slow phones', time: '30 minutes', body: 'Use a component with a keyboard, a screen reader or on a slow network, and tell us where it fails.', links: [['Report an accessibility problem', `${REPO}/issues/new?template=accessibility.yml`]] },
  { key: 'php', icon: 'php', title: 'Share a starter template', who: 'Laravel, WordPress and Drupal developers', time: '1–2 days', body: 'The HTML works as it is in server templates. Share a Blade layout or a theme that uses it, so institutions start faster.', links: [['Help-wanted issues', ISSUES('label:"help wanted"')], ['Use EGDS in server templates', `${REPO}#laravel-php-and-other-server-templates`]] },
  { key: 'component', icon: '+', title: 'Propose a component', who: 'Designers, researchers, civil servants', time: 'Varies', body: 'Show the need with evidence from a real service. Accepted proposals become an RFC and a draft in the explorer.', links: [['Propose a component', `${REPO}/issues/new?template=component_proposal.yml`], ['Help wanted', ISSUES('label:"help wanted"')]] },
  { key: 'docs', icon: '¶', title: 'Improve the docs', who: 'Anyone who found something unclear', time: '15 minutes', body: 'Every page has an "Edit this page on GitHub" link. Fix a sentence, a broken example or a missing step.', links: [['Documentation issues', ISSUES('label:documentation')]] },
];

function contributePage(lang) {
  const title = LABELS.contribute[lang];
  const { head, tail } = shell(lang, title, 'How to contribute to the Ethiopian Government Design System: good first issues, translation, accessibility testing, starter templates and docs.');
  const stat = (k, label, href) => `<a class="ct-stat" href="${href}" data-community="${k}"><span class="ct-stat__n" aria-hidden="true">–</span><span class="ct-stat__l">${label}</span></a>`;
  const ways = WAYS.map(
    (w) => `<li class="ct-way" id="way-${w.key}"><span class="ct-way__icon" aria-hidden="true">${w.icon}</span><h3>${w.title}</h3><p>${w.body}</p>
<dl class="ct-way__meta"><div><dt>For</dt><dd>${w.who}</dd></div><div><dt>Time</dt><dd>${w.time}</dd></div></dl>
<p class="ct-way__links">${w.links.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</p></li>`,
  ).join('\n');
  const step = (n, t, body) => `<li><span class="ct-step__n" aria-hidden="true">${n}</span><div><h3>${t}</h3>${body}</div></li>`;
  return `${head}<main id="top" class="doc-page ct"><div class="wrap">
<header class="ct-hero"><p class="ct-eyebrow" lang="en">Open source · MIT and CC BY 4.0</p><h1${langAttr(lang)}>${title}</h1>
<p class="ct-lede" lang="en">Help build public websites that work for everyone in Ethiopia, in every working language, on every phone. Designers, developers, translators, testers and civil servants are all welcome.</p>
<p class="ct-cta"><a class="btn btn--primary" href="${ISSUES('label:"good first issue"')}">Find a first issue</a><a class="btn btn--secondary" href="https://codespaces.new/Yaltopia/EGDS?quickstart=1">Open in Codespaces</a></p></header>

<section class="ct-stats" aria-label="Project activity" lang="en">
${stat('goodFirstIssues', 'good first issues', ISSUES('label:"good first issue"'))}
${stat('helpWanted', 'help wanted', ISSUES('label:"help wanted"'))}
${stat('openIssues', 'open issues', ISSUES('is:issue'))}
${stat('contributors', 'contributors', `${REPO}/graphs/contributors`)}
${stat('stars', 'stars', REPO)}
</section>

<section lang="en" aria-labelledby="ct-ways"><h2 id="ct-ways">Pick how you want to help</h2>
<ul class="ct-ways">
${ways}
</ul></section>

<section lang="en" aria-labelledby="ct-first"><h2 id="ct-first">Your first pull request in 5 steps</h2>
<ol class="ct-steps">
${step(1, 'Claim an issue', '<p>Comment "I would like to work on this" so nobody duplicates your work. Ask questions in the issue; there are no silly ones.</p>')}
${step(2, 'Open the project', `<p>No setup: <a href="https://codespaces.new/Yaltopia/EGDS?quickstart=1">open a codespace</a>, and the dev container installs everything. Or run it locally with Node 22 and pnpm:</p><pre tabindex="0"><code>git clone https://github.com/Yaltopia/EGDS.git
cd EGDS
corepack enable
pnpm install
pnpm site:dev     # the site at http://localhost:3000</code></pre>`)}
${step(3, 'Make the change', '<p>Keep it small and focused. Run every check before you push:</p><pre tabindex="0"><code>pnpm check</code></pre>')}
${step(4, 'Commit with your sign-off', '<p>The <code>-s</code> adds a <a href="../contributing/index.html#rule-2-developer-certificate-of-origin-dco-enforced-by-ci">Developer Certificate of Origin</a> line. Titles follow Conventional Commits.</p><pre tabindex="0"><code>git commit -s -m "fix(react): keep the focus ring on Alert links"</code></pre>')}
${step(5, 'Open a pull request', `<p>The template lists what reviewers check: accessibility, language and the 200 KB budget. A draft pull request is fine if you want feedback early. Reviews start within a few working days.</p><p><a href="${REPO}/compare">Open a pull request</a></p>`)}
</ol></section>

<section lang="en" aria-labelledby="ct-more" class="ct-more"><h2 id="ct-more">Good to know</h2>
<ul>
<li><strong>Credit:</strong> every merged contributor is listed on the <a href="../attribution/index.html">attribution page</a>.</li>
<li><strong>Rules:</strong> the full <a href="../contributing/index.html">contribution rules</a> and the <a href="../code-of-conduct/index.html">code of conduct</a>. Most rules are checked automatically.</li>
<li><strong>Questions:</strong> ask in <a href="${REPO}/discussions">GitHub Discussions</a>.</li>
<li><strong>Security problems:</strong> never in a public issue. See the <a href="../security/index.html">security policy</a>.</li>
<li><strong>Decisions:</strong> how maintainers and the Steering Group decide, and how to become a maintainer, are in <a href="../governance/index.html">governance</a>.</li>
</ul>
<p class="doc-edit"><a href="${REPO}/edit/main/scripts/site/build-components.mjs">Edit this page on GitHub</a></p>
</section>
</div></main>${tail}`;
}

// ---------------------------------------------------------------- chrome on every page
const CURRENT = {
  components: 'components', themes: 'design', 'design-guide': 'design', whitepapers: 'whitepapers', 'get-started': 'start',
};
const ON_PAGE = { en: 'On this page', am: 'በዚህ ገጽ', om: 'Fuula kana irratti', ti: 'ኣብዚ ገጽ', so: 'Boggan', aa: 'On this page' };
const BACK_TOP = { en: 'Back to top', am: 'ወደ ላይ ይመለሱ', om: 'Gara olii deebi’i', ti: 'ናብ ላዕሊ ተመለስ', so: 'Ku noqo kor', aa: 'Back to top' };
/**
 * A documentation page (main.doc-page with one article): the article on the left, a sticky
 * "On this page" list of its h2s on the right. Idempotent: an existing list is rebuilt.
 */
function docLayout(html, lang) {
  if (!html.includes('<main id="top" class="doc-page">')) return html;
  html = html.replace(/<aside class="doc-toc"[\s\S]*?<\/aside>/, '').replace('<main id="top" class="doc-page"><div class="wrap doc-grid">', '<main id="top" class="doc-page"><div class="wrap">');
  const a = html.indexOf('<article');
  const b = html.indexOf('</article>', a);
  if (a < 0 || b < 0) return html;
  const article = html.slice(a, b);
  const used = new Set([...article.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  const slug = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section';
  const items = [];
  const withIds = article.replace(/<h([23])( id="([^"]*)")?([^>]*)>([\s\S]*?)<\/h\1>/g, (m, level, _i, id, rest, inner) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/\s+—\s+enforced.*$/, '').trim();
    let hid = id;
    if (!hid) {
      hid = slug(text);
      let n = 2;
      while (used.has(hid)) hid = `${slug(text)}-${n++}`;
      used.add(hid);
    }
    if (level === '2') items.push([hid, text, []]);
    else items.at(-1)?.[2].push([hid, text]);
    return `<h${level} id="${hid}"${rest}>${inner}</h${level}>`;
  });
  html = html.slice(0, a) + withIds + html.slice(b);
  if (items.length < 3) return html;
  const artLang = (article.match(/^<article[^>]*\slang="([^"]+)"/) ?? [])[1];
  const listLang = artLang && artLang !== lang ? ` lang="${artLang}"` : '';
  const toc = `<aside class="doc-toc"><nav aria-labelledby="toc-h"><p class="t-label" id="toc-h">${ON_PAGE[lang] ?? ON_PAGE.en}</p><ol${listLang}>${items
    .map(([id, t, subs]) => `<li><a href="#${id}">${t}</a>${subs.length && subs.length <= 16 ? `<ol>${subs.map(([sid, st]) => `<li><a href="#${sid}">${st}</a></li>`).join('')}</ol>` : ''}</li>`)
    .join('')}</ol><a class="doc-toc__top" href="#top">${BACK_TOP[lang] ?? BACK_TOP.en} ↑</a></nav></aside>`;
  html = html.replace('<main id="top" class="doc-page"><div class="wrap">', '<main id="top" class="doc-page"><div class="wrap doc-grid">');
  const end = html.indexOf('</article>') + '</article>'.length;
  return html.slice(0, end) + toc + html.slice(end);
}

// ---------------------------------------------------------------- the contributor wall on the home pages
// From site/community.json (scripts/site/update-community.mjs): avatars are served from this site, never GitHub.
const WALL_MIN = 12;
function wall(lang, up) {
  let people = [];
  let stars = null;
  try {
    const data = JSON.parse(readFileSync(join(SITE, 'community.json'), 'utf8'));
    people = data.people ?? [];
    stars = data.stars ?? null;
  } catch {
    /* no file yet: the wall shows only the invitation */
  }
  const enLang = lang === 'en' || lang === 'aa' ? '' : ' lang="en"';
  const contribute = `${up}${lang}/contribute/index.html`;
  const total = people.reduce((sum, p) => sum + p.n, 0);
  const face = (p, i) => {
    const pic = p.avatar
      ? `<img src="${up}${esc(p.avatar)}" alt="" width="96" height="96" loading="lazy" decoding="async">`
      : `<span class="eg-wall__initial" aria-hidden="true">${esc(p.login[0].toUpperCase())}</span>`;
    return `<li class="eg-wall__person" style="--i:${i}"><a href="https://github.com/${esc(p.login)}" rel="noopener">${pic}<span class="eg-wall__name">@${esc(p.login)}</span><span class="eg-wall__n">${p.n} ${p.n === 1 ? 'contribution' : 'contributions'}</span></a></li>`;
  };
  const invite = `<li class="eg-wall__person eg-wall__person--you" style="--i:${people.length}"><a href="${contribute}"><span class="eg-wall__plus" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><span class="eg-wall__name">You, next</span><span class="eg-wall__n">Contributor #${people.length + 1}</span></a></li>`;
  const ghosts = Array.from({ length: Math.max(0, WALL_MIN - people.length - 1) }, (_, k) => `<li class="eg-wall__ghost" style="--i:${people.length + 1 + k}" aria-hidden="true"></li>`).join('');
  return `<!--eg-wall--><section class="section eg-wall" id="contributors" aria-labelledby="contributors-h"${enLang}><div class="wrap">
<div class="section-head section-head--split"><div><p class="t-label eg-wall__eyebrow">Contributor wall</p><h2 id="contributors-h">The people building EGDS</h2><p class="muted-lead">Every name here has changed EGDS in public: code, translations, reviews and accessibility fixes. Add yours.</p></div>
<ul class="eg-wall__stats" role="list"><li><b>${people.length}</b> ${people.length === 1 ? 'contributor' : 'contributors'}</li><li><b>${total}</b> contributions</li>${typeof stars === 'number' ? `<li><b>${stars}</b> GitHub ${stars === 1 ? 'star' : 'stars'}</li>` : ''}</ul></div>
<ul class="eg-wall__grid" role="list">${people.map(face).join('')}${invite}${ghosts}</ul>
<p class="eg-wall__foot"><a class="btn btn--primary" href="${contribute}">Make your first contribution</a><a class="link" href="${REPO}/graphs/contributors" rel="noopener">See every contribution on GitHub</a></p>
</div></section><!--/eg-wall-->`;
}
function withWall(html, lang, up) {
  html = html.replace(/<!--eg-wall-->[\s\S]*?<!--\/eg-wall-->/, '');
  const at = html.indexOf('<section class="section" id="contribute"');
  if (at < 0) throw new Error(`no #contribute section on the ${lang} home page`);
  const end = html.indexOf('</section>', at) + '</section>'.length;
  return html.slice(0, end) + wall(lang, up) + html.slice(end);
}

/** Writes the shared nav and footer into a page (idempotent: run it on a page as often as you like). */
function applyChrome(html, lang, { up, home = false, section = null }) {
  const start = html.indexOf('<header class="nav');
  const end = html.indexOf('</header>', start) + '</header>'.length;
  if (start < 0) throw new Error(`no <header class="nav"> in a ${lang} page`);
  html = html.slice(0, start) + nav(lang, { up, home, current: CURRENT[section] ?? null }) + html.slice(end);
  if (home) {
    html = withLandingPictures(withWall(html, lang, up), lang, up);
    const a = html.indexOf('<div class="closing__links">');
    if (a < 0) throw new Error(`no closing__links on the ${lang} home page`);
    html = html.replace(/<p class="close__word" aria-hidden="true">[\s\S]*?<\/p>/, '').replace('closing__cta close--word', 'closing__cta close--type');
    const a2 = html.indexOf('<div class="closing__links">');
    const b2 = html.indexOf('</footer>', a2);
    return `${html.slice(0, a2)}<div class="closing__links">${directory(lang, { up, home })}</div></div>${html.slice(b2)}`;
  }
  html = docLayout(html, lang);
  const f = html.indexOf('<footer');
  const block = footer(lang, { up });
  if (f >= 0) return html.slice(0, f) + block + html.slice(html.indexOf('</footer>', f) + '</footer>'.length);
  const m = html.indexOf('</main>') + '</main>'.length;
  return html.slice(0, m) + block + html.slice(m);
}

// ---------------------------------------------------------------- outputs
const outputs = new Map();
const HAND = ['attribution', 'privacy', 'terms', 'accessibility-proposal'];
outputs.set('site/index.html', applyChrome(readFileSync(join(SITE, 'index.html'), 'utf8'), 'en', { up: './', home: true }));
for (const { code } of LANGS) {
  outputs.set(`site/${code}/index.html`, applyChrome(readFileSync(join(SITE, code, 'index.html'), 'utf8'), code, { up: '../', home: true }));
  for (const h of HAND) {
    const rel = `site/${code}/${h}/index.html`;
    outputs.set(rel, applyChrome(readFileSync(join(ROOT, rel), 'utf8'), code, { up: '../../', section: h }));
  }
}
const header = '/* Synced from packages/ by scripts/site/build-components.mjs. Do not edit. SPDX-License-Identifier: MIT */\n';
const flat = flattenTokens(JSON.parse(readFileSync(join(ROOT, 'packages/tokens/src/tokens.json'), 'utf8')));
outputs.set(
  'site/vendor/egds/tokens.css',
  `${header}:root {\n${Object.entries(flat).map(([n, v]) => `  --egds-${n}: ${v};`).join('\n')}\n}\n`,
);
outputs.set('site/egds-calendar.js', `// Synced from scripts/site/calendar.mjs by scripts/site/build-components.mjs. Do not edit.\n${readFileSync(join(ROOT, 'scripts/site/calendar.mjs'), 'utf8')}`);
outputs.set('site/vendor/egds/styles.css', header + reactStyles());
for (const { code } of LANGS) {
  const sub = (section, html) => outputs.set(`site/${code}/${section}/index.html`, applyChrome(html, code, { up: '../../', section }));
  sub('components', page(code));
  components.forEach((c, i) => outputs.set(`site/${code}/components/items/${c.id}.html`, item(c, code, i)));
  for (const d of DOCS) sub(d.page, docPage(code, d));
  sub('contribute', contributePage(code));
  const egdsCss = ['vendor/egds/tokens.css', 'vendor/egds/styles.css', 'egds-drafts.css', 'components.css'].map((f) => `<link rel="stylesheet" href="../../${f}"/>`).join('\n');
  const th = shell(code, 'Theme generator', 'Turn your institution\'s brand colour into EGDS tokens that pass WCAG 2.2 AA, preview the components and copy the CSS.');
  sub('themes', themePage(code, { head: th.head.replace('</head>', `${egdsCss}\n</head>`), tail: th.tail }));
  sub('get-started', setupPage(code, shell(code, 'Get started', 'Set up EGDS in a website: HTML, Laravel and other server templates, or React, with a prompt for AI coding assistants.')));
  sub('whitepapers', whitepapersIndex(code));
  for (const p of PAPERS)
    outputs.set(`site/${code}/whitepapers/${p.slug}/index.html`, applyChrome(whitepaperPage(code, p), code, { up: '../../../', section: 'whitepapers' }));
  sub('design-guide', guidePage(code, shell(code, 'Design guide', 'Recommendations for designing Ethiopian public websites with EGDS: colour, type, layout, language, speed and trust.')));
}

// ---------------------------------------------------------------- files for AI coding assistants (llms.mjs)
const en = strings('en');
outputs.set('site/llms.txt', llmsIndex(components, groups));
outputs.set('site/llms-full.txt', llmsFull(components, groups, (c) => ({ html: dedent(c.preview(en)), react: c.react ? dedent(c.react(en)) : '' })));
outputs.set('site/egds-rules.md', rulesFile());

// ---------------------------------------------------------------- site search index, one per language (site/search/<lang>.json)
// Short keys keep it small: k kind, t title, c context, u URL from the site root, x extra words.
const SKIP_SEARCH = ['attribution', 'privacy', 'terms'];
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, '’').replace(/\s+/g, ' ').trim();
for (const { code } of LANGS) {
  const entries = [];
  entries.push({ k: 'Page', t: 'EGDS home', c: 'EGDS', u: `${code}/`, x: 'home start overview design system ethiopia government' });
  for (const g of guides()) entries.push({ k: 'Guide', t: g.title, c: 'Start here', u: `${code}/components/#c-${g.id}`, x: strip(g.body).slice(0, 300) });
  for (const c of components)
    entries.push({ k: 'Component', t: c.name, c: `${c.group} · ${c.status === 'stable' ? 'Stable' : 'Draft'}`, u: `${code}/components/#c-${c.id}`, x: `${aliasesOf(c.id)} ${strip(inline(c.summary))}` });
  for (const [rel, html] of outputs) {
    const m = rel.match(new RegExp(`^site/${code}/([a-z-]+(?:/[a-z0-9-]+)?)/index\\.html$`));
    if (!m || m[1] === 'components' || SKIP_SEARCH.includes(m[1])) continue;
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    const h1 = strip((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) ?? [])[1] ?? m[1]);
    const lede = strip((main.match(/<p[^>]*>([\s\S]*?)<\/p>/) ?? [])[1] ?? '').slice(0, 200);
    const kind = m[1].startsWith('whitepapers/') ? 'Whitepaper' : 'Page';
    entries.push({ k: kind, t: h1, c: kind === 'Whitepaper' ? 'Whitepapers' : 'EGDS', u: `${code}/${m[1]}/`, x: lede });
    if (m[1] === 'changelog') continue;
    for (const [, id, h] of main.matchAll(/<h2[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g))
      entries.push({ k: 'Section', t: strip(h), c: h1, u: `${code}/${m[1]}/#${id}` });
  }
  outputs.set(`site/search/${code}.json`, JSON.stringify(entries) + '\n');
}

const over = components.filter((c) => weightOf(c).total > BUDGET);
if (over.length) {
  console.error(`✖ Over the ${kb(BUDGET)} weight budget: ${over.map((c) => `${c.name} (${kb(weightOf(c).total)})`).join(', ')}`);
  process.exitCode = 1;
}
// ---------------------------------------------------------------- search engines: canonical, hreflang, social cards, sitemap (seo.mjs)
const langMap = languageMap(outputs);
for (const [rel, html] of outputs) if (rel.endsWith('.html')) outputs.set(rel, withSeo(rel, html, langMap));
outputs.set('site/sitemap.xml', sitemap(langMap));
outputs.set('site/robots.txt', robots());

let stale = 0;
for (const [rel, content] of outputs) {
  outputs.set(rel, content.replace(/<link rel="preload" href="[^"]*fonts\/[^"]+"[^>]*\/>/g, ''));
}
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
const heaviest = [...components].sort((a, b) => weightOf(b).total - weightOf(a).total)[0];
console.log(`✔ Every component within ${kb(BUDGET)} gzipped; heaviest: ${heaviest.name}, ${kb(weightOf(heaviest).total)}.`);
if (!checkPageBudgets(ROOT)) process.exitCode = 1;
