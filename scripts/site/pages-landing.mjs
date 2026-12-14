// SPDX-License-Identifier: MIT
/**
 * The two pictures on the home pages, drawn with the real EGDS components (registry.mjs previews,
 * in the page's language) instead of mock-up windows:
 *   hero        a service page on .gov.et with the Ethiopian date picker open, and floating cards
 *   components  a bento of live components, each a link into the explorer; buttons above it switch
 *               every tile to another language (site/egds-landing.js)
 * Both are pictures: their controls are inert and hidden from assistive technology, and each has a
 * text alternative. build-components.mjs writes them into every home page (idempotent).
 */
import { components, LANGS, strings } from './registry.mjs';

const previewLang = (code) => (code === 'aa' ? 'en' : code);
const byId = (id) => components.find((c) => c.id === id);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A component's preview with its ids made unique on the page (they all start with cx-). */
function render(id, lang, prefix) {
  const html = byId(id).preview(strings(previewLang(lang)));
  return html
    .replace(/\b(id|for|aria-describedby|aria-controls|aria-labelledby)="([^"]*)"/g, (_, attr, v) => `${attr}="${v.replace(/\bcx-/g, `${prefix}-`)}"`)
    .replace(/\s*\n\s*/g, '\n')
    .trim();
}

/** Only the first button of the button preview: one primary action. */
const primaryButton = (lang) => (render('button', lang, 'lph-btn').match(/<button[^>]*egds-button--primary[^>]*>[\s\S]*?<\/button>/) ?? [''])[0];

const HOST = { en: 'services.gov.et/appointment', am: 'services.gov.et/am/appointment', om: 'services.gov.et/om/appointment', ti: 'services.gov.et/ti/appointment', so: 'services.gov.et/so/appointment', aa: 'services.gov.et/aa/appointment' };
const LOCK = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="7" width="10" height="7" rx="1.6" fill="currentColor"/></svg>';

export function heroStage(lang) {
  const pl = previewLang(lang);
  return `<div class="hero__window eg-hero__window lp-hero" role="img" aria-label="A public service page built with EGDS: the .gov.et banner, a four-step progress indicator and the Ethiopian date picker open on Tahsas 2019, with cards for the language switcher, status tags and a confirmation panel">
<div class="lp-hero__stage" aria-hidden="true" inert>
<div class="lp-page" lang="${pl}">
<div class="lp-page__bar"><span class="lp-dots"><i></i><i></i><i></i></span><span class="lp-page__url">${LOCK}<span lang="en">${HOST[lang] ?? HOST.en}</span></span></div>
${render('public-service-banner', lang, 'lph-psb')}
<div class="lp-page__body">
<div class="lp-page__form">${render('step-indicator', lang, 'lph-steps')}${render('date-picker', lang, 'lph-dp')}<div class="lp-page__go">${primaryButton(lang)}</div></div>
</div>
</div>
<div class="lp-float lp-float--lang" lang="${pl}"><span class="lp-float__k" lang="en">Language switcher</span>${render('language-switcher', lang, 'lph-lang').replace('<details class="egds-lang__menu"', '<details class="egds-lang__menu" open')}</div>
<div class="lp-float lp-float--done" lang="${pl}">${render('confirmation-panel', lang, 'lph-done')}</div>
<div class="lp-float lp-float--tags" lang="${pl}"><span class="lp-float__k" lang="en">Status tags</span>${render('tag', lang, 'lph-tag')}<span class="lp-aa" lang="en"><b>AA</b> 7.4 : 1 contrast</span></div>
</div>
</div>`;
}

/** The bento: [component id, size class]. */
const TILES = [
  ['fayda-sign-in', 'lp-tile--tall'],
  ['phone-number', ''],
  ['alert', ''],
  ['step-indicator', ''],
  ['otp-input', 'lp-tile--tall'],
  ['tag', 'lp-tile--wide'],
  ['button', ''],
  ['confirmation-panel', ''],
  ['language-switcher', ''],
];

const tileBody = (lang, i) => TILES.map(([id], j) => (j === i ? render(id, lang, `lpb${j}`) : '')).join('');

export function bento(lang, up) {
  const pl = previewLang(lang);
  const cx = (id) => `${up}${lang}/components/index.html#c-${id}`;
  const enAttr = lang === 'en' || lang === 'aa' ? '' : ' lang="en"';
  const tiles = TILES.map(([id, size], i) => {
    const c = byId(id);
    return `<li class="lp-tile ${size}"><div class="lp-tile__head"><a class="lp-tile__link" href="${cx(id)}"${enAttr}>${esc(c.name)}</a><span class="lp-tile__st lp-tile__st--${c.status}"${enAttr}>${c.status === 'stable' ? 'Stable' : 'Draft'}</span></div><div class="lp-tile__view" aria-hidden="true" inert><div class="lp-tile__canvas" lang="${pl}" data-lp-tile="${i}">${tileBody(lang, i)}</div></div></li>`;
  }).join('\n');
  const langs = LANGS.map(
    (l) => `<button type="button" lang="${l.code}" aria-pressed="${l.code === lang}" data-lp-lang="${l.code}">${esc(l.name)}</button>`,
  ).join('');
  const templates = LANGS.filter((l) => l.code !== lang)
    .map((l) => `<template data-lp-tpl="${l.code}" data-lp-pl="${previewLang(l.code)}">${TILES.map((_, i) => `<div data-lp-part="${i}">${tileBody(l.code, i)}</div>`).join('')}</template>`)
    .join('\n');
  return `<div class="lp-bento" data-lp-bento>
<div class="lp-bento__bar"><p class="lp-bento__hint"${enAttr}>Live components, in every language</p><div class="lp-bento__langs" role="group" aria-label="Language of the examples" hidden data-lp-langs>${langs}</div></div>
<ul class="lp-bento__grid" role="list">
${tiles}
</ul>
${templates}
<script type="module" src="${up}egds-landing.js"></script>
</div>`;
}

/** Finds the end of the <div> that opens at `start` (balanced div tags). */
export function divEnd(html, start) {
  const re = /<div\b|<\/div>/g;
  re.lastIndex = start;
  let depth = 0;
  for (let m; (m = re.exec(html)); ) {
    depth += m[0] === '</div>' ? -1 : 1;
    if (depth === 0) return m.index + '</div>'.length;
  }
  throw new Error('unbalanced <div>');
}

/** Replaces the div that starts with `opening` with `block`. */
export function replaceDiv(html, opening, block, where) {
  const at = html.indexOf(opening);
  if (at < 0) throw new Error(`no ${opening} on ${where}`);
  return html.slice(0, at) + block + html.slice(divEnd(html, at));
}

/** The EGDS component styles the pictures need, linked once in the page head. */
export function withComponentCss(html, up) {
  if (html.includes('vendor/egds/styles.css')) return html;
  const link = `<link rel="stylesheet" href="${up}egds.css"/>`;
  if (!html.includes(link)) throw new Error('no egds.css link on a home page');
  return html.replace(link, `${link}<link rel="stylesheet" href="${up}vendor/egds/tokens.css"/><link rel="stylesheet" href="${up}vendor/egds/styles.css"/><link rel="stylesheet" href="${up}egds-drafts.css"/>`);
}

/** Writes both pictures into a home page. Runs on its own output, so it matches the class it writes. */
export function withLandingPictures(html, lang, up) {
  html = withComponentCss(html, up);
  html = replaceDiv(html, '<div class="hero__window eg-hero__window', heroStage(lang), `the ${lang} home page`);
  // nine live tiles need two screens (system.css: one section per screen, --h screens tall)
  html = html.replace(/<section class="section" id="components"(?: style="--h: 2")? aria-labelledby="components-h">/, '<section class="section" id="components" style="--h: 2" aria-labelledby="components-h">');
  const opening = html.includes('<div class="lp-bento"') ? '<div class="lp-bento"' : '<div class="ui app fill"';
  return replaceDiv(html, opening, bento(lang, up), `the ${lang} home page`);
}
