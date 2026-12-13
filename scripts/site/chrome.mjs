// SPDX-License-Identifier: MIT
/**
 * The site chrome: one nav (with its mega menus) and one footer for every page in every language.
 * build-components.mjs writes them into the home pages, the hand-written pages and the generated
 * pages, so a link added here appears everywhere. Translate the words in L; anything a language
 * lacks shows in English, marked lang="en".
 */
import { components, groups } from './registry.mjs';

export const REPO = 'https://github.com/Yaltopia/EGDS';
export const LANG_NAMES = [
  ['en', 'English', 'English'],
  ['am', 'አማርኛ', 'Amharic'],
  ['om', 'Afaan Oromoo', 'Afaan Oromoo'],
  ['ti', 'ትግርኛ', 'Tigrinya'],
  ['so', 'Af-Soomaali', 'Somali'],
  ['aa', 'Qafaraf', 'Afar'],
];

const EN = {
  skip: 'Skip to content', components: 'Components', languages: 'Languages', standard: 'Standard', fonts: 'Fonts',
  contribute: 'Contribute', changelog: 'Changelog', lede: 'Open components for Ethiopian public websites.',
  project: 'Project', rules: 'Rules', sponsor: 'Sponsor', sponsorCap: 'Main contributor and sponsor',
  disc: 'EGDS is an independent open-source project. It is not affiliated with, endorsed by or operated by any government entity.',
  privacy: 'Privacy', terms: 'Terms', credits: 'Fonts and contributors',
  design: 'Design', whitepapers: 'Whitepapers', menu: 'Menu', close: 'Close menu', start: 'Get started',
  search: 'Search', searchPh: 'Search components, guides and pages', searchClose: 'Close search',
};
/** Translated chrome words, taken from the reviewed home pages. */
const L = {
  en: EN,
  aa: {},
  am: {
    skip: 'ወደ ይዘቱ ይዝለሉ', components: 'ክፍሎች', languages: 'ቋንቋዎች', standard: 'ደረጃ', fonts: 'ፊደላት', contribute: 'ይሳተፉ', changelog: 'የለውጥ መዝገብ', lede: 'ለኢትዮጵያ የሕዝብ ድረ ገጾች ክፍት ክፍሎች።', project: 'ፕሮጀክት', rules: 'ደንቦች', sponsor: 'ደጋፊ', sponsorCap: 'ዋና አስተዋጽኦ አድራጊና ደጋፊ',
    disc: 'EGDS ራሱን የቻለ ክፍት ምንጭ ፕሮጀክት ነው። ከየትኛውም የመንግሥት አካል ጋር ግንኙነት የለውም፤ በመንግሥት አልተደገፈም ወይም አይመራም።',
    privacy: 'ግላዊነት', terms: 'ውሎች', credits: 'ፊደላትና አስተዋጽኦ አድራጊዎች',
    design: 'ዲዛይን', whitepapers: 'ጥናታዊ ጽሑፎች', menu: 'ማውጫ', close: 'ማውጫውን ዝጋ', start: 'ይጀምሩ',
    search: 'ፈልግ', searchPh: 'ክፍሎችን፣ መመሪያዎችን እና ገጾችን ይፈልጉ', searchClose: 'ፍለጋውን ዝጋ',
  },
  om: {
    skip: 'Gara qabiyyeetti darbi', components: 'Qaamolee', languages: 'Afaanota', standard: 'Ulaagaa', fonts: 'Qubeewwan', contribute: 'Gumaachi', changelog: 'Galmee jijjiiramaa', start: 'Jalqabi',
    disc: 'EGDS pirojektii madda banaa of danda’ee dha. Qaama mootummaa kamiinuu wajjin walitti hidhamiinsa hin qabu, hin deeggaramu, hin bulchamus.',
  },
  ti: {
    skip: 'ናብ ትሕዝቶ ሕለፍ', components: 'ክፋላት', languages: 'ቋንቋታት', standard: 'መለክዒ', fonts: 'ፊደላት', contribute: 'ኣበርክት', changelog: 'መዝገብ ለውጥታት', start: 'ጀምር',
    disc: 'EGDS ርእሱ ዝኸኣለ ናይ ክፉት ምንጪ ፕሮጀክት እዩ። ምስ ዝኾነ ኣካል መንግስቲ ዝምድና የብሉን፤ ብመንግስቲ ኣይድገፍን ኣይመሓደርን።',
  },
  so: {
    skip: 'U gudub nuxurka', components: 'Qaybaha', languages: 'Luqadaha', standard: 'Heerka', fonts: 'Farta', contribute: 'Ka qayb qaado', changelog: 'Diiwaanka isbeddelka', start: 'Bilow',
    disc: 'EGDS waa mashruuc il furan oo madax-bannaan. Xiriir lama laha, lama ansixin, lamana maamulo hay’ad dowladeed.',
  },
};

/** A chrome word in the page language, or in English marked as such. */
export function w(lang, key) {
  const own = L[lang]?.[key];
  if (own) return own;
  return lang === 'en' || lang === 'aa' ? EN[key] : `<span lang="en">${EN[key]}</span>`;
}
export const plain = (lang, key) => L[lang]?.[key] ?? EN[key];
/** English-only menu text: marked lang="en" on pages in another language. */
const en = (lang, text) => (lang === 'en' || lang === 'aa' ? text : `<span lang="en">${text}</span>`);
/** lang="en" on an element whose text is English-only, on pages in another language. */
const enAttr = (lang) => (lang === 'en' || lang === 'aa' ? '' : ' lang="en"');

const GH = '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
const CHEV = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
export const GH_ICON = GH;
const GLOBE = '<svg class="eg-globe" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="8" r="6.4"/><path d="M1.6 8h12.8M8 1.6c1.8 1.9 2.6 4 2.6 6.4S9.8 12.5 8 14.4C6.2 12.5 5.4 10.4 5.4 8S6.2 3.5 8 1.6z"/></svg>';
const CHECK = '<svg class="eg-lang__check" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 8.5 3 3 6-7"/></svg>';
/** The release shown beside the logo. */
export const VERSION = '0.1';

/**
 * Link helpers for a page. `up` reaches the site root ('./' on /index.html, '../' on a home page,
 * '../../' below it); `home` is true on a language's home page, whose sections are in-page anchors.
 */
const linker = (lang, up, home) => ({
  page: (p) => `${up}${lang}/${p}/index.html`,
  home: `${up}${lang}/index.html`,
  anchor: (id) => (home ? `#${id}` : `${up}${lang}/index.html#${id}`),
  cx: (id) => `${up}${lang}/components/index.html${id ? `#c-${id}` : ''}`,
});

const curr = (on) => (on ? ' aria-current="page"' : '');

const ARROW = '<svg class="egh-arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11 11 5M6 5h5v5"/></svg>';
const CROSS = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
const MENU = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M3 6h14M3 10h14M9 14h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';

/**
 * The header, after the mega menu of yaltopiatech.com: a rounded bar with three words in the middle,
 * each opening a panel of link rows, a featured card and two dark action cards. Menus are
 * disclosure buttons (click, Enter, Escape; hover on a mouse), driven by egds-nav.js. On a phone the
 * words fold into one sheet with the same links. `current`: components | design | whitepapers | null.
 */
const SEARCH_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" stroke-width="2"/><path d="m13 13 4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

export function nav(lang, { up, home = false, current = null }) {
  const l = linker(lang, up, home);
  const n = components.length;
  const count = (g) => components.filter((c) => c.group === g).length;
  const first = (g) => components.find((c) => c.group === g)?.id;
  const row = (href, name, meta = '') =>
    `<a class="egh-row" href="${href}"${enAttr(lang)}><span class="egh-row__t">${name}${meta ? (/^\d+$/.test(meta) ? `<small class="egh-count">${meta}</small>` : `<small class="egh-desc">${meta}</small>`) : ''}</span>${ARROW}</a>`;
  const groupRows = groups.map((g) => row(l.cx(first(g)), g, String(count(g)))).join('');
  const designRows = [
    row(l.page('themes'), 'Theme generator', 'Your colour, checked'),
    row(l.page('design-guide'), 'Design guide', 'Colour, type, layout'),
    row(l.anchor('fonts'), 'Ethiopic typefaces', 'Self-hosted'),
    row(l.anchor('languages'), 'Six languages', 'Two scripts'),
  ].join('');
  const darkCard = (href, title, label, { soft = false } = {}) =>
    `<a class="egh-cta${soft ? ' egh-cta--soft' : ''}" href="${href}"${enAttr(lang)}><span class="egh-cta__t">${title}</span><span class="egh-cta__l">${label}${ARROW}</span></a>`;
  const panel = (id, label, rows, more, feature, ctas) =>
    `<div class="egh-panel" id="${id}" hidden><div class="egh-panel__in"><nav class="egh-panel__links" aria-label="${label}">${rows}<a class="egh-more" href="${more[0]}"${enAttr(lang)}>${more[1]} ${ARROW}</a></nav>${feature}<div class="egh-ctas">${ctas}</div></div></div>`;

  const states = `<div class="egh-states" aria-hidden="true"><span class="ms ms--rest">Default</span><span class="ms ms--hover">Hover</span><span class="ms ms--focus">Focus</span><span class="ms ms--off">Disabled</span></div>`;
  const swatches = `<div class="egh-swatches" aria-hidden="true">${['#056B26', '#0B6E6E', '#1D4ED8', '#8A1538', '#C2410C', '#334155'].map((c) => `<i style="--c:${c}"></i>`).join('')}</div>`;
  const feature = (href, title, body, art, label) =>
    `<a class="egh-feature" href="${href}"${enAttr(lang)}><span class="egh-feature__t">${title}</span><span class="egh-feature__b">${body}</span>${art}<span class="egh-feature__l">${label} ${ARROW}</span></a>`;

  const componentsPanel = panel(
    'egh-p-components',
    plain(lang, 'components'),
    groupRows,
    [l.cx(), `All ${n} components`],
    feature(l.cx('button'), 'Every state, every component', `${n} components with live previews in six languages, copy-ready HTML and a usage policy.`, states, 'Open the explorer'),
    darkCard(`${REPO}/tree/main/packages/react#readme`, 'Install only what you use: <code>@egds/react-button</code>', 'React package') +
      darkCard(`${REPO}/issues/new?template=component_proposal.yml`, 'Need a component for your service?', 'Propose one', { soft: true }),
  );
  const designPanel = panel(
    'egh-p-design',
    plain(lang, 'design'),
    designRows,
    [l.page('design-guide'), 'Read the design guide'],
    feature(l.page('themes'), 'Your institution’s colour', 'Turn a brand colour into EGDS tokens that pass WCAG 2.2 AA, and preview every component in it.', swatches, 'Make a theme'),
    darkCard(l.page('whitepapers'), 'Studies of Ethiopian script, calendar and services', 'Read the whitepapers') +
      darkCard(l.page('get-started'), 'Set up EGDS in your project, with a prompt for AI assistants', 'Open the setup guide', { soft: true }),
  );

  const here = LANG_NAMES.find(([code]) => code === lang) ?? LANG_NAMES[0];
  const langLink = ([code, name, english]) =>
    `<a href="${up}${code}/index.html" lang="${code}" hreflang="${code}"${code === lang ? ' aria-current="true"' : ''}><b>${name}</b><span lang="en">${english}</span>${code === lang ? CHECK : ''}</a>`;
  const langList = `<div class="egh-langs">${LANG_NAMES.map(langLink).join('')}</div><a class="egh-langs__help" href="${l.page('translations')}"${enAttr(lang)}>Help translate EGDS ${ARROW}</a>`;

  const trigger = (key, id, on) =>
    `<button class="egh-link" type="button" aria-expanded="false" aria-controls="${id}"${on ? ' data-current' : ''}>${w(lang, key)}${CHEV}</button>`;
  const sheetGroup = (key, id, rows, more) =>
    `<div class="egh-sheet__group"><button class="egh-sheet__head" type="button" aria-expanded="false" aria-controls="${id}">${w(lang, key)}${CHEV}</button><div class="egh-sheet__body" id="${id}" hidden>${rows}<a class="egh-more" href="${more[0]}"${enAttr(lang)}>${more[1]} ${ARROW}</a></div></div>`;

  return `<header class="nav eg-nav egh" data-egh><div class="wrap egh-wrap"><div class="egh-bar"><a class="skip-link" href="#top">${w(lang, 'skip')}</a>
<a class="egh-logo" href="${home ? '#top' : l.home}"><span class="mark" data-mark="stack" aria-hidden="true"></span><span>EGDS</span><span class="egh-ver" aria-hidden="true">v${VERSION}</span></a>
<nav class="egh-main" aria-label="Main"><ul role="list">
<li class="egh-item">${trigger('components', 'egh-p-components', current === 'components')}${componentsPanel}</li>
<li class="egh-item">${trigger('design', 'egh-p-design', current === 'design')}${designPanel}</li>
<li class="egh-item"><a class="egh-link" href="${l.page('whitepapers')}"${curr(current === 'whitepapers')}>${w(lang, 'whitepapers')}</a></li>
</ul></nav>
<div class="egh-end">
<button class="egh-search" type="button" aria-haspopup="dialog" aria-label="${plain(lang, 'search')}" aria-keyshortcuts="Control+K Meta+K" data-egs data-egs-index="${up}search/${lang}.json" data-egs-root="${up}" data-egs-lang="${lang}" data-egs-ph="${plain(lang, 'searchPh')}" data-egs-close="${plain(lang, 'searchClose')}">${SEARCH_SVG}<span class="egh-search__w">${w(lang, 'search')}</span><kbd class="egh-search__k" aria-hidden="true">Ctrl K</kbd></button>
<div class="egh-lang"><button class="egh-link egh-lang__btn" type="button" aria-expanded="false" aria-controls="egh-p-lang" aria-label="${plain(lang, 'languages')}: ${here[1]}">${GLOBE}<span class="egh-lang__name">${here[1]}</span><span class="egh-lang__code" aria-hidden="true">${lang.toUpperCase()}</span>${CHEV}</button><div class="egh-pop" id="egh-p-lang" hidden>${langList}</div></div>
<a class="egh-star" href="${REPO}"${enAttr(lang)}><span class="egh-star__l">${GH}<span class="egh-star__w">Star</span><span class="sr-only"> EGDS on GitHub</span></span><span class="eg-star__n egh-star__n" data-stars hidden></span></a>
<a class="btn btn--primary egh-kit" href="${l.page('get-started')}"${curr(current === 'start')}>${w(lang, 'start')}</a>
<button class="egh-toggle" type="button" aria-expanded="false" aria-controls="egh-sheet" data-open-label="${plain(lang, 'menu')}" data-close-label="${plain(lang, 'close')}" aria-label="${plain(lang, 'menu')}"><span class="egh-toggle__open">${MENU}</span><span class="egh-toggle__close">${CROSS}</span></button>
</div></div></div>
<div class="egh-sheet" id="egh-sheet" hidden><div class="egh-sheet__in wrap">
<nav aria-label="${plain(lang, 'menu')}">
${sheetGroup('components', 'egh-s-components', groupRows, [l.cx(), `All ${n} components`])}
${sheetGroup('design', 'egh-s-design', designRows, [l.page('design-guide'), 'Read the design guide'])}
<a class="egh-sheet__head" href="${l.page('whitepapers')}"${curr(current === 'whitepapers')}>${w(lang, 'whitepapers')}</a>
${sheetGroup('languages', 'egh-s-lang', `<div class="egh-langs egh-langs--sheet">${LANG_NAMES.map(langLink).join('')}</div>`, [l.page('translations'), 'Help translate EGDS'])}
</nav>
<div class="egh-sheet__actions"><a class="btn btn--primary" href="${l.page('get-started')}"${curr(current === 'start')}>${w(lang, 'start')}</a><a class="egh-star egh-star--wide" href="${REPO}"${enAttr(lang)}><span class="egh-star__l">${GH}Star on GitHub</span><span class="eg-star__n egh-star__n" data-stars hidden></span></a></div>
</div></div>
<script type="module" src="${up}egds-nav.js"></script><script type="module" src="${up}egds-search.js"></script></header>`;
}

/** The footer directory: brand, three numbered link columns on a hairline grid, sponsor, legal row. */
export function directory(lang, { up, home = false }) {
  const l = linker(lang, up, home);
  const col = (n, title, links) =>
    `<div class="eg-foot__col"><h3><span class="eg-foot__n" aria-hidden="true">${n}</span>${title}</h3><ul>${links.map((x) => `<li>${x}</li>`).join('')}</ul></div>`;
  return `<div class="eg-foot">
<div class="eg-foot__top">
<div class="eg-foot__brand"><a class="nav__logo" href="${home ? '#top' : l.home}"><span class="mark" data-mark="stack" aria-hidden="true"></span>EGDS</a><p class="eg-foot__lede">${w(lang, 'lede')}</p><p class="eg-foot__actions"><a class="eg-gh eg-foot__gh" href="${REPO}">${GH}GitHub</a><a class="eg-foot__more" href="${l.page('contribute')}">${w(lang, 'contribute')} →</a></p></div>
<nav class="eg-foot__cols" aria-label="${plain(lang, 'project')}">
${col('01', w(lang, 'project'), [
  `<a href="${l.cx()}">${w(lang, 'components')}</a>`,
  `<a href="${l.anchor('standard')}">${w(lang, 'standard')}</a>`,
  `<a href="${l.anchor('fonts')}">${w(lang, 'fonts')}</a>`,
  `<a href="${l.page('accessibility-proposal')}">${en(lang, 'Accessibility proposal')}</a>`,
  `<a href="${l.page('changelog')}">${w(lang, 'changelog')}</a>`,
])}
${col('02', w(lang, 'rules'), [
  `<a href="${l.page('contribute')}">${w(lang, 'contribute')}</a>`,
  `<a href="${l.page('contributing')}">${en(lang, 'Contributing')}</a>`,
  `<a href="${l.page('code-of-conduct')}">${en(lang, 'Code of conduct')}</a>`,
  `<a href="${l.page('governance')}">${en(lang, 'Governance')}</a>`,
  `<a href="${l.page('security')}">${en(lang, 'Security')}</a>`,
])}
${col('03', w(lang, 'languages'), LANG_NAMES.map(([code, name]) => `<a href="${up}${code}/index.html" lang="${code}" hreflang="${code}"${code === lang ? ' aria-current="true"' : ''}>${name}</a>`))}
</nav>
</div>
<div class="eg-foot__meta"><a class="eg-sponsor" href="https://yaltopiatech.com" rel="noopener"><img src="${up}brand/yaltopia-tech.svg" alt="" width="20" height="30"/><span>Yaltopia Tech</span></a><span class="eg-foot__cap">${w(lang, 'sponsorCap')}</span><p class="footer__disclaimer">${w(lang, 'disc')}</p></div>
<div class="eg-foot__legal"><span>© 2026 EGDS</span><span class="eg-foot__links"><a href="${l.page('privacy')}">${w(lang, 'privacy')}</a> <a href="${l.page('terms')}">${w(lang, 'terms')}</a> <a class="eg-foot__credits" href="${l.page('attribution')}">${w(lang, 'credits')}</a></span><span class="eg-foot__mit">MIT · <a href="${REPO}/blob/main/LICENSE">${en(lang, 'Licence')}</a></span></div>
</div>`;
}

/** The full footer for pages other than a home page (those keep their close row above the directory). */
export const footer = (lang, opts) => `<footer class="footer eg-footer"><div class="wrap">${directory(lang, opts)}</div></footer>`;

