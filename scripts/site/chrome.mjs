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
  contribute: 'Contribute', changelog: 'Changelog', cta: 'Download the starter kit', lede: 'Open components for Ethiopian public websites.',
  project: 'Project', rules: 'Rules', sponsor: 'Sponsor', sponsorCap: 'Main contributor and sponsor',
  disc: 'EGDS is an independent open-source project. It is not affiliated with, endorsed by or operated by any government entity.',
  privacy: 'Privacy', terms: 'Terms', credits: 'Fonts and contributors',
};
/** Translated chrome words, taken from the reviewed home pages. */
const L = {
  en: EN,
  aa: {},
  am: {
    skip: 'ወደ ይዘቱ ይዝለሉ', components: 'ክፍሎች', languages: 'ቋንቋዎች', standard: 'ደረጃ', fonts: 'ፊደላት', contribute: 'ይሳተፉ', changelog: 'የለውጥ መዝገብ',
    cta: 'የመነሻ ኪቱን ያውርዱ', lede: 'ለኢትዮጵያ የሕዝብ ድረ ገጾች ክፍት ክፍሎች።', project: 'ፕሮጀክት', rules: 'ደንቦች', sponsor: 'ደጋፊ', sponsorCap: 'ዋና አስተዋጽኦ አድራጊና ደጋፊ',
    disc: 'EGDS ራሱን የቻለ ክፍት ምንጭ ፕሮጀክት ነው። ከየትኛውም የመንግሥት አካል ጋር ግንኙነት የለውም፤ በመንግሥት አልተደገፈም ወይም አይመራም።',
    privacy: 'ግላዊነት', terms: 'ውሎች', credits: 'ፊደላትና አስተዋጽኦ አድራጊዎች',
  },
  om: {
    skip: 'Gara qabiyyeetti darbi', components: 'Qaamolee', languages: 'Afaanota', standard: 'Ulaagaa', fonts: 'Qubeewwan', contribute: 'Gumaachi', changelog: 'Galmee jijjiiramaa',
    cta: 'Meeshaa jalqabaa buufadhu',
    disc: 'EGDS pirojektii madda banaa of danda’ee dha. Qaama mootummaa kamiinuu wajjin walitti hidhamiinsa hin qabu, hin deeggaramu, hin bulchamus.',
  },
  ti: {
    skip: 'ናብ ትሕዝቶ ሕለፍ', components: 'ክፋላት', languages: 'ቋንቋታት', standard: 'መለክዒ', fonts: 'ፊደላት', contribute: 'ኣበርክት', changelog: 'መዝገብ ለውጥታት',
    cta: 'መጀመሪ ኪት ኣውርድ',
    disc: 'EGDS ርእሱ ዝኸኣለ ናይ ክፉት ምንጪ ፕሮጀክት እዩ። ምስ ዝኾነ ኣካል መንግስቲ ዝምድና የብሉን፤ ብመንግስቲ ኣይድገፍን ኣይመሓደርን።',
  },
  so: {
    skip: 'U gudub nuxurka', components: 'Qaybaha', languages: 'Luqadaha', standard: 'Heerka', fonts: 'Farta', contribute: 'Ka qayb qaado', changelog: 'Diiwaanka isbeddelka',
    cta: 'Soo deji qalabka bilowga',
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
/** A mega-menu link: a name, and an optional one-line description under it. */
const mi = (lang, href, name, desc) => `<a href="${href}"${enAttr(lang)}>${name}${desc ? `<span>${desc}</span>` : ''}</a>`;

const GH = '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
const CHEV = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
const BARS = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>';
export const GH_ICON = GH;
const GLOBE = '<svg class="eg-globe" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="8" r="6.4"/><path d="M1.6 8h12.8M8 1.6c1.8 1.9 2.6 4 2.6 6.4S9.8 12.5 8 14.4C6.2 12.5 5.4 10.4 5.4 8S6.2 3.5 8 1.6z"/></svg>';
const CHECK = '<svg class="eg-lang__check" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 8.5 3 3 6-7"/></svg>';
/** The release shown beside the logo. */
export const VERSION = '0.1';
const GFI = `${REPO}/issues?q=${encodeURIComponent('is:open label:"good first issue"')}`;
export const ZIP = `${REPO}/archive/refs/heads/main.zip`;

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

/** The header. `current`: components | contribute | changelog | standard | null. */
export function nav(lang, { up, home = false, current = null }) {
  const l = linker(lang, up, home);
  const stable = components.filter((c) => c.status === 'stable');
  const byGroup = (g) => components.filter((c) => c.group === g);
  const forms = byGroup('Forms');
  const navFeedback = [...byGroup('Navigation'), ...byGroup('Feedback'), ...byGroup('Content')].filter((c) => c.status !== 'stable');
  const link = (c) => mi(lang, l.cx(c.id), c.name);

  const componentsMenu = `<div class="nav__menu"><div class="wrap grid">
<div class="menu-col span-3"><p class="t-label">${en(lang, 'Stable, in @egds/react')}</p>${stable.slice(0, 4).map(link).join('')}<p class="t-label">${en(lang, 'Design')}</p>${mi(lang, l.page('themes'), 'Theme generator', 'Your colour, checked for contrast')}${mi(lang, l.page('design-guide'), 'Design guide', 'Colour, type, layout, trust')}</div>
<div class="menu-col span-3"><p class="t-label">${en(lang, `Forms · ${forms.length}`)}</p>${forms.slice(0, 6).map(link).join('')}<a class="menu-more" href="${l.cx('text-input')}"${enAttr(lang)}>All ${forms.length} form components →</a></div>
<div class="menu-col span-3"><p class="t-label">${en(lang, 'Navigation, feedback, content')}</p>${navFeedback.slice(0, 6).map(link).join('')}<a class="menu-more" href="${l.cx()}"${enAttr(lang)}>All ${components.length} components →</a></div>
<a class="menu-card span-3" href="${l.cx('button')}"><div class="panel"><div class="menu-states" aria-hidden="true"><span class="ms ms--rest">${en(lang, 'Default')}</span><span class="ms ms--hover">${en(lang, 'Hover')}</span><span class="ms ms--focus">${en(lang, 'Focus')}</span><span class="ms ms--off">${en(lang, 'Disabled')}</span></div></div><span class="t-card">${en(lang, 'Every state, every component')}</span><span class="t-small muted">${en(lang, `${groups.length} groups, ${components.length} components, six languages`)}</span></a>
</div></div>`;

  const contributeMenu = `<div class="nav__menu"><div class="wrap grid">
<div class="menu-col span-3"><p class="t-label">${en(lang, 'Get involved')}</p>${mi(lang, l.page('contribute'), 'Contribution hub', 'Six ways to help, by time and skill')}${mi(lang, GFI, 'Good first issues', 'Small tasks with a guide')}${mi(lang, l.page('translations'), 'Translations', 'Status of each language')}${mi(lang, l.page('whitepapers'), 'Whitepapers', 'Studies of Ethiopian systems')}</div>
<div class="menu-col span-3"><p class="t-label">${w(lang, 'rules')}</p>${mi(lang, l.page('contributing'), 'Contributing guide', 'Issues, sign-off, reviews')}${mi(lang, l.page('code-of-conduct'), 'Code of conduct', 'How we treat each other')}${mi(lang, l.page('governance'), 'Governance', 'Who decides, and how')}</div>
<div class="menu-col span-3"><p class="t-label">${w(lang, 'project')}</p><a href="${l.page('changelog')}">${w(lang, 'changelog')}<span>${en(lang, 'Every change, by release')}</span></a>${mi(lang, l.page('security'), 'Security', 'Report a vulnerability privately')}<a href="${l.anchor('fonts')}">${w(lang, 'fonts')}<span>${en(lang, 'Ethiopic type, self-hosted')}</span></a></div>
<a class="menu-card span-3" href="${l.page('accessibility-proposal')}"><div class="panel"><div class="menu-doc" aria-hidden="true"><b>${en(lang, 'Draft directive')}</b><span>${en(lang, 'Article 3. Technical standard')}</span><span>${en(lang, 'WCAG 2.2 Level AA for every public website and app.')}</span></div></div><span class="t-card">${en(lang, 'Accessibility proposal')}</span><span class="t-small muted">${en(lang, 'A suggested rule, open for comment')}</span></a>
</div></div>`;

  const here = LANG_NAMES.find(([code]) => code === lang) ?? LANG_NAMES[0];
  const langLink = ([code, name, english]) =>
    `<a href="${up}${code}/index.html" lang="${code}" hreflang="${code}"${code === lang ? ' aria-current="true"' : ''}><b>${name}</b><span lang="en">${english}</span>${code === lang ? CHECK : ''}</a>`;
  const languagesMenu = `<div class="nav__menu eg-lang__menu"><div class="eg-lang__list">${LANG_NAMES.map(langLink).join('')}</div><a class="eg-lang__help" href="${l.page('translations')}"${enAttr(lang)}>Help translate EGDS →</a></div>`;

  const item = (href, label, { menu = '', on = false, cls = '' } = {}) =>
    `<div class="nav__item"><a class="nav__link${cls}" href="${href}"${curr(on)}>${label}${menu ? `<!-- --> ${CHEV}` : ''}</a>${menu}</div>`;

  return `<header class="nav eg-nav"><div class="wrap nav__bar"><a class="skip-link" href="#top">${w(lang, 'skip')}</a><span class="eg-brand"><a class="nav__logo" href="${home ? '#top' : l.home}"><span class="mark" data-mark="stack" aria-hidden="true"></span>EGDS</a><a class="eg-ver" href="${l.page('changelog')}" title="Version ${VERSION}: changelog">v${VERSION}</a></span><nav class="nav__links" aria-label="Main">${[
    item(l.cx(), w(lang, 'components'), { menu: componentsMenu, on: current === 'components' }),
    item(l.anchor('standard'), w(lang, 'standard')),
    item(l.page('contribute'), w(lang, 'contribute'), { menu: contributeMenu, on: current === 'contribute' }),
    item(l.page('changelog'), w(lang, 'changelog'), { on: current === 'changelog' }),
    `<div class="nav__item eg-lang"><button class="nav__link eg-lang__btn" type="button" aria-label="${plain(lang, 'languages')}: ${here[1]}">${GLOBE}<span class="eg-lang__name">${here[1]}</span><span class="eg-lang__code" aria-hidden="true">${lang.toUpperCase()}</span> ${CHEV}</button>${languagesMenu}</div>`,
  ].join('')}</nav><div class="nav__actions"><a class="nav__link eg-star" href="${REPO}"${enAttr(lang)}><span class="eg-star__l">${GH}Star<span class="sr-only"> EGDS on GitHub</span></span><span class="eg-star__n" data-stars hidden></span></a><a class="btn btn--primary" href="${ZIP}" download="">${w(lang, 'cta')}</a></div><button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">${BARS}</button></div></header>`;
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

