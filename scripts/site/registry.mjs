// SPDX-License-Identifier: MIT
/**
 * The component registry: the single source for the component explorer (site/<lang>/components/).
 * Add or change a component here, then run `pnpm site:build`. CI fails if the pages are stale.
 *
 * status:
 *   stable   shipped in @egds/react, tested (axe-core, keyboard) and versioned
 *   draft    HTML/CSS reference only, open for an RFC before it ships in a package
 *
 * Every component carries a usage policy. A component without one cannot be merged
 * (enforced by build-components.mjs).
 */

/** Preview languages: see language-switcher.mjs. Non-English samples await language review (see REVIEW). */
import { LANGS, languageSwitcher } from './language-switcher.mjs';
export { LANGS };

/**
 * Preview languages of the component explorer: the site languages, plus Arabic, written right to
 * left. Arabic is a preview language only (no Arabic site pages yet); strings without an Arabic
 * version show in English.
 */
export const PREVIEW_LANGS = [...LANGS.slice(0, -1), { code: 'ar', name: 'العربية', dir: 'rtl' }, LANGS.at(-1)];
export const dirOf = (code) => PREVIEW_LANGS.find((l) => l.code === code)?.dir ?? 'ltr';

/** Languages whose sample strings still need sign-off by a native-speaker language reviewer. */
export const REVIEW = ['om', 'ti', 'so', 'ar'];

const S = {
  ar: {
    continue: 'متابعة', back: 'رجوع', delete: 'حذف الطلب',
    skip: 'تخطَّ إلى المحتوى الرئيسي',
    received: 'استلمنا طلبك', receivedBody: 'يظهر رقمك المرجعي في الصفحة التالية.',
    warning: 'تنتهي صلاحية تصريحك خلال 3 أيام',
    error: 'هناك مشكلة', errDate: 'أدخل تاريخ ميلادك', errPhone: 'أدخل رقم هاتف، مثل 0911 234 567',
    dob: 'تاريخ الميلاد', dobHint: 'مثلًا: 3 تاهساس 2019', day: 'اليوم', month: 'الشهر', year: 'السنة',
    phone: 'رقم الهاتف', phoneHint: 'نستخدمه فقط لإرسال تحديثات عن هذا الطلب.',
    name: 'الاسم الكامل', nameHint: 'كما يظهر في بطاقة هويتك',
    id: 'رقم فايدا', idHint: '12 رقمًا، مطبوعة تحت صورتك',
    upload: 'تحميل مستند', uploadHint: 'PDF أو JPG، حتى 5 ميغابايت', choose: 'اختيار ملف', noFile: 'لم يتم اختيار ملف',
    search: 'ابحث في هذا الموقع', searchBtn: 'بحث',
    how: 'كيف تريد استلام شهادتك؟', post: 'بالبريد', office: 'استلامها من مكتب الكبلي', email: 'بالبريد الإلكتروني',
    home: 'الرئيسية', services: 'الخدمات', licences: 'الرخص التجارية',
    language: 'اللغة',
    banner: 'هذا موقع خدمة عامة على عنوان ‎.gov.et.', bannerHow: 'كيف تتحقق',
  },
  en: {
    continue: 'Continue', back: 'Back', delete: 'Delete application',
    skip: 'Skip to main content',
    received: 'We received your application', receivedBody: 'Your reference number is shown on the next page.',
    warning: 'Your permit expires in 3 days',
    error: 'There is a problem', errDate: 'Enter your date of birth', errPhone: 'Enter a phone number, like 0911 234 567',
    dob: 'Date of birth', dobHint: 'For example, 3 Tahsas 2019', day: 'Day', month: 'Month', year: 'Year',
    phone: 'Phone number', phoneHint: 'We only use it to send you updates about this application.',
    name: 'Full name', nameHint: 'As it appears on your ID',
    id: 'Fayda number', idHint: '12 digits, printed under your photo',
    upload: 'Upload a document', uploadHint: 'PDF or JPG, up to 5 MB', choose: 'Choose file', noFile: 'No file chosen',
    search: 'Search this site', searchBtn: 'Search',
    how: 'How do you want to receive your certificate?', post: 'By post', office: 'Collect it from a kebele office', email: 'By email',
    home: 'Home', services: 'Services', licences: 'Business licences',
    language: 'Language',
    banner: 'This is a public-service website on a .gov.et address.', bannerHow: 'How to check',
  },
  am: {
    continue: 'ቀጥል', back: 'ተመለስ', delete: 'ማመልከቻውን ሰርዝ',
    skip: 'ወደ ዋናው ይዘት ይዝለሉ',
    received: 'ማመልከቻዎ ደርሶናል', receivedBody: 'የማጣቀሻ ቁጥርዎ በሚቀጥለው ገጽ ላይ ይታያል።',
    warning: 'ፈቃድዎ በ3 ቀናት ውስጥ ያበቃል',
    error: 'ችግር አለ', errDate: 'የትውልድ ቀንዎን ያስገቡ', errPhone: 'የስልክ ቁጥር ያስገቡ፣ ለምሳሌ 0911 234 567',
    dob: 'የትውልድ ቀን', dobHint: 'ለምሳሌ፣ ታኅሣሥ 3 2019', day: 'ቀን', month: 'ወር', year: 'ዓ.ም.',
    phone: 'ስልክ ቁጥር', phoneHint: 'ስለዚህ ማመልከቻ መረጃ ለመላክ ብቻ እንጠቀምበታለን።',
    name: 'ሙሉ ስም', nameHint: 'በመታወቂያዎ ላይ እንዳለው',
    id: 'የፋይዳ ቁጥር', idHint: '12 አሃዝ፣ ከፎቶዎ ስር የታተመ',
    upload: 'ሰነድ ይጫኑ', uploadHint: 'PDF ወይም JPG፣ እስከ 5 MB', choose: 'ፋይል ይምረጡ', noFile: 'ፋይል አልተመረጠም',
    search: 'በዚህ ድረ-ገጽ ይፈልጉ', searchBtn: 'ፈልግ',
    how: 'የምስክር ወረቀትዎን እንዴት መቀበል ይፈልጋሉ?', post: 'በፖስታ', office: 'ከቀበሌ ጽሕፈት ቤት', email: 'በኢሜይል',
    home: 'መነሻ', services: 'አገልግሎቶች', licences: 'የንግድ ፈቃዶች',
    language: 'ቋንቋ',
    banner: 'ይህ በ.gov.et አድራሻ ላይ ያለ የሕዝብ አገልግሎት ድረ-ገጽ ነው።', bannerHow: 'እንዴት እንደሚያረጋግጡ',
  },
  om: {
    continue: 'Itti fufi', back: "Deebi'i", delete: 'Iyyannoo haqi',
    skip: 'Gara qabiyyee ijootti darbi',
    received: "Iyyannoon keessan nu ga'eera", receivedBody: 'Lakkoofsi ragaa keessanii fuula itti aanu irratti mul’ata.',
    warning: "Hayyamni keessan guyyaa 3 keessatti xumurama",
    error: 'Rakkoon jira', errDate: 'Guyyaa dhalootaa galchi', errPhone: 'Lakkoofsa bilbilaa galchi, fkn 0911 234 567',
    dob: 'Guyyaa dhalootaa', dobHint: 'Fakkeenyaaf, 3 Tahsaas 2019', day: 'Guyyaa', month: "Ji'a", year: 'Waggaa',
    phone: 'Lakkoofsa bilbilaa', phoneHint: 'Odeeffannoo iyyannoo kanaa siif erguuf qofa itti fayyadamna.',
    name: 'Maqaa guutuu', nameHint: 'Akkuma waraqaa eenyummaa irratti barreeffame',
    id: 'Lakkoofsa Faayidaa', idHint: 'Dijiitii 12, suuraa kee jala',
    upload: "Sanada olkaa'i", uploadHint: 'PDF yookaan JPG, hanga 5 MB', choose: 'Faayilii filadhu', noFile: 'Faayiliin hin filatamne',
    search: 'Marsariitii kana keessa barbaadi', searchBtn: 'Barbaadi',
    how: 'Ragaa kee akkamitti fudhachuu barbaadda?', post: 'Poostaan', office: "Waajjira gandaa irraa fudhadhu", email: 'Imeeliin',
    home: 'Fuula jalqabaa', services: 'Tajaajiloota', licences: 'Hayyama daldalaa',
    language: 'Afaan',
    banner: 'Kun marsariitii tajaajila uummataa teessoo .gov.et irra jiruudha.', bannerHow: 'Akkamitti mirkaneessita',
  },
  ti: {
    continue: 'ቀጽል', back: 'ተመለስ', delete: 'መመልከቲ ሰርዝ',
    skip: 'ናብ ቀንዲ ትሕዝቶ ኺድ',
    received: 'መመልከቲኹም በጺሑና', receivedBody: 'ቁጽሪ መወከሲኹም ኣብ ዝቕጽል ገጽ ክረአ እዩ።',
    warning: 'ፍቓድኩም ኣብ 3 መዓልቲ ይውዳእ',
    error: 'ጸገም ኣሎ', errDate: 'ዕለተ ልደትኩም ኣእትዉ', errPhone: 'ቁጽሪ ስልኪ ኣእትዉ፣ ንኣብነት 0911 234 567',
    dob: 'ዕለተ ልደት', dobHint: 'ንኣብነት፣ ታሕሳስ 3 2019', day: 'መዓልቲ', month: 'ወርሒ', year: 'ዓ.ም.',
    phone: 'ቁጽሪ ስልኪ', phoneHint: 'ብዛዕባ እዚ መመልከቲ ሓበሬታ ንምልኣኽ ጥራይ ኢና እንጥቀመሉ።',
    name: 'ምሉእ ስም', nameHint: 'ከምቲ ኣብ መንነት ወረቐትኩም ዘሎ',
    id: 'ቁጽሪ ፋይዳ', idHint: '12 ኣሃዛት፣ ኣብ ትሕቲ ስእልኹም',
    upload: 'ሰነድ ጸዓኑ', uploadHint: 'PDF ወይ JPG፣ ክሳብ 5 MB', choose: 'ፋይል ምረጹ', noFile: 'ፋይል ኣይተመርጸን',
    search: 'ኣብዚ መርበብ ድለዩ', searchBtn: 'ድለ',
    how: 'ምስክር ወረቐትኩም ብኸመይ ክትቅበሉ ትደልዩ?', post: 'ብፖስታ', office: 'ካብ ቤት ጽሕፈት ቀበሌ', email: 'ብኢመይል',
    home: 'መእተዊ', services: 'ኣገልግሎታት', licences: 'ፍቓድ ንግዲ',
    language: 'ቋንቋ',
    banner: 'እዚ ኣብ .gov.et ኣድራሻ ዘሎ ናይ ህዝቢ ኣገልግሎት መርበብ እዩ።', bannerHow: 'ብኸመይ ከም እተረጋግጹ',
  },
  so: {
    continue: 'Sii wad', back: 'Dib u noqo', delete: 'Tirtir codsiga',
    skip: 'U gudub nuxurka ugu muhiimsan',
    received: 'Codsigaaga waa la helay', receivedBody: 'Lambarka tixraacaaga waxaa lagu muujin doonaa bogga xiga.',
    warning: 'Ruqsaddaadu waxay dhacaysaa 3 maalmood gudahood',
    error: 'Dhib baa jira', errDate: 'Geli taariikhda dhalashadaada', errPhone: 'Geli lambar taleefan, tusaale 0911 234 567',
    dob: 'Taariikhda dhalashada', dobHint: 'Tusaale ahaan, 3 Tahsaas 2019', day: 'Maalin', month: 'Bil', year: 'Sanad',
    phone: 'Lambarka taleefanka', phoneHint: 'Waxaan u isticmaalnaa oo keliya inaan kuugu soo dirno warar ku saabsan codsigan.',
    name: 'Magaca oo buuxa', nameHint: 'Sida uu ugu qoran yahay aqoonsigaaga',
    id: 'Lambarka Fayda', idHint: '12 god, oo ku qoran sawirkaaga hoostiisa',
    upload: 'Soo geli dukumenti', uploadHint: 'PDF ama JPG, ilaa 5 MB', choose: 'Dooro fayl', noFile: 'Fayl lama dooran',
    search: 'Ka raadi boggan', searchBtn: 'Raadi',
    how: 'Sideed rabtaa inaad shahaadadaada ku hesho?', post: 'Boosto', office: 'Ka qaado xafiiska kebelaha', email: 'Iimayl',
    home: 'Bogga hore', services: 'Adeegyada', licences: 'Ruqsadaha ganacsiga',
    language: 'Luqadda',
    banner: 'Kani waa bog adeeg dadweyne oo ku yaal cinwaan .gov.et.', bannerHow: 'Sida loo hubiyo',
  },
};
S.aa = S.en; // Afar: translator wanted, English until a native speaker translates

import { MORE, STATES, MORE_COMPONENTS } from './registry-states.mjs';
import { EXTRA, EXTRA_COMPONENTS, searchMarkup } from './registry-extra.mjs';

/** Sample strings: the language's own, then English for any key not yet translated. */
export const strings = (lang) => ({ langCode: lang, ...S.en, ...MORE.en, ...EXTRA.en, ...(S[lang] ?? {}), ...(MORE[lang] ?? {}), ...(EXTRA[lang] ?? {}) });

const field = (id, label, hint, control, error) =>
  `<div class="egds-field${error ? ' egds-field--error' : ''}">
  <label class="egds-label" for="${id}">${label}</label>
  ${hint ? `<p class="egds-hint" id="${id}-hint">${hint}</p>` : ''}
  ${error ? `<p class="egds-error-message" id="${id}-error"><span class="egds-visually-hidden">Error:</span> ${error}</p>` : ''}
  ${control}
</div>`;

const describedBy = (id, hint, error) =>
  [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');

export const groups = ['Foundations', 'Actions', 'Navigation', 'Feedback', 'Forms', 'Content'];

const BASE = [
  // ------------------------------------------------------------------ Foundations
  {
    id: 'colour',
    name: 'Colour',
    group: 'Foundations',
    status: 'stable',
    summary:
      'Semantic colour tokens from @egds/tokens. Every text and UI pairing is tested in CI against WCAG 2.2 AA.',
    source: 'packages/tokens/src/tokens.json',
    preview: () => `<div class="cx-swatches">
${[
  ['action-primary', 'Primary action', 'action-primary-text'],
  ['action-primary-hover', 'Primary hover', 'action-primary-text'],
  ['link', 'Link', 'text-inverse'],
  ['danger', 'Danger', 'danger-text'],
  ['warning-surface', 'Warning surface', 'text'],
  ['info-surface', 'Info surface', 'text'],
  ['success-surface', 'Success surface', 'text'],
  ['focus', 'Focus', 'focus-text'],
  ['text', 'Text', 'text-inverse'],
  ['surface-muted', 'Muted surface', 'text'],
]
  .map(
    ([bg, label, fg]) =>
      `  <div class="cx-swatch" style="background:var(--egds-color-${bg});color:var(--egds-color-${fg})"><b>${label}</b><code>--egds-color-${bg}</code></div>`,
  )
  .join('\n')}
</div>`,
    policy: {
      use: [
        'Use the semantic tokens (`--egds-color-action-primary`, `--egds-color-text`) in every component and page.',
        'Use the palette tokens only to build new semantic tokens, through an RFC.',
      ],
      dont: [
        'Do not write raw hex values in component CSS. Lint and review reject them.',
        'Do not combine the flag colours with the national emblem or a ministry logo to imitate an official site.',
      ],
      rules: [
        'Every new foreground/background pair is added to `contrast.test.ts` and must reach 4.5:1 for text, 3:1 for UI.',
        'Focus is a 2px ring in `--egds-color-focus-ring` (blue), 2px off the control. Flag yellow (`--egds-color-focus`) is for highlights only. It fails contrast as text on white.',
      ],
      a11y: ['Never convey meaning by colour alone: pair it with text, an icon or a border (WCAG 1.4.1).'],
      content: ['Name colours by purpose ("danger"), not by hue ("red"), in code and in guidance.'],
    },
  },
  {
    id: 'typography',
    name: 'Typography',
    group: 'Foundations',
    status: 'stable',
    summary:
      'An Ethiopic-first type stack and scale. Ge’ez script gets its own leading and is never faux-bolded or italicised.',
    source: 'packages/tokens/src/tokens.json',
    preview: (t) => `<div class="cx-type">
  <p class="cx-type__xl" lang="am">ኢትዮጵያ</p>
  <p class="cx-type__lg">${t.received}</p>
  <p class="cx-type__md">${t.receivedBody}</p>
  <p class="cx-type__sm"><code>--egds-font-family-base</code> · <code>--egds-font-line-height-base: 1.6</code></p>
</div>`,
    policy: {
      use: ['Use `--egds-font-family-base` for all interface text. It loads Noto Sans Ethiopic first, then system fonts.'],
      dont: [
        'Do not use italics for Ethiopic text. The script has no italic form.',
        'Do not set body text below 16px. Ethiopic glyphs are dense and become illegible.',
      ],
      rules: [
        'Line height is at least 1.6 for running text in Ethiopic script.',
        'Keep Ethiopic punctuation (`።` `፣` `፤`). Never replace it with Latin punctuation.',
        'Content must stay readable if web fonts fail to load.',
      ],
      a11y: ['Text must reflow at 200% zoom and 320px width without loss of content (WCAG 1.4.4, 1.4.10).'],
      content: ['Set `lang` on every element whose language differs from the page, so screen readers switch voice.'],
    },
  },

  // ------------------------------------------------------------------ Actions
  {
    id: 'button',
    name: 'Button',
    group: 'Actions',
    status: 'stable',
    summary: 'Starts an action: submits a form, continues a journey, deletes something. Never used for navigation.',
    source: 'packages/react/src/components/Button/Button.tsx',
    preview: (t) => `<div class="cx-row">
  <button type="button" class="egds-button egds-button--primary">${t.continue}</button>
  <button type="button" class="egds-button egds-button--secondary">${t.back}</button>
  <button type="button" class="egds-button egds-button--danger">${t.delete}</button>
</div>`,
    react: (t) => `import { Button } from '@egds/react';

<Button>${t.continue}</Button>
<Button variant="secondary">${t.back}</Button>
<Button variant="danger">${t.delete}</Button>

// An icon before or after the label; hideLabel shows the icon only
<Button iconEnd={<ArrowIcon className="egds-button__icon--mirror" />}>${t.continue}</Button>
<Button variant="secondary" iconStart={<SearchIcon />} hideLabel>${t.searchBtn}</Button>`,
    policy: {
      use: ['Use a button to make something happen: submit, save, continue, delete.'],
      dont: [
        'Do not use a button to go to another page. Use a link.',
        'Do not disable a button to signal missing input. Let people submit and show an error summary.',
      ],
      rules: [
        'One primary button per page section, for the main action.',
        'Danger buttons are only for destructive actions, and are followed by a confirmation step.',
        'Buttons default to `type="button"`. Set `type="submit"` explicitly in forms.',
        'An icon is optional: before the label (`iconStart`) for the action’s object (search, download), after it (`iconEnd`) for direction (continue). One icon per button. Icons are 1.25em, in the text colour, and follow the writing direction; add `egds-button__icon--mirror` to an arrow so it points the right way in Arabic.',
        'Icon only (`hideLabel`) is for well-known actions in tight spaces: search, close, menu. The label stays in the button for screen readers and voice control.',
      ],
      a11y: [
        'Minimum target size 44×44px (WCAG 2.5.5). Do not shrink it with custom CSS.',
        'Icons are decorative (`aria-hidden="true"`); the label names the button, also when it is visually hidden.',
        'The focus ring must stay visible. Never remove the outline.',
        'Icon-only buttons need an accessible name (`aria-label`).',
      ],
      content: ['Start with a verb and say what happens: "Submit application", not "OK" or "Click here".'],
    },
  },

  // ------------------------------------------------------------------ Navigation
  {
    id: 'skip-link',
    name: 'Skip link',
    group: 'Navigation',
    status: 'stable',
    summary: 'The first focusable element on every page. Lets keyboard users jump past the header to the content.',
    source: 'packages/react/src/components/SkipLink/SkipLink.tsx',
    preview: (t) => `<div class="cx-skip-demo">
  <a href="#cx-main-demo" class="egds-skip-link cx-skip-visible">${t.skip}</a>
  <p class="cx-note">Press Tab on any EGDS page to reveal it.</p>
  <p id="cx-main-demo" class="cx-note" tabindex="-1">Main content starts here.</p>
</div>`,
    react: (t) => `import { SkipLink } from '@egds/react';

<SkipLink>${t.skip}</SkipLink>
<main id="main-content">…</main>`,
    policy: {
      use: ['Use on every page, as the first element inside `<body>`.'],
      dont: ['Do not hide it permanently with `display:none`. It must appear on focus.'],
      rules: [
        'It links to the `<main>` element, which has `id="main-content"`.',
        'Translate the text into the page language.',
      ],
      a11y: ['Required by WCAG 2.4.1 Bypass Blocks. It must be visible on focus and not covered by a fixed header.'],
      content: ['Keep the wording "Skip to main content", translated.'],
    },
  },
  {
    id: 'breadcrumbs',
    name: 'Breadcrumbs',
    group: 'Navigation',
    status: 'draft',
    summary: 'Shows where a page sits in the site, on sites with more than two levels.',
    preview: (t) => `<nav class="egds-breadcrumbs" aria-label="Breadcrumb">
  <ol>
    <li><a href="#">${t.home}</a></li>
    <li><a href="#">${t.services}</a></li>
    <li><span aria-current="page">${t.licences}</span></li>
  </ol>
</nav>`,
    policy: {
      use: ['Use on sites with three or more levels of hierarchy.'],
      dont: ['Do not use in a transaction (a form journey). Use a back link there.', 'Do not use as the only navigation.'],
      rules: ['The current page is the last item, not a link, and carries `aria-current="page"`.', 'Items wrap on narrow screens. They never truncate.'],
      a11y: ['Wrap in `<nav aria-label="Breadcrumb">` with an ordered list.'],
      content: ['Use the page titles exactly as they appear in each page’s `<h1>`.'],
    },
  },
  {
    id: 'language-switcher',
    name: 'Language switcher',
    group: 'Navigation',
    status: 'draft',
    summary: 'Lets people read the same page in another working language. Each language is named in its own script.',
    preview: (t) => languageSwitcher(t),
    policy: {
      use: ['Use in the header of every page of a multilingual service, at the inline end of the header.'],
      dont: [
        'Do not use flags. A flag stands for a country, and all these languages belong to one.',
        'Do not use a globe on its own. The Ethiopic and Latin letters say "language" to readers of both scripts.',
        'Do not build it as an ARIA menu (`role="menu"`). It is a disclosure of links, so Tab and Enter work as people expect.',
        'Do not auto-redirect by browser language without a visible way back.',
      ],
      rules: [
        'The closed trigger shows the current language by name, and the word "Language" in the page language and in English.',
        'Name each language in its own script: አማርኛ, Afaan Oromoo, ትግርኛ, Af-Soomaali, Qafaraf, English. Show its code beside it.',
        'Mark the current language with a tick and `aria-current="true"`. Keep it in the list, in the same place.',
        'Link to the same page in the other language, not to its home page.',
        'Only list a language when the page really exists in it.',
      ],
      a11y: [
        'Built on `<details>` and `<summary>`: it opens with Enter or Space and works without JavaScript.',
        'With JavaScript, Escape closes it and returns focus to the trigger, and a click outside closes it.',
        'Set `lang` and `hreflang` on each link so screen readers pronounce the names correctly.',
      ],
      content: ['Translate the "Language" label. Do not translate the language names.'],
    },
  },

  // ------------------------------------------------------------------ Feedback
  {
    id: 'alert',
    name: 'Alert',
    group: 'Feedback',
    status: 'stable',
    summary: 'A message box for information, success, warnings and errors. Tone is shown by text and border, not colour alone.',
    source: 'packages/react/src/components/Alert/Alert.tsx',
    preview: (t) => `<div class="cx-stack">
  <div class="egds-alert egds-alert--success" role="status" aria-labelledby="cx-a1"><p id="cx-a1" class="egds-alert__title">${t.received}</p><div class="egds-alert__body">${t.receivedBody}</div></div>
  <div class="egds-alert egds-alert--warning" aria-labelledby="cx-a2"><p id="cx-a2" class="egds-alert__title">${t.warning}</p></div>
</div>`,
    react: (t) => `import { Alert } from '@egds/react';

<Alert tone="success" title="${t.received}" live>
  ${t.receivedBody}
</Alert>
<Alert tone="warning" title="${t.warning}" />`,
    policy: {
      use: ['Use to confirm an action, warn about a deadline or explain why something cannot be done.'],
      dont: [
        'Do not use for form validation errors. Use the error summary and inline messages.',
        'Do not stack more than one alert at the top of a page.',
      ],
      rules: [
        'Set `live` only when the alert appears after the page has loaded.',
        'Errors use `role="alert"`, everything else `role="status"`. The component chooses.',
      ],
      a11y: ['The title is always text. An icon alone never carries the tone (WCAG 1.4.1).'],
      content: ['Say what happened and what to do next, in one or two sentences.'],
    },
  },
  {
    id: 'error-summary',
    name: 'Error summary',
    group: 'Feedback',
    status: 'draft',
    summary: 'Lists every error in a form at the top of the page, each linking to its field.',
    preview: (t) => `<div class="egds-error-summary" role="alert" tabindex="-1" aria-labelledby="cx-es">
  <h2 class="egds-error-summary__title" id="cx-es">${t.error}</h2>
  <ul>
    <li><a href="#cx-dob-day">${t.errDate}</a></li>
    <li><a href="#cx-phone">${t.errPhone}</a></li>
  </ul>
</div>`,
    policy: {
      use: ['Use whenever a form submission has one or more validation errors.'],
      dont: ['Do not show it before the person has submitted the form.'],
      rules: [
        'Move focus to the summary when the page reloads with errors.',
        'Each item links to the field with the error, and uses the same words as the inline message.',
        'Prefix the page `<title>` with "Error:" (translated).',
      ],
      a11y: ['Uses `role="alert"` and receives focus, so screen readers announce it immediately (WCAG 3.3.1).'],
      content: ['Say how to fix the error: "Enter your date of birth", not "Invalid input".'],
    },
  },
  {
    id: 'public-service-banner',
    name: 'Public service banner',
    group: 'Feedback',
    status: 'draft',
    summary: 'Tells people how to recognise a genuine public-service website before they enter personal details.',
    preview: (t) => `<section class="egds-banner" aria-label="${t.banner}">
  <div class="egds-banner__tibeb" aria-hidden="true"></div>
  <details class="egds-banner__details">
    <summary>${t.banner} <span class="egds-banner__how">${t.bannerHow}</span></summary>
    <div class="egds-banner__body">
      <p><b>.gov.et</b> — Look for .gov.et at the end of the address before you type personal details.</p>
      <p><b>https://</b> — The lock means your connection to the site is encrypted.</p>
    </div>
  </details>
</section>`,
    policy: {
      use: ['Use only on websites that are actually run by a public body on a `.gov.et` domain.'],
      dont: [
        'Do not use on demos, prototypes, vendor sites or this documentation site.',
        'Do not add the national emblem to it.',
      ],
      rules: [
        'Place it above the header, on every page.',
        'Misusing the banner to imitate a government site is a breach of the Code of Conduct and the brand policy.',
      ],
      a11y: ['Built on `<details>`, so it opens with Enter or Space and works without JavaScript.'],
      content: ['Keep the wording exact, translated. People learn to trust it because it never changes.'],
    },
  },

  // ------------------------------------------------------------------ Forms
  {
    id: 'text-input',
    name: 'Text input',
    group: 'Forms',
    status: 'draft',
    summary: 'A single-line field with a visible label and optional hint. The base for every other field.',
    preview: (t) =>
      field(
        'cx-name',
        t.name,
        t.nameHint,
        `<input class="egds-input" id="cx-name" name="name" type="text" autocomplete="name" spellcheck="false" aria-describedby="${describedBy('cx-name', 1)}">`,
      ),
    policy: {
      use: ['Use for short answers of one line: a name, a reference number, a town.'],
      dont: ['Do not use placeholders as labels. They disappear when people type.'],
      rules: [
        'Every input has a visible `<label>`. Hints go between label and input and are linked with `aria-describedby`.',
        'Set `autocomplete` for personal data (name, tel, email, address).',
        'Size the field to the expected answer length.',
      ],
      a11y: ['Labels are visible and programmatically linked (WCAG 1.3.1, 3.3.2).'],
      content: ['Ask for one thing per field. Accept names in any script and of any length.'],
    },
  },
  {
    id: 'phone-number',
    name: 'Phone number',
    group: 'Forms',
    status: 'draft',
    summary: 'An Ethiopian phone number field that opens the phone keypad and accepts any common format.',
    preview: (t) =>
      field(
        'cx-phone',
        t.phone,
        t.phoneHint,
        `<div class="egds-input-group"><span class="egds-input-group__prefix" aria-hidden="true">+251</span><input class="egds-input egds-input--w12" id="cx-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" aria-describedby="${describedBy('cx-phone', 1, 1)}"></div>`,
        t.errPhone,
      ),
    policy: {
      use: ['Use when you need to contact the person by phone or SMS.'],
      dont: ['Do not ask for a phone number you will not use.'],
      rules: [
        'Accept `09…`, `07…`, `+2519…`, `+2517…`, with or without spaces and dashes. Normalise on the server.',
        'Use `type="tel"` and `autocomplete="tel-national"`.',
        'Never reject a number only because of its formatting.',
        'Show the number back spaced as people read it aloud, in groups of 4-3-3: "0911 234 567".',
      ],
      a11y: ['The +251 prefix is decorative. The label and hint carry the meaning.'],
      content: ['Say why you need the number and how you will use it.'],
    },
  },
  {
    id: 'ethiopian-date-input',
    name: 'Ethiopian date input',
    group: 'Forms',
    status: 'draft',
    summary: 'Day, month and year in the Ethiopian calendar, with the Gregorian equivalent shown as people type.',
    preview: (t) => `<fieldset class="egds-fieldset egds-date" data-egds-date role="group" aria-describedby="cx-dob-hint">
  <legend class="egds-label">${t.dob}</legend>
  <p class="egds-hint" id="cx-dob-hint">${t.dobHint}</p>
  <div class="egds-date__fields">
    <div class="egds-date__item"><label class="egds-date__label" for="cx-dob-day">${t.day}</label><input class="egds-input egds-input--w2" id="cx-dob-day" name="dob-day" inputmode="numeric" value="3"></div>
    <div class="egds-date__item"><label class="egds-date__label" for="cx-dob-month">${t.month}</label><select class="egds-select" id="cx-dob-month" name="dob-month">
${['መስከረም', 'ጥቅምት', 'ኅዳር', 'ታኅሣሥ', 'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዝያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜ'].map((m, i) => `      <option value="${i + 1}" lang="am"${i === 3 ? ' selected' : ''}>${m}</option>`).join('\n')}
    </select></div>
    <div class="egds-date__item"><label class="egds-date__label" for="cx-dob-year">${t.year}</label><input class="egds-input egds-input--w4" id="cx-dob-year" name="dob-year" inputmode="numeric" value="2019"></div>
  </div>
  <p class="egds-date__out" data-egds-date-out aria-live="polite"></p>
</fieldset>`,
    policy: {
      use: ['Use for dates people know without looking them up, in the Ethiopian calendar: date of birth, a past event.'],
      dont: [
        'Do not use a calendar picker for dates of birth.',
        'Do not force the Gregorian calendar on people who think in the Ethiopian one.',
      ],
      rules: [
        'Months 1–12 have 30 days. Pagume has 5, or 6 in the year before a Gregorian leap year. Validate accordingly.',
        'Store dates in ISO 8601 (Gregorian) on the server, and record which calendar the person used.',
        'Show the other calendar’s equivalent when it helps, as text that updates politely.',
      ],
      a11y: ['Group the fields in a `<fieldset>` with a `<legend>`. Each field has its own visible label.'],
      content: ['Give an example in the hint, written in the same calendar.'],
    },
  },
  {
    id: 'fayda-id',
    name: 'Fayda ID field',
    group: 'Forms',
    status: 'draft',
    summary: 'Collects a Fayda national ID number, grouped for reading and validated for length only.',
    preview: (t) =>
      field(
        'cx-fayda',
        t.id,
        t.idHint,
        `<input class="egds-input egds-input--w16 egds-input--mono" id="cx-fayda" name="fayda" inputmode="numeric" autocomplete="off" spellcheck="false" aria-describedby="${describedBy('cx-fayda', 1)}">`,
      ),
    policy: {
      use: ['Use only when the service legally needs to verify identity through Fayda.'],
      dont: [
        'Do not ask for an ID number "just in case". Collecting it creates privacy obligations.',
        'Do not show real ID numbers in examples, tests or screenshots.',
      ],
      rules: [
        'Accept spaces and dashes; strip them before validating length.',
        'Mask the number when you show it back to the person (only the last 4 digits visible).',
        'Follow the Personal Data Protection Proclamation for storage and retention.',
      ],
      a11y: ['Use `inputmode="numeric"`, not `type="number"`. Number inputs drop leading zeros and add spinners.'],
      content: ['Tell people where to find the number on their card.'],
    },
  },
  {
    id: 'radios',
    name: 'Radios',
    group: 'Forms',
    status: 'draft',
    summary: 'Lets people choose exactly one option from a short list.',
    preview: (t) => `<fieldset class="egds-fieldset">
  <legend class="egds-label">${t.how}</legend>
  <div class="egds-radios">
    <div class="egds-radios__item"><input class="egds-radios__input" type="radio" id="cx-r1" name="cx-r" value="post"><label class="egds-radios__label" for="cx-r1">${t.post}</label></div>
    <div class="egds-radios__item"><input class="egds-radios__input" type="radio" id="cx-r2" name="cx-r" value="office"><label class="egds-radios__label" for="cx-r2">${t.office}</label></div>
    <div class="egds-radios__item"><input class="egds-radios__input" type="radio" id="cx-r3" name="cx-r" value="email"><label class="egds-radios__label" for="cx-r3">${t.email}</label></div>
  </div>
</fieldset>`,
    policy: {
      use: ['Use when people must choose one option from up to about 7.'],
      dont: ['Do not pre-select an option unless most people choose it and a wrong default does no harm.', 'Do not use for yes/no questions with a single checkbox meaning.'],
      rules: ['Wrap in a `<fieldset>` with a `<legend>` that asks the question.', 'Order options logically (alphabetically or by frequency), never randomly.'],
      a11y: ['The whole label is clickable and the target is at least 44px tall.'],
      content: ['Write options so they are mutually exclusive and cover every case, or add "Other".'],
    },
  },
  {
    id: 'file-upload',
    name: 'File upload',
    group: 'Forms',
    status: 'draft',
    summary: 'Lets people attach a document, with the accepted types and size limit stated up front.',
    preview: (t) =>
      field(
        'cx-file',
        t.upload,
        t.uploadHint,
        `<input class="egds-file" id="cx-file" name="document" type="file" accept=".pdf,.jpg,.jpeg" aria-describedby="cx-file-hint">`,
      ),
    policy: {
      use: ['Use only when the document cannot be replaced by answering questions.'],
      dont: ['Do not ask for scans of documents the government already holds.'],
      rules: [
        'State accepted formats and the maximum size in the hint.',
        'Check type and size on the server, and give a specific error when they fail.',
        'Keep size limits low enough for slow mobile connections (5 MB or less).',
      ],
      a11y: ['Use the native file input. Custom drop zones still need a keyboard-operable button.'],
      content: ['Say which document you need, not just "a file".'],
    },
  },
  {
    id: 'search',
    name: 'Search',
    group: 'Forms',
    status: 'draft',
    summary: 'Search with suggestions as people type, matched across Ethiopic spelling variants. A plain GET form without JavaScript.',
    preview: (t) => searchMarkup(t),
    policy: {
      use: ['Use on sites with more than about 20 pages, or when people arrive knowing the name of what they need: a service, a form, an office.'],
      dont: ['Do not make search the only way to find content.', 'Do not search as people type and move them to a results page; suggest, and let them choose.', 'Do not put a search box on a form page.'],
      rules: [
        'Submit with GET (`?q=`) so results can be bookmarked and shared.',
        'Match Ethiopic spelling variants: ሀ/ሐ/ኀ, ሰ/ሠ, አ/ዐ, ጸ/ፀ and ሃ/ሀ, ኣ/አ. Say on the results page that you do.',
        'Suggest at most 6 items, starting after the first character. A suggestion names a page or a service, never a query.',
        'Results page: the query stays in the box; the heading gives the count and the query; each result shows where it sits in the site.',
        'No results: say so plainly and give three ways forward.',
      ],
      a11y: [
        'Use `role="search"` on the form. The label may be visually hidden only here, because the button and the landmark name it.',
        'Suggestions follow the ARIA combobox pattern: `aria-expanded`, `aria-controls` and `aria-activedescendant` on the input; Up and Down move, Enter chooses, Escape closes and then clears.',
        'The clear button is a `<button type="button">` with a label, and returns focus to the input.',
        'Announce the number of suggestions or "No suggestions" through a status message.',
      ],
      content: ['The hint inside the box shows an example in two scripts. It never replaces the label.', 'Write result titles as the page’s h1, and snippets in plain language.'],
    },
  },
];

for (const c of BASE) if (STATES[c.id]) c.states = STATES[c.id];

/** Every component, in group order; added components sit after the one they name in `after`. */
export const components = (() => {
  const list = [...BASE];
  const pending = [...MORE_COMPONENTS, ...EXTRA_COMPONENTS];
  while (pending.length) {
    const i = pending.findIndex((c) => !c.after || list.some((x) => x.id === c.after));
    if (i < 0) throw new Error(`registry: unknown "after" in ${pending.map((c) => c.id).join(', ')}`);
    const [c] = pending.splice(i, 1);
    const at = c.after ? list.findIndex((x) => x.id === c.after) + 1 : list.length;
    list.splice(at, 0, c);
  }
  return groups.flatMap((g) => list.filter((c) => c.group === g));
})();
