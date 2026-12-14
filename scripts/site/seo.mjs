// SPDX-License-Identifier: MIT
/**
 * Search and sharing: build-components.mjs runs every generated page through withSeo() and writes
 * robots.txt and sitemap.xml. Each page gets one canonical address (the clean /lang/page/ form),
 * hreflang links to the same page in every language that has it, social cards with this page's own
 * title, and structured data on the home pages. Pages that are still English everywhere (they carry
 * a .doc-note) point their canonical at the English page, so search engines see one page, not six.
 * Forks that publish elsewhere change SITE below (see docs/hosting.md).
 */
export const SITE = 'https://egds.yaltopia.com';
const REPO = 'https://github.com/Yaltopia/EGDS';
const OG_IMAGE = `${SITE}/brand/og-card.png`;
const LOCALE = { en: 'en_US', am: 'am_ET', om: 'om_ET', ti: 'ti_ET', so: 'so_ET', aa: 'aa_ET' };
const LANG_ORDER = ['en', 'am', 'om', 'ti', 'so', 'aa'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const text = (html) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, '’')
    .replace(/\s+/g, ' ')
    .trim();
const cut = (s, n) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);

/** site/am/privacy/index.html → { lang: 'am', page: 'privacy/' }; site/index.html → the root. */
export function where(rel) {
  const m = rel.match(/^site\/(?:([a-z]{2})\/)?(.*?)index\.html$/);
  if (!m) return null;
  return { lang: m[1] ?? null, page: m[2] };
}
const url = (lang, page) => `${SITE}/${lang ? `${lang}/` : ''}${page}`;
const englishOnly = (html) => html.includes('class="doc-note"');

/** Which languages have their own version of each page: { 'privacy/': ['en', 'am', …] }. */
export function languageMap(outputs) {
  const map = new Map();
  for (const [rel, html] of outputs) {
    const w = where(rel);
    if (!w?.lang) continue;
    if (w.lang !== 'en' && englishOnly(html)) continue;
    if (!map.has(w.page)) map.set(w.page, []);
    map.get(w.page).push(w.lang);
  }
  for (const langs of map.values()) langs.sort((a, b) => LANG_ORDER.indexOf(a) - LANG_ORDER.indexOf(b));
  return map;
}

/** The page's title and description: a home page takes its own h1 and lead, in its own language. */
function words(html, isHome) {
  let title = text((html.match(/<title>([\s\S]*?)<\/title>/) ?? [])[1] ?? 'EGDS');
  let desc = (html.match(/<meta name="description" content="([^"]*)"/) ?? [])[1] ?? '';
  desc = text(desc);
  if (isHome) {
    const h1 = text((html.match(/<h1 id="hero-h"[^>]*>([\s\S]*?)<\/h1>/) ?? [])[1] ?? '');
    const lead = text((html.match(/<p class="hero__lead">([\s\S]*?)<\/p>/) ?? [])[1] ?? '');
    if (h1) title = `${h1} | EGDS`;
    if (lead) desc = lead;
  }
  return { title, desc: cut(desc, 300) };
}

function structured(lang, title, desc, canonical) {
  const data = [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'EGDS', alternateName: 'Ethiopian Government Design System', url: `${SITE}/`, inLanguage: LANG_ORDER },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: title,
      description: desc,
      url: canonical,
      inLanguage: lang,
      codeRepository: REPO,
      license: 'https://opensource.org/licenses/MIT',
      programmingLanguage: ['HTML', 'CSS', 'TypeScript', 'React'],
      keywords: 'Ethiopia, design system, government, accessibility, Amharic, Afaan Oromoo, Tigrinya, Somali, Afar, Ethiopic, Ethiopian calendar, WCAG',
      author: { '@type': 'Organization', name: 'EGDS contributors', url: REPO },
    },
  ];
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

/** Writes the head tags for one page. Idempotent: it replaces what it wrote before. */
export function withSeo(rel, html, langs) {
  const w = where(rel);
  if (!w) return html;
  html = html.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, '');
  const lang = w.lang ?? 'en';
  const isHome = w.page === '';
  const own = w.lang && (w.lang === 'en' || !englishOnly(html));
  const canonical = own ? url(w.lang, w.page) : url('en', w.page);
  const { title, desc } = words(html, isHome);

  // this page's own words in <title>, the description and the social cards
  html = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\/?>/, `<meta name="description" content="${esc(desc)}"/>`)
    .replace(/<meta (property|name)="(og|twitter):(title|description|url|image|locale|site_name|image:alt)" content="[^"]*"\/?>/g, '');

  const alts = own ? (langs.get(w.page) ?? []) : [];
  const tags = [
    `<link rel="canonical" href="${canonical}"/>`,
    ...alts.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l, w.page)}"/>`),
    alts.length ? `<link rel="alternate" hreflang="x-default" href="${url('en', w.page)}"/>` : '',
    `<link rel="sitemap" type="application/xml" href="${SITE}/sitemap.xml"/>`,
    `<meta property="og:site_name" content="EGDS"/>`,
    `<meta property="og:title" content="${esc(title)}"/>`,
    `<meta property="og:description" content="${esc(desc)}"/>`,
    `<meta property="og:url" content="${canonical}"/>`,
    `<meta property="og:locale" content="${LOCALE[lang] ?? 'en_US'}"/>`,
    `<meta property="og:image" content="${OG_IMAGE}"/>`,
    `<meta property="og:image:alt" content="EGDS, the open-source design system for Ethiopian public websites"/>`,
    `<meta name="twitter:title" content="${esc(title)}"/>`,
    `<meta name="twitter:description" content="${esc(desc)}"/>`,
    `<meta name="twitter:image" content="${OG_IMAGE}"/>`,
    isHome && w.lang ? structured(lang, title, desc, canonical) : '',
  ].filter(Boolean);
  return html.replace('</head>', `<!--seo-->${tags.join('')}<!--/seo--></head>`);
}

export function sitemap(langs) {
  const pages = [...langs.keys()].sort((a, b) => (a === '' ? -1 : b === '' ? 1 : a.localeCompare(b)));
  const entries = pages.flatMap((page) =>
    langs.get(page).map((l) => {
      const alts = langs.get(page).map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${url(x, page)}"/>`).join('');
      return `<url><loc>${url(l, page)}</loc>${alts}<xhtml:link rel="alternate" hreflang="x-default" href="${url('en', page)}"/><priority>${page === '' ? '1.0' : page === 'components/' ? '0.9' : '0.6'}</priority></url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
}

export const robots = () => `# EGDS: everything here is public.\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;
