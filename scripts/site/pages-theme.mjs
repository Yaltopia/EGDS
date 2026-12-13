// SPDX-License-Identifier: MIT
/**
 * The theme generator and the design guide. Institutions differ in colour: the generator turns one
 * brand colour into EGDS tokens that keep WCAG 2.2 AA contrast, shows the components in that theme,
 * and prints the CSS to copy. The design guide gives the recommendations behind the components.
 * Both pages are in English for now; other languages show a note (as the documentation pages do).
 */

const note = (lang) =>
  lang === 'en' || lang === 'aa' ? '' : `<p class="doc-note">This page is in English. <a href="../translations/index.html">Help translate EGDS</a>.</p>`;

/** Example themes: generic institutions, never a real institution's brand. */
export const PRESETS = [
  ['EGDS green', '#056B26'],
  ['Health bureau teal', '#0B6E6E'],
  ['City office blue', '#1D4ED8'],
  ['Revenue office maroon', '#8A1538'],
  ['Education bureau indigo', '#3730A3'],
  ['Agriculture office olive', '#4D6B16'],
  ['Transport authority orange', '#C2410C'],
  ['Courts charcoal', '#334155'],
];

/**
 * Colours that federal ministries use on their own websites, measured from each site's header and
 * buttons on 13 December 2026. Only the colour: no logo, emblem or name styling, and no endorsement.
 * [name as the site gives it, main colour, accent colour, website]. Sites that did not load from
 * our checks (an expired certificate, no DNS answer) are left out rather than guessed.
 */
export const MINISTRY_PRESETS = [
  ['Ministry of Education', '#1F48A2', '#F8BE15', 'moe.gov.et'],
  ['Ministry of Finance', '#003366', '#D2AC47', 'mofed.gov.et'],
  ['Ministry of Water and Energy', '#1371A0', null, 'mowe.gov.et'],
  ['Ministry of Labor and Skills', '#0859A8', '#16B7CC', 'mols.gov.et'],
  ['Ministry of National Strategy', '#0D4A37', '#E2B03A', 'mopd.gov.et'],
  ['Ministry of Culture and Tourism', '#034B64', '#BA936F', 'mot.gov.et'],
];

const presetButton = (name, hex, pressed, accent) =>
  `<button type="button" class="th-preset" data-hex="${hex}" aria-pressed="${pressed}"><span class="th-preset__sw${accent ? ' th-preset__sw--pair' : ''}" style="background-color:${hex}${accent ? `;--accent:${accent}` : ''}" aria-hidden="true"></span>${name}</button>`;

export function themePage(lang, { head, tail }) {
  const presets = PRESETS.map(([name, hex], i) => presetButton(name, hex, i === 0)).join('');
  const ministries = MINISTRY_PRESETS.map(([name, hex, accent]) => presetButton(name, hex, false, accent)).join('');
  return `${head}<main id="top" class="th-page"><div class="wrap">
<header class="th-head" lang="en"><p class="ct-eyebrow">Tools</p><h1>Theme generator</h1>
<p class="th-lede">Every institution has its own colour. Pick yours: the generator turns it into EGDS tokens that still pass WCAG 2.2 AA, shows the components in your theme, and gives you the CSS to copy.</p></header>
${note(lang)}
<div class="th-grid" lang="en">
<form class="th-controls" data-th-form>
  <fieldset class="th-set"><legend>Start from an example</legend><div class="th-presets">${presets}</div></fieldset>
  <fieldset class="th-set"><legend>Colours from ministry websites</legend><div class="th-presets">${ministries}</div>
  <p class="th-hint">The main colour each ministry uses on its own website (the dot shows its accent too), measured on 13 December 2026. Only the colour: a ministry adopting EGDS sets its own theme and adds its own marks. Not an endorsement.</p></fieldset>
  <div class="th-field"><label for="th-name">Institution name</label><input id="th-name" class="th-input" value="Example Institution" autocomplete="organization"></div>
  <div class="th-field"><label for="th-hex">Brand colour</label>
    <div class="th-colour"><input id="th-pick" type="color" value="#056B26" aria-label="Brand colour picker"><input id="th-hex" class="th-input th-input--mono" value="#056B26" spellcheck="false" autocomplete="off" pattern="#?[0-9a-fA-F]{6}" aria-describedby="th-hex-hint"></div>
    <p class="th-hint" id="th-hex-hint">Six-digit hex, like #056B26. Too light for white text? The generator darkens it until it passes.</p></div>
  <fieldset class="th-set"><legend>Corners</legend><div class="th-seg">
    <label><input type="radio" name="radius" value="sharp"> Sharp</label><label><input type="radio" name="radius" value="soft" checked> Soft</label><label><input type="radio" name="radius" value="round"> Round</label></div></fieldset>
  <fieldset class="th-set"><legend>Links</legend><div class="th-seg">
    <label><input type="radio" name="link" value="blue" checked> Standard blue</label><label><input type="radio" name="link" value="brand"> Brand colour</label></div></fieldset>
  <div class="th-report" aria-live="polite" data-th-report></div>
</form>
<section class="th-preview" aria-labelledby="th-prev-h" data-th-preview>
  <div class="th-preview__bar"><h2 id="th-prev-h" class="th-preview__h">Preview: an institution home page</h2>
    <div class="th-preview__tools">
      <div class="th-seg" role="group" aria-label="Preview width"><button type="button" class="th-segbtn" aria-pressed="true" data-th-width="full">Desktop</button><button type="button" class="th-segbtn" aria-pressed="false" data-th-width="phone">Phone</button></div>
    </div></div>
  <div class="th-compare" data-th-compare hidden>
    <label for="th-cmp">Compare with the EGDS default</label>
    <input id="th-cmp" type="range" min="0" max="100" value="0" step="1" aria-describedby="th-cmp-hint" data-th-cmp>
    <p class="th-hint" id="th-cmp-hint">Drag right to show more of the default theme over yours. The label above each side names it.</p>
  </div>
  <div class="th-frame" data-th-frame>
  <div class="th-wipe" data-th-wipe>
  <span class="th-wipe__tag th-wipe__tag--mine" aria-hidden="true">Your theme</span><span class="th-wipe__tag th-wipe__tag--base" aria-hidden="true">EGDS default</span>
  <div class="th-stage" data-th-stage>
    <div class="th-browser" aria-hidden="true"><span class="th-browser__dots"><i></i><i></i><i></i></span><span class="th-browser__url"><span data-th-host>example-institution</span>.gov.et</span></div>
    <section class="egds-banner" aria-label="Public service website on a .gov.et address (preview)"><div class="egds-banner__tibeb" aria-hidden="true"></div><details class="egds-banner__details"><summary>This is a public-service website on a .gov.et address. <span class="egds-banner__how">How to check</span></summary><div class="egds-banner__body"><p><b>.gov.et</b>: look for it at the end of the address before you type personal details.</p></div></details></section>
    <header class="egds-header"><div class="egds-header__bar"><a class="egds-header__logo" href="#th-prev-h"><span class="egds-header__mark" aria-hidden="true"></span><span data-th-inst>Example Institution</span></a><nav class="egds-header__lang" aria-label="Language (preview)"><a href="#th-prev-h" lang="am" hreflang="am">አማርኛ</a><a href="#th-prev-h" lang="om" hreflang="om">Afaan Oromoo</a><a href="#th-prev-h" aria-current="true">English</a></nav></div></header>
    <nav class="egds-service-nav" aria-label="Service (preview)"><ul><li><a href="#th-prev-h" aria-current="page">Home</a></li><li><a href="#th-prev-h">Services</a></li><li><a href="#th-prev-h">Track an application</a></li><li><a href="#th-prev-h">News</a></li><li><a href="#th-prev-h">Contact</a></li></ul></nav>

    <div class="th-hero"><div class="th-hero__in">
      <p class="th-hero__kicker"><span data-th-inst>Example Institution</span> · Online services</p>
      <h3 class="th-hero__h">Get a licence, permit or certificate without queuing</h3>
      <p class="th-hero__lede">Apply in Amharic, Afaan Oromoo or English, pay by telebirr or CBE Birr, and follow your application by SMS.</p>
      <div class="th-hero__search" role="search" aria-label="Search services (preview)"><label class="egds-visually-hidden" for="th-p-q">Search services</label><input class="egds-input" id="th-p-q" type="search" placeholder="Search, for example “trade licence”"><button class="egds-button egds-button--primary" type="button">Search</button></div>
      <p class="th-hero__pop">Popular: <a href="#th-prev-h">Renew a trade licence</a> · <a href="#th-prev-h">Birth certificate</a> · <a href="#th-prev-h">Pay a fee</a></p>
    </div></div>

    <div class="th-stage__body">
      <div class="egds-notification" role="region" aria-labelledby="th-n"><h3 class="egds-notification__title" id="th-n">Important</h3><div class="egds-notification__body"><p class="egds-notification__heading">Offices are closed on Friday 15 Tir for Timket. Online services stay open. <a href="#th-prev-h">See opening hours</a></p></div></div>

      <h3 class="th-stage__h">Popular services</h3>
      <ul class="th-cards" role="list">
        <li class="th-card"><a class="th-card__t" href="#th-prev-h">Apply for a business licence</a><p>New trade, renewal or change of address.</p><p class="th-card__meta"><strong class="egds-tag egds-tag--success">Online</strong> 2 working days</p></li>
        <li class="th-card"><a class="th-card__t" href="#th-prev-h">Register a birth</a><p>Within 90 days of the birth, with a Fayda number.</p><p class="th-card__meta"><strong class="egds-tag egds-tag--success">Online</strong> Same day</p></li>
        <li class="th-card"><a class="th-card__t" href="#th-prev-h">Pay a fee or fine</a><p>telebirr, CBE Birr or a bank branch.</p><p class="th-card__meta"><strong class="egds-tag egds-tag--info">Pay online</strong> Instant receipt</p></li>
        <li class="th-card"><a class="th-card__t" href="#th-prev-h">Book an appointment</a><p>For services you need to attend in person.</p><p class="th-card__meta"><strong class="egds-tag egds-tag--warning">In person</strong> Choose a date</p></li>
      </ul>

      <div class="th-split">
        <div class="th-panel">
          <h3 class="th-stage__h">Apply for a business licence</h3>
          <nav class="egds-steps" aria-label="Application progress (preview)"><p class="egds-steps__caption">Step 2 of 4</p><ol><li data-step="done">Your details<span class="egds-visually-hidden">, completed</span></li><li aria-current="step">Business</li><li>Payment</li><li>Confirm</li></ol></nav>
          <div class="egds-field"><label class="egds-label" for="th-p-name">Business name</label><p class="egds-hint" id="th-p-hint">As it is on your registration certificate</p><input class="egds-input" id="th-p-name" aria-describedby="th-p-hint" value="Abebe Coffee Export PLC"></div>
          <fieldset class="egds-fieldset"><legend class="egds-legend th-legend">How should we contact you?</legend><div class="egds-radios">
            <div class="egds-radios__item"><input class="egds-radios__input" type="radio" id="th-r1" name="th-r" checked><label class="egds-radios__label" for="th-r1">SMS</label></div>
            <div class="egds-radios__item"><input class="egds-radios__input" type="radio" id="th-r2" name="th-r"><label class="egds-radios__label" for="th-r2">Email</label></div></div></fieldset>
          <div class="egds-checkboxes"><div class="egds-checkboxes__item"><input class="egds-checkboxes__input" type="checkbox" id="th-c1" checked><label class="egds-checkboxes__label" for="th-c1">I agree to the <a href="#th-prev-h">service rules</a></label></div></div>
          <div class="egds-button-group"><button class="egds-button egds-button--primary" type="button">Continue</button><button class="egds-button egds-button--secondary" type="button">Save and finish later</button></div>
        </div>
        <div class="th-panel">
          <h3 class="th-stage__h">Your applications</h3>
          <dl class="egds-summary">
            <div class="egds-summary__row"><dt>Trade licence renewal</dt><dd><strong class="egds-tag egds-tag--success">Approved</strong></dd></div>
            <div class="egds-summary__row"><dt>Building permit</dt><dd><strong class="egds-tag egds-tag--info">In review</strong></dd></div>
            <div class="egds-summary__row"><dt>Tax clearance</dt><dd><strong class="egds-tag egds-tag--warning">Action needed</strong></dd></div>
          </dl>
          <div class="egds-alert egds-alert--success" role="status" aria-labelledby="th-a1"><p class="egds-alert__title" id="th-a1">Payment received</p><div class="egds-alert__body">Receipt EGD-4821-77KQ was sent by SMS.</div></div>
          <p>Questions? <a class="egds-link" href="#th-prev-h">Contact the service desk</a> or call 952.</p>
        </div>
      </div>
    </div>

    <div class="th-band"><ul role="list"><li><b>12,480</b> licences issued this year</li><li><b>2 days</b> average decision time</li><li><b>3</b> languages on every page</li></ul><a class="th-band__cta" href="#th-prev-h">Read our service standard</a></div>

    <div class="th-stage__body">
      <h3 class="th-stage__h">News</h3>
      <ul class="th-news" role="list">
        <li><time>12 Tahsas 2019</time><a href="#th-prev-h">Trade licences can now be renewed online in Afaan Oromoo</a></li>
        <li><time>3 Tahsas 2019</time><a href="#th-prev-h">New opening hours for the Bole branch office</a></li>
        <li><time>27 Hidar 2019</time><a href="#th-prev-h">How we decided the 2019 fee schedule</a></li>
      </ul>
    </div>
    <div class="egds-footer"><ul class="egds-footer__links"><li><a href="#th-prev-h">Accessibility statement</a></li><li><a href="#th-prev-h">Privacy</a></li><li><a href="#th-prev-h">Contact</a></li></ul><p class="egds-footer__meta">© 2019 E.C. <span data-th-inst>Example Institution</span></p></div>
  </div>
  </div>
  </div>
</section>
</div>
<section class="th-out" aria-labelledby="th-out-h" lang="en">
  <h2 id="th-out-h">Your theme</h2>
  <p>Load this after <code>@egds/tokens/tokens.css</code>. It changes only the tokens below; every component follows.</p>
  <div class="th-tabs" role="tablist" aria-label="Format"><button type="button" role="tab" id="th-t-css" aria-selected="true" aria-controls="th-p-css">CSS</button><button type="button" role="tab" id="th-t-json" aria-selected="false" aria-controls="th-p-json" tabindex="-1">Tokens JSON</button></div>
  <div class="th-code" role="tabpanel" id="th-p-css" aria-labelledby="th-t-css"><pre tabindex="0"><code data-th-css></code></pre></div>
  <div class="th-code" role="tabpanel" id="th-p-json" aria-labelledby="th-t-json" hidden><pre tabindex="0"><code data-th-json></code></pre></div>
  <p><button type="button" class="btn btn--primary" data-th-copy>Copy</button> <span class="th-copied" role="status" data-th-copied></span></p>
</section>
</div></main>${tail.replace('</body>', '<script type="module" src="../../themes.js"></script></body>')}`;
}

const GUIDE = [
  ['Start with the need', [
    'Design each page around one thing people came to do. Say it in the h1: “Apply for a business licence”, not “Business licence services portal”.',
    'One question per page in forms. People on a phone and a slow network finish more often, and errors are easier to fix.',
    'Test with real people, in their language, on a low-cost Android phone, before you build the rest.',
  ]],
  ['Write for everyone', [
    'Use the words people use. Write at the level of a 12-year-old reader, in every language you publish.',
    'Translate every page into at least two working languages, and let people switch on every page with the language names in their own script.',
    'Write dates in the Ethiopian calendar first, the Gregorian date after it when foreigners or embassies use the service.',
  ]],
  ['Colour', [
    'Use your brand colour for the main action and the current place only. Everything else stays neutral, so the action stands out. A useful split: 60% white or light grey surface, 30% text and lines, 10% brand colour.',
    'Every text colour must reach 4.5:1 against its background, and every control border and focus ring 3:1. The theme generator checks it for you.',
    'Never use colour alone to carry meaning. A status has a word, an error has a message, the current page has a bar.',
    'Keep red for errors and destructive actions, and green for success. If your brand colour is red, use a darker shade for buttons and keep the danger red for errors.',
  ]],
  ['Type', [
    'Body text at 19px (1.1875rem) on a desktop and 16px at least on a phone. Ethiopic needs more line height than Latin: 1.8 for Amharic and Tigrinya paragraphs.',
    'One typeface family for Ethiopic and Latin, so a mixed sentence reads as one. Load only the weights you use; self-host the files.',
    'Headings in sentence case. One h1 per page. Never skip a level.',
  ]],
  ['Layout and spacing', [
    'Work on a 4px grid; use the space tokens, not new values. Leave more space between groups than inside them.',
    'Keep lines of text to 70 characters. Put the main content in one column on a phone; add a side navigation only for long guidance.',
    'Every target at least 44 by 44px, with space between targets.',
  ]],
  ['Speed and reliability', [
    'Keep a page under 200 KB on first load, and make it work without JavaScript wherever you can. Many readers pay for every megabyte.',
    'Use photographs only when they show something real: the office, the document, the person who helps. Compress them and give every one alternative text.',
    'Do not load maps, videos or analytics before people ask for them.',
  ]],
  ['Trust', [
    'Publish on a .gov.et address over HTTPS, and say how to check it with the public-service banner.',
    'Link the accessibility statement, privacy notice and contact page from every page footer.',
    'Never use the national emblem or flag unless your institution is allowed to by law.',
  ]],
];

const LEARN = [
  ['GOV.UK Design System', 'https://design-system.service.gov.uk/', 'Patterns tested with millions of people; the source of many EGDS rules.'],
  ['U.S. Web Design System', 'https://designsystem.digital.gov/', 'Components and a clear method for design tokens and accessibility.'],
  ['Singapore Government Design System', 'https://www.designsystem.tech.gov.sg/', 'A modern look for public services, with a strong component library.'],
  ['Radix Primitives', 'https://www.radix-ui.com/primitives', 'Accessible behaviour for menus, dialogs and tabs; the model for EGDS interactions.'],
  ['shadcn/ui', 'https://ui.shadcn.com/', 'Plain, modern component styling that EGDS follows for corners, borders and focus.'],
  ['Web Content Accessibility Guidelines 2.2', 'https://www.w3.org/TR/WCAG22/', 'The standard EGDS meets at level AA.'],
];

export function guidePage(lang, { head, tail }) {
  const toc = GUIDE.map(([h], i) => `<li><a href="#g-${i}">${h}</a></li>`).join('');
  const body = GUIDE.map(([h, items], i) => `<h2 id="g-${i}">${h}</h2><ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`).join('\n');
  const learn = LEARN.map(([n, u, d]) => `<li><a href="${u}">${n}</a>: ${d}</li>`).join('');
  return `${head}<main id="top" class="doc-page"><div class="wrap doc-grid"><article class="prose doc-md" lang="en"><h1>Design guide</h1>
${note(lang)}<p>How to design a public website or service with EGDS: the recommendations behind the components. Read it before your first page, and come back when a choice is not covered by a component.</p>
<p>Your colours: make a theme with the <a href="../themes/index.html">theme generator</a>.</p>
${body}
<h2 id="g-learn">Learn from other design systems</h2><p>EGDS stands on the work of public-service and open-source teams. These are worth reading:</p><ul>${learn}</ul>
</article><aside class="doc-toc"><nav aria-labelledby="toc-h"><p class="t-label" id="toc-h">On this page</p><ol lang="en">${toc}<li><a href="#g-learn">Learn from other design systems</a></li></ol><a class="doc-toc__top" href="#top">Back to top ↑</a></nav></aside></div></main>${tail}`;
}
