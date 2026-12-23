// SPDX-License-Identifier: MIT
/**
 * Extra sample strings, the states of every component, and the components added after the first
 * sixteen. Kept apart from registry.mjs so that file stays readable; registry.mjs merges this in.
 *
 * A state is { label, html: (t, p) => markup }. `p` is a unique id prefix: every id in a state
 * must start with it, because all states sit on one page. `data-state="hover|focus|active"`
 * shows an interactive state statically (the CSS matches it alongside the real pseudo-class).
 *
 * New sample strings exist in English and Amharic. Afaan Oromoo, Tigrinya, Somali and Afar show
 * the English text until a translator adds them (see docs/translations.md).
 */
import { searchMarkup, searchResultsMarkup } from './registry-extra.mjs';
import { languageSwitcher } from './language-switcher.mjs';

/** Button icons: 20px line icons in currentColor; directional ones carry --mirror so they flip in Arabic. */
const svg = (d) => `<svg viewBox="0 0 20 20" focusable="false">${d}</svg>`;
const STROKE = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
export const ICONS = {
  search: svg(`<circle cx="8.5" cy="8.5" r="5.75" ${STROKE}/><path d="m13 13 4.5 4.5" ${STROKE}/>`),
  arrow: svg(`<path d="M4 10h12m-5-5 5 5-5 5" ${STROKE}/>`),
  download: svg(`<path d="M10 3v10m-4-4 4 4 4-4M4 16h12" ${STROKE}/>`),
  trash: svg(`<path d="M4 6h12M8 6V4h4v2m-6 0 1 10h6l1-10" ${STROKE}/>`),
  close: svg(`<path d="m5 5 10 10M15 5 5 15" ${STROKE}/>`),
};
const btnIcon = (label, variant, icon, where, attrs = '') => {
  const mirror = icon === ICONS.arrow ? ' egds-button__icon--mirror' : '';
  const i = (end) => `<span class="egds-button__icon${end ? ' egds-button__icon--end' : ''}${mirror}" aria-hidden="true">${icon}</span>`;
  if (where === 'only') return `<button type="button" class="egds-button egds-button--${variant} egds-button--icon-only"${attrs ? ` ${attrs}` : ''}>${i(false)}<span class="egds-button__label egds-button__label--hidden">${label}</span></button>`;
  return `<button type="button" class="egds-button egds-button--${variant}"${attrs ? ` ${attrs}` : ''}>${where === 'start' ? i(false) : ''}<span class="egds-button__label">${label}</span>${where === 'end' ? i(true) : ''}</button>`;
};

export const MORE = {
  ar: { query: 'رخصة تجارية', results: (n, q) => `${n} نتيجة لـ «${q}»` },
  en: {
    sending: 'Sending…',
    docs: 'Which documents do you have?', docsHint: 'Select all that apply.',
    birthCert: 'Birth certificate', kebeleId: 'Kebele ID', passport: 'Passport', noneOf: 'None of these',
    errDocs: 'Select the documents you have, or select “None of these”',
    region: 'Region', regionHint: 'Where you live now', chooseRegion: 'Choose a region', errRegion: 'Select your region',
    regions: ['Addis Ababa', 'Afar', 'Amhara', 'Benishangul-Gumuz', 'Dire Dawa', 'Gambela', 'Harari', 'Oromia', 'Sidama', 'Somali', 'South Ethiopia', 'Tigray'],
    request: 'Describe your request', requestHint: 'Do not include personal details such as your ID number.',
    left: (n) => `You have ${n} characters remaining`, over: (n) => `You have ${n} characters too many`,
    password: 'Password', passwordHint: 'At least 8 characters', show: 'Show', hide: 'Hide',
    errPassword: 'Password must be at least 8 characters',
    helpFayda: 'Help with your Fayda number',
    helpFaydaBody: 'Your Fayda number is the 12 digits under your photo. If you lost your card, go to any registration centre with your kebele ID.',
    reqs: 'Requirements', fees: 'Fees', time: 'Processing time', serviceInfo: 'Service information',
    reqsBody: 'A valid kebele ID and two passport photos.', feesBody: '250 birr, paid at the office.', timeBody: '5 working days.',
    feeTable: 'Business licence fees', licType: 'Licence', fee: 'Fee (birr)', takes: 'Processing time',
    newLic: 'New licence', renewal: 'Renewal', replace: 'Replacement', days: (n) => (n === 1 ? '1 day' : `${n} days`),
    prev: 'Previous', next: 'Next', page: 'Page', pages: 'Pages',
    received2: 'Received', inReview: 'In review', approved: 'Approved', actionNeeded: 'Action needed', declined: 'Not approved', status: 'Status',
    check: 'Check your answers', change: 'Change',
    sampleName: 'Almaz Bekele Tadesse', sampleDob: '3 Tahsas 2019', samplePhone: '0911 234 567',
    done: 'Application complete', yourRef: 'Your reference number',
    stepOf: (i, n) => `Step ${i} of ${n}`, stepNames: ['Your details', 'Documents', 'Payment', 'Confirm'], progress: 'Application progress', completed: 'completed',
    warnText: 'You can be fined up to 5,000 birr if you give false information.', warn: 'Warning',
    fullName: 'Your full name', given: 'Given name', father: 'Father’s name', grandfather: 'Grandfather’s name',
    errGiven: 'Enter your given name',
    address: 'Your address', city: 'City or zone', woreda: 'Sub-city or woreda', kebele: 'Kebele', house: 'House number (optional)',
    landmark: 'Landmark (optional)', landmarkHint: 'A place everyone knows nearby, like “near the post office”.',
    amount: 'Amount to pay', amountHint: 'In birr, for example 1,250.50', birr: 'birr', errAmount: 'Enter an amount, like 1,250.50',
    errName: 'Enter your full name', errRadio: 'Select how you want to receive your certificate',
    errFile: 'The file must be smaller than 5 MB', errFayda: 'Enter all 12 digits of your Fayda number',
    errDay: 'Pagume has 5 days in this year', emailAddr: 'Email address', chosenFile: 'kebele-id.pdf, 1.2 MB', remove: 'Remove',
    query: 'business licence', results: (n, q) => `${n} results for “${q}”`,
  },
  am: {
    sending: 'በመላክ ላይ…',
    docs: 'የትኞቹ ሰነዶች አሉዎት?', docsHint: 'የሚመለከቱትን ሁሉ ይምረጡ።',
    birthCert: 'የልደት የምስክር ወረቀት', kebeleId: 'የቀበሌ መታወቂያ', passport: 'ፓስፖርት', noneOf: 'ከእነዚህ ምንም',
    errDocs: 'ያሉዎትን ሰነዶች ይምረጡ፣ ወይም “ከእነዚህ ምንም” ይምረጡ',
    region: 'ክልል', regionHint: 'አሁን የሚኖሩበት', chooseRegion: 'ክልል ይምረጡ', errRegion: 'ክልልዎን ይምረጡ',
    regions: ['አዲስ አበባ', 'አፋር', 'አማራ', 'ቤኒሻንጉል ጉሙዝ', 'ድሬ ዳዋ', 'ጋምቤላ', 'ሐረሪ', 'ኦሮሚያ', 'ሲዳማ', 'ሶማሌ', 'ደቡብ ኢትዮጵያ', 'ትግራይ'],
    request: 'ጥያቄዎን ይግለጹ', requestHint: 'እንደ መታወቂያ ቁጥር ያሉ የግል መረጃዎችን አያካትቱ።',
    left: (n) => `${n} ፊደላት ይቀራሉ`, over: (n) => `${n} ፊደላት በላይ ጽፈዋል`,
    password: 'የይለፍ ቃል', passwordHint: 'ቢያንስ 8 ቁምፊዎች', show: 'አሳይ', hide: 'ደብቅ',
    errPassword: 'የይለፍ ቃሉ ቢያንስ 8 ቁምፊዎች መሆን አለበት',
    helpFayda: 'ስለ ፋይዳ ቁጥርዎ እገዛ',
    helpFaydaBody: 'የፋይዳ ቁጥርዎ ከፎቶዎ ስር ያሉት 12 አሃዞች ናቸው። ካርድዎ ከጠፋ የቀበሌ መታወቂያዎን ይዘው ወደ ማንኛውም የምዝገባ ማዕከል ይሂዱ።',
    reqs: 'መስፈርቶች', fees: 'ክፍያዎች', time: 'የሚፈጀው ጊዜ', serviceInfo: 'የአገልግሎት መረጃ',
    reqsBody: 'የሚሰራ የቀበሌ መታወቂያና ሁለት የፓስፖርት ፎቶዎች።', feesBody: '250 ብር፣ በቢሮው የሚከፈል።', timeBody: '5 የሥራ ቀናት።',
    feeTable: 'የንግድ ፈቃድ ክፍያዎች', licType: 'ፈቃድ', fee: 'ክፍያ (ብር)', takes: 'የሚፈጀው ጊዜ',
    newLic: 'አዲስ ፈቃድ', renewal: 'እድሳት', replace: 'ምትክ', days: (n) => (n === 1 ? '1 ቀን' : `${n} ቀናት`),
    prev: 'ቀዳሚ', next: 'ቀጣይ', page: 'ገጽ', pages: 'ገጾች',
    received2: 'ደርሷል', inReview: 'በግምገማ ላይ', approved: 'ጸድቋል', actionNeeded: 'እርምጃ ያስፈልጋል', declined: 'አልጸደቀም', status: 'ሁኔታ',
    check: 'መልሶችዎን ያረጋግጡ', change: 'ቀይር',
    sampleName: 'አልማዝ በቀለ ታደሰ', sampleDob: 'ታኅሣሥ 3 2019', samplePhone: '0911 234 567',
    done: 'ማመልከቻው ተጠናቋል', yourRef: 'የማጣቀሻ ቁጥርዎ',
    stepOf: (i, n) => `ደረጃ ${i} ከ${n}`, stepNames: ['የእርስዎ መረጃ', 'ሰነዶች', 'ክፍያ', 'ማረጋገጫ'], progress: 'የማመልከቻው ሂደት', completed: 'ተጠናቋል',
    warnText: 'የሐሰት መረጃ ከሰጡ እስከ 5,000 ብር ሊቀጡ ይችላሉ።', warn: 'ማስጠንቀቂያ',
    fullName: 'ሙሉ ስምዎ', given: 'ስም', father: 'የአባት ስም', grandfather: 'የአያት ስም',
    errGiven: 'ስምዎን ያስገቡ',
    address: 'አድራሻዎ', city: 'ከተማ ወይም ዞን', woreda: 'ክፍለ ከተማ ወይም ወረዳ', kebele: 'ቀበሌ', house: 'የቤት ቁጥር (አማራጭ)',
    landmark: 'ምልክት ስፍራ (አማራጭ)', landmarkHint: 'አቅራቢያ ሁሉም የሚያውቀው ቦታ፣ ለምሳሌ “ከፖስታ ቤት አጠገብ”።',
    amount: 'የሚከፈለው መጠን', amountHint: 'በብር፣ ለምሳሌ 1,250.50', birr: 'ብር', errAmount: 'መጠን ያስገቡ፣ ለምሳሌ 1,250.50',
    errName: 'ሙሉ ስምዎን ያስገቡ', errRadio: 'የምስክር ወረቀትዎን እንዴት መቀበል እንደሚፈልጉ ይምረጡ',
    errFile: 'ፋይሉ ከ5 MB ያነሰ መሆን አለበት', errFayda: 'የፋይዳ ቁጥርዎን 12 አሃዞች በሙሉ ያስገቡ',
    errDay: 'በዚህ ዓመት ጳጉሜ 5 ቀናት አሉት', emailAddr: 'የኢሜይል አድራሻ', chosenFile: 'kebele-id.pdf, 1.2 MB', remove: 'አስወግድ',
    query: 'የንግድ ፈቃድ', results: (n, q) => `ለ“${q}” ${n} ውጤቶች`,
  },
};

// ---------------------------------------------------------------- helpers
const err = (id, msg) => `<p class="egds-error-message" id="${id}-error"><span class="egds-visually-hidden">Error:</span> ${msg}</p>`;
const hint = (id, text) => `<p class="egds-hint" id="${id}-hint">${text}</p>`;
const desc = (...ids) => ids.filter(Boolean).join(' ');

/** A text field: label, hint, error and the control, with the state's classes and attributes. */
export const textField = (id, label, h, e, attrs = '', extraClass = '', wrapClass = '') =>
  `<div class="egds-field${e ? ' egds-field--error' : ''}${wrapClass ? ` ${wrapClass}` : ''}">
  <label class="egds-label" for="${id}">${label}</label>
  ${h ? hint(id, h) : ''}
  ${e ? err(id, e) : ''}
  <input class="egds-input${extraClass ? ` ${extraClass}` : ''}" id="${id}"${/(^|\s)type=/.test(attrs) ? '' : ' type="text"'}${h || e ? ` aria-describedby="${desc(h && `${id}-hint`, e && `${id}-error`)}"` : ''}${e ? ' aria-invalid="true"' : ''} ${attrs}>
</div>`;

const choices = (type, p, name, items, { checked = [], disabled = [], focus = -1 } = {}) => {
  const k = type === 'radio' ? 'radios' : 'checkboxes';
  return `<div class="egds-${k}">
${items
  .map(
    (label, i) =>
      `    <div class="egds-${k}__item"><input class="egds-${k}__input" type="${type}" id="${p}-${i}" name="${name}"${checked.includes(i) ? ' checked' : ''}${disabled.includes(i) ? ' disabled' : ''}${focus === i ? ' data-state="focus"' : ''}><label class="egds-${k}__label" for="${p}-${i}">${label}</label></div>`,
  )
  .join('\n')}
  </div>`;
};

export const radiosMarkup = (t, p, opts = {}, e) => `<fieldset class="egds-fieldset${e ? ' egds-field--error' : ''}"${e ? ` aria-describedby="${p}-error"` : ''}>
  <legend class="egds-label">${t.how}</legend>
  ${e ? err(p, e) : ''}
  ${choices('radio', p, `${p}-r`, [t.post, t.office, t.email], opts)}
</fieldset>`;

export const checkboxesMarkup = (t, p, opts = {}, e) => `<fieldset class="egds-fieldset${e ? ' egds-field--error' : ''}" aria-describedby="${desc(`${p}-hint`, e && `${p}-error`)}">
  <legend class="egds-label">${t.docs}</legend>
  ${hint(p, t.docsHint)}
  ${e ? err(p, e) : ''}
  ${choices('checkbox', p, `${p}-c`, [t.birthCert, t.kebeleId, t.passport], opts)}
</fieldset>`;

export const selectMarkup = (t, p, { e, value, disabled, state } = {}) => `<div class="egds-field${e ? ' egds-field--error' : ''}">
  <label class="egds-label" for="${p}">${t.region}</label>
  ${hint(p, t.regionHint)}
  ${e ? err(p, e) : ''}
  <select class="egds-select" id="${p}" name="region" autocomplete="address-level1" aria-describedby="${desc(`${p}-hint`, e && `${p}-error`)}"${e ? ' aria-invalid="true"' : ''}${disabled ? ' disabled' : ''}${state ? ` data-state="${state}"` : ''}>
    <option value="">${t.chooseRegion}</option>
${t.regions.map((r, i) => `    <option${value === i ? ' selected' : ''}>${r}</option>`).join('\n')}
  </select>
</div>`;

export const textareaMarkup = (t, p, { count = 0, value = '', state, e } = {}) => {
  const max = 500;
  const left = max - count;
  const msg = left >= 0 ? t.left(left) : t.over(-left);
  return `<div class="egds-field${e || left < 0 ? ' egds-field--error' : ''}" data-egds-count="${max}">
  <label class="egds-label" for="${p}">${t.request}</label>
  ${hint(p, t.requestHint)}
  ${e ? err(p, e) : ''}
  <textarea class="egds-textarea" id="${p}" name="request" rows="5" aria-describedby="${desc(`${p}-hint`, e && `${p}-error`, `${p}-count`)}"${left < 0 ? ' aria-invalid="true"' : ''}${state ? ` data-state="${state}"` : ''}>${value}</textarea>
  <p class="egds-count${left < 0 ? ' egds-count--over' : ''}" id="${p}-count" aria-live="polite">${msg}</p>
</div>`;
};

export const passwordMarkup = (t, p, { shown = false, value = '', e, state } = {}) => `<div class="egds-field${e ? ' egds-field--error' : ''}">
  <label class="egds-label" for="${p}">${t.password}</label>
  ${hint(p, t.passwordHint)}
  ${e ? err(p, e) : ''}
  <div class="egds-password" data-egds-password>
    <input class="egds-input" id="${p}" name="password" type="${shown ? 'text' : 'password'}" autocomplete="current-password" spellcheck="false" value="${value}" aria-describedby="${desc(`${p}-hint`, e && `${p}-error`)}"${e ? ' aria-invalid="true"' : ''}${state ? ` data-state="${state}"` : ''}>
    <button class="egds-button egds-button--secondary" type="button" aria-controls="${p}" aria-pressed="${shown}" data-show="${t.show}" data-hide="${t.hide}">${shown ? t.hide : t.show}</button>
  </div>
</div>`;

export const detailsMarkup = (t, { open = false, state } = {}) => `<details class="egds-details"${open ? ' open' : ''}>
  <summary${state ? ` data-state="${state}"` : ''}>${t.helpFayda}</summary>
  <div class="egds-details__body">${t.helpFaydaBody}</div>
</details>`;

export const tabsMarkup = (t, p, { on = 0, state } = {}) => {
  const tabs = [
    [t.reqs, t.reqsBody],
    [t.fees, t.feesBody],
    [t.time, t.timeBody],
  ];
  return `<div class="egds-tabs" data-egds-tabs>
  <div class="egds-tabs__list" role="tablist" aria-label="${t.serviceInfo}">
${tabs.map(([l], i) => `    <button class="egds-tabs__tab" type="button" role="tab" id="${p}-tab-${i}" aria-controls="${p}-panel-${i}" aria-selected="${i === on}" tabindex="${i === on ? 0 : -1}"${state && i === on ? ` data-state="${state}"` : ''}>${l}</button>`).join('\n')}
  </div>
${tabs.map(([, b], i) => `  <div class="egds-tabs__panel" role="tabpanel" id="${p}-panel-${i}" aria-labelledby="${p}-tab-${i}" tabindex="0"${i === on ? '' : ' hidden'}><p>${b}</p></div>`).join('\n')}
</div>`;
};

export const tableMarkup = (t) => `<div class="egds-table-wrap" role="region" aria-labelledby="fees-caption" tabindex="0">
<table class="egds-table">
  <caption id="fees-caption">${t.feeTable}</caption>
  <thead><tr><th scope="col">${t.licType}</th><th scope="col" class="egds-table__num">${t.fee}</th><th scope="col">${t.takes}</th></tr></thead>
  <tbody>
    <tr><th scope="row">${t.newLic}</th><td class="egds-table__num">1,500</td><td>${t.days(10)}</td></tr>
    <tr><th scope="row">${t.renewal}</th><td class="egds-table__num">750</td><td>${t.days(3)}</td></tr>
    <tr><th scope="row">${t.replace}</th><td class="egds-table__num">300</td><td>${t.days(1)}</td></tr>
  </tbody>
</table>
</div>`;

export const paginationMarkup = (t, { current = 3, last = 12, state } = {}) => {
  const nums = [...new Set([1, current - 1, current, current + 1, last])].filter((n) => n >= 1 && n <= last).sort((a, b) => a - b);
  const items = [];
  nums.forEach((n, i) => {
    if (i && n - nums[i - 1] > 1) items.push('<li class="egds-pagination__gap" aria-hidden="true">…</li>');
    items.push(
      n === current
        ? `<li><span aria-current="page"><span class="egds-visually-hidden">${t.page} </span>${n}</span></li>`
        : `<li><a href="#"${state && n === current + 1 ? ` data-state="${state}"` : ''}><span class="egds-visually-hidden">${t.page} </span>${n}</a></li>`,
    );
  });
  return `<nav class="egds-pagination" aria-label="${t.pages}">
  <ul>
    ${current > 1 ? `<li><a href="#" rel="prev">← ${t.prev}</a></li>` : ''}
    ${items.join('\n    ')}
    ${current < last ? `<li><a href="#" rel="next">${t.next} →</a></li>` : ''}
  </ul>
</nav>`;
};

export const summaryMarkup = (t) => `<dl class="egds-summary">
  <div class="egds-summary__row"><dt>${t.name}</dt><dd>${t.sampleName}</dd><dd><a href="#">${t.change}<span class="egds-visually-hidden"> ${t.name}</span></a></dd></div>
  <div class="egds-summary__row"><dt>${t.dob}</dt><dd>${t.sampleDob}</dd><dd><a href="#">${t.change}<span class="egds-visually-hidden"> ${t.dob}</span></a></dd></div>
  <div class="egds-summary__row"><dt>${t.phone}</dt><dd>${t.samplePhone}</dd><dd><a href="#">${t.change}<span class="egds-visually-hidden"> ${t.phone}</span></a></dd></div>
</dl>`;

export const stepsMarkup = (t, at = 2) => `<nav class="egds-steps" aria-label="${t.progress}">
  <p class="egds-steps__caption">${t.stepOf(at, t.stepNames.length)}</p>
  <ol>
${t.stepNames.map((s, i) => (i + 1 < at ? `    <li data-step="done">${s}<span class="egds-visually-hidden">, ${t.completed}</span></li>` : i + 1 === at ? `    <li aria-current="step">${s}</li>` : `    <li>${s}</li>`)).join('\n')}
  </ol>
</nav>`;

export const nameMarkup = (t, p, { e } = {}) => `<fieldset class="egds-fieldset">
  <legend class="egds-legend">${t.fullName}</legend>
  <div class="egds-name">
    ${textField(`${p}-given`, t.given, '', e, 'name="given-name" autocomplete="given-name" spellcheck="false"')}
    ${textField(`${p}-father`, t.father, '', '', 'name="father-name" autocomplete="additional-name" spellcheck="false"')}
    ${textField(`${p}-gf`, t.grandfather, '', '', 'name="grandfather-name" autocomplete="family-name" spellcheck="false"')}
  </div>
</fieldset>`;

// ---------------------------------------------------------------- states of the first sixteen
const btns = (t, attrs, loading) =>
  `<div class="cx-row">
  <button type="button" class="egds-button egds-button--primary${loading ? ' egds-button--loading' : ''}" ${attrs}>${loading ? `<span class="egds-button__spinner" aria-hidden="true"></span>${t.sending}` : t.continue}</button>${
    loading
      ? ''
      : `
  <button type="button" class="egds-button egds-button--secondary" ${attrs}>${t.back}</button>
  <button type="button" class="egds-button egds-button--danger" ${attrs}>${t.delete}</button>`
  }
</div>`;

export const STATES = {
  button: [
    { label: 'Default', html: (t) => btns(t, '') },
    { label: 'Hover', html: (t) => btns(t, 'data-state="hover"') },
    { label: 'Focus (keyboard)', html: (t) => btns(t, 'data-state="focus"') },
    { label: 'Pressed', html: (t) => btns(t, 'data-state="active"') },
    { label: 'Disabled', html: (t) => btns(t, 'disabled') },
    { label: 'Loading', html: (t) => btns(t, 'aria-busy="true" aria-disabled="true"', true) },
    { label: 'Icon before the label', html: (t) => `<div class="cx-row">${btnIcon(t.searchBtn, 'primary', ICONS.search, 'start')}${btnIcon(t.download ?? 'Download', 'secondary', ICONS.download, 'start')}</div>` },
    { label: 'Icon after the label', html: (t) => `<div class="cx-row">${btnIcon(t.continue, 'primary', ICONS.arrow, 'end')}${btnIcon(t.delete, 'danger', ICONS.trash, 'start')}</div>` },
    { label: 'Icon after, hover', html: (t) => btnIcon(t.continue, 'primary', ICONS.arrow, 'end', 'data-state="hover"') },
    { label: 'Icon only', html: (t) => `<div class="cx-row">${btnIcon(t.searchBtn, 'secondary', ICONS.search, 'only')}${btnIcon(t.close ?? 'Close', 'secondary', ICONS.close, 'only')}</div>` },
  ],
  'skip-link': [
    { label: 'Hidden until focused', html: () => '<p class="cx-note">Invisible on the page. The first Tab press shows it.</p>' },
    { label: 'Focus', html: (t, p) => `<div class="cx-skip"><a class="egds-skip-link" href="#${p}-main" data-state="focus">${t.skip}</a><p id="${p}-main" class="cx-note" tabindex="-1">Main content starts here.</p></div>` },
  ],
  breadcrumbs: [
    { label: 'Default', html: (t) => `<nav class="egds-breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="#">${t.home}</a></li><li><a href="#">${t.services}</a></li><li><span aria-current="page">${t.licences}</span></li></ol></nav>` },
    { label: 'Focus on a link', html: (t) => `<nav class="egds-breadcrumbs" aria-label="Breadcrumb, focus"><ol><li><a href="#">${t.home}</a></li><li><a href="#" data-state="focus">${t.services}</a></li><li><span aria-current="page">${t.licences}</span></li></ol></nav>` },
  ],
  'language-switcher': [
    { label: 'Closed', html: (t) => languageSwitcher(t, { label: `${t.language}, closed` }) },
    { label: 'Open', html: (t) => languageSwitcher(t, { open: true, label: `${t.language}, open` }) },
    { label: 'Focus on the trigger', html: (t) => languageSwitcher(t, { focus: 'trigger', label: `${t.language}, focus` }) },
    { label: 'Focus on a language', html: (t) => languageSwitcher(t, { open: true, focus: 'om', label: `${t.language}, focus on a language` }) },
  ],
  alert: [
    { label: 'Information', html: (t) => `<div class="egds-alert egds-alert--info"><p class="egds-alert__title">${t.receivedBody}</p></div>` },
    { label: 'Success', html: (t) => `<div class="egds-alert egds-alert--success"><p class="egds-alert__title">${t.received}</p></div>` },
    { label: 'Warning', html: (t) => `<div class="egds-alert egds-alert--warning"><p class="egds-alert__title">${t.warning}</p></div>` },
    { label: 'Error', html: (t) => `<div class="egds-alert egds-alert--error"><p class="egds-alert__title">${t.errRegion}</p></div>` },
  ],
  'error-summary': [
    { label: 'One error', html: (t, p) => `<div class="egds-error-summary" aria-labelledby="${p}-h"><h3 class="egds-error-summary__title" id="${p}-h">${t.error}</h3><ul><li><a href="#">${t.errName}</a></li></ul></div>` },
    { label: 'Focused after submit', html: (t, p) => `<div class="egds-error-summary" aria-labelledby="${p}-h" style="outline: var(--egds-border-width-focus) solid var(--egds-color-focus)"><h3 class="egds-error-summary__title" id="${p}-h">${t.error}</h3><ul><li><a href="#">${t.errDate}</a></li><li><a href="#">${t.errPhone}</a></li></ul></div>` },
  ],
  'public-service-banner': [
    { label: 'Closed', html: (t, p) => `<section class="egds-banner" aria-labelledby="${p}-s"><div class="egds-banner__tibeb" aria-hidden="true"></div><details class="egds-banner__details"><summary id="${p}-s">${t.banner} <span class="egds-banner__how">${t.bannerHow}</span></summary><div class="egds-banner__body"><p><b>.gov.et</b></p></div></details></section>` },
    { label: 'Open', html: (t, p) => `<section class="egds-banner" aria-labelledby="${p}-s"><div class="egds-banner__tibeb" aria-hidden="true"></div><details class="egds-banner__details" open><summary id="${p}-s">${t.banner} <span class="egds-banner__how">${t.bannerHow}</span></summary><div class="egds-banner__body"><p><b>.gov.et</b> — Look for .gov.et at the end of the address before you type personal details.</p><p><b>https://</b> — The lock means your connection to the site is encrypted.</p></div></details></section>` },
  ],
  'text-input': [
    { label: 'Default', html: (t, p) => textField(p, t.name, t.nameHint, '', 'autocomplete="name"') },
    { label: 'Hover', html: (t, p) => textField(p, t.name, t.nameHint, '', 'autocomplete="name" data-state="hover"') },
    { label: 'Focus', html: (t, p) => textField(p, t.name, t.nameHint, '', 'autocomplete="name" data-state="focus"') },
    { label: 'Filled', html: (t, p) => textField(p, t.name, t.nameHint, '', `autocomplete="name" value="${t.sampleName}"`) },
    { label: 'Error', html: (t, p) => textField(p, t.name, t.nameHint, t.errName, 'autocomplete="name"') },
    { label: 'Disabled', html: (t, p) => textField(p, t.name, t.nameHint, '', 'disabled', '', 'egds-field--disabled') },
    { label: 'Read-only', html: (t, p) => textField(p, t.name, t.nameHint, '', `readonly value="${t.sampleName}"`) },
  ],
  'phone-number': [
    { label: 'Default', html: (t, p) => `<div class="egds-field"><label class="egds-label" for="${p}">${t.phone}</label>${hint(p, t.phoneHint)}<div class="egds-input-group"><span class="egds-input-group__prefix" aria-hidden="true">+251</span><input class="egds-input egds-input--w12" id="${p}" type="tel" inputmode="tel" autocomplete="tel-national" aria-describedby="${p}-hint"></div></div>` },
    { label: 'Focus', html: (t, p) => `<div class="egds-field"><label class="egds-label" for="${p}">${t.phone}</label>${hint(p, t.phoneHint)}<div class="egds-input-group"><span class="egds-input-group__prefix" aria-hidden="true">+251</span><input class="egds-input egds-input--w12" id="${p}" type="tel" inputmode="tel" autocomplete="tel-national" aria-describedby="${p}-hint" data-state="focus" value="0911 234 567"></div></div>` },
    { label: 'Error', html: (t, p) => `<div class="egds-field egds-field--error"><label class="egds-label" for="${p}">${t.phone}</label>${hint(p, t.phoneHint)}${err(p, t.errPhone)}<div class="egds-input-group"><span class="egds-input-group__prefix" aria-hidden="true">+251</span><input class="egds-input egds-input--w12" id="${p}" type="tel" inputmode="tel" autocomplete="tel-national" aria-describedby="${p}-hint ${p}-error" aria-invalid="true" value="0911 23"></div></div>` },
    { label: 'Shown back, spaced', html: (t) => `<dl class="egds-summary"><div class="egds-summary__row"><dt>${t.phone}</dt><dd>${t.samplePhone}</dd><dd><a href="#">${t.change}<span class="egds-visually-hidden"> ${t.phone}</span></a></dd></div></dl>` },
  ],
  'ethiopian-date-input': [
    { label: 'Error', html: (t, p) => `<fieldset class="egds-fieldset egds-date egds-field--error" aria-describedby="${p}-hint ${p}-error"><legend class="egds-label">${t.dob}</legend>${hint(p, t.dobHint)}${err(p, t.errDay)}<div class="egds-date__fields"><div class="egds-date__item"><label class="egds-date__label" for="${p}-d">${t.day}</label><input class="egds-input egds-input--w2" id="${p}-d" inputmode="numeric" value="6" aria-invalid="true"></div><div class="egds-date__item"><label class="egds-date__label" for="${p}-m">${t.month}</label><select class="egds-select" id="${p}-m"><option lang="am" selected>ጳጉሜ</option></select></div><div class="egds-date__item"><label class="egds-date__label" for="${p}-y">${t.year}</label><input class="egds-input egds-input--w4" id="${p}-y" inputmode="numeric" value="2016"></div></div></fieldset>` },
  ],
  'fayda-id': [
    { label: 'Focus', html: (t, p) => textField(p, t.id, t.idHint, '', 'inputmode="numeric" autocomplete="off" spellcheck="false" data-state="focus" value="1234 5678 9012"', 'egds-input--w16 egds-input--mono') },
    { label: 'Error', html: (t, p) => textField(p, t.id, t.idHint, t.errFayda, 'inputmode="numeric" autocomplete="off" spellcheck="false" value="1234 5678"', 'egds-input--w16 egds-input--mono') },
    { label: 'Shown back, masked', html: (t) => `<dl class="egds-summary"><div class="egds-summary__row"><dt>${t.id}</dt><dd><span aria-hidden="true">•••• •••• </span>9012</dd><dd></dd></div></dl>` },
  ],
  radios: [
    { label: 'Selected', html: (t, p) => radiosMarkup(t, p, { checked: [1] }) },
    { label: 'Focus', html: (t, p) => radiosMarkup(t, p, { focus: 0 }) },
    { label: 'Error', html: (t, p) => radiosMarkup(t, p, {}, t.errRadio) },
    { label: 'Option disabled', html: (t, p) => radiosMarkup(t, p, { disabled: [0] }) },
    {
      label: 'Conditional question',
      html: (t, p) => `<fieldset class="egds-fieldset"><legend class="egds-label">${t.how}</legend><div class="egds-radios"><div class="egds-radios__item"><input class="egds-radios__input" type="radio" id="${p}-0" name="${p}-r"><label class="egds-radios__label" for="${p}-0">${t.post}</label></div><div class="egds-radios__item"><input class="egds-radios__input" type="radio" id="${p}-2" name="${p}-r" checked aria-controls="${p}-c"><label class="egds-radios__label" for="${p}-2">${t.email}</label></div><div class="egds-conditional" id="${p}-c">${textField(`${p}-e`, t.emailAddr, '', '', 'type="email" autocomplete="email" spellcheck="false"')}</div></div></fieldset>`,
    },
  ],
  'file-upload': [
    { label: 'File chosen', html: (t, p) => `<div class="egds-field"><label class="egds-label" for="${p}">${t.upload}</label>${hint(p, t.uploadHint)}<input class="egds-file" id="${p}" type="file" accept=".pdf,.jpg,.jpeg" aria-describedby="${p}-hint"><p class="egds-file-chosen"><b>${t.chosenFile}</b><a href="#">${t.remove}</a></p></div>` },
    { label: 'Error', html: (t, p) => `<div class="egds-field egds-field--error"><label class="egds-label" for="${p}">${t.upload}</label>${hint(p, t.uploadHint)}${err(p, t.errFile)}<input class="egds-file" id="${p}" type="file" accept=".pdf,.jpg,.jpeg" aria-describedby="${p}-hint ${p}-error" aria-invalid="true"></div>` },
  ],
  search: [
    { label: 'Focus with a query', html: (t, p) => searchMarkup(t, { id: p, value: t.query, state: 'focus' }) },
    { label: 'Suggestions, one active', html: (t, p) => searchMarkup(t, { id: p, value: t.query.slice(0, 3), open: true, active: 1 }) },
    { label: 'No suggestions', html: (t, p) => searchMarkup(t, { id: p, value: 'xyz', open: true, none: true }) },
    { label: 'With a visible label', html: (t, p) => searchMarkup(t, { id: p, labelVisible: true }) },
    { label: 'Results page', html: (t, p) => searchResultsMarkup(t, { id: p }) },
    { label: 'No results', html: (t, p) => searchResultsMarkup(t, { id: p, empty: true }) },
  ],
};

// ---------------------------------------------------------------- new components
export const MORE_COMPONENTS = [
  // Navigation
  {
    id: 'back-link',
    name: 'Back link',
    group: 'Navigation',
    status: 'draft',
    after: 'breadcrumbs',
    summary: 'Takes people to the previous step of a form or journey. Placed above the page heading.',
    preview: (t) => `<a class="egds-back" href="#">${t.back}</a>`,
    states: [
      { label: 'Hover', html: (t) => `<a class="egds-back" href="#" data-state="hover">${t.back}</a>` },
      { label: 'Focus', html: (t) => `<a class="egds-back" href="#" data-state="focus">${t.back}</a>` },
    ],
    policy: {
      use: ['Use on every page of a step-by-step form except the first.'],
      dont: ['Do not use with breadcrumbs on the same page.', 'Do not rely on it as the only way back. The browser’s Back button must work too.'],
      rules: ['Link to the previous step, with the answers already given kept.', 'Place it at the top, before the `<main>` heading.'],
      a11y: ['It is a link, not a button: it goes somewhere. The arrow is drawn with CSS and never announced.'],
      content: ['Use the word "Back", translated. Not "Return" or "Previous page".'],
    },
  },
  {
    id: 'step-indicator',
    name: 'Step indicator',
    group: 'Navigation',
    status: 'draft',
    after: 'back-link',
    summary: 'Shows where people are in a form of up to six steps, and how many are left.',
    preview: (t) => stepsMarkup(t, 2),
    states: [
      { label: 'First step', html: (t) => stepsMarkup(t, 1) },
      { label: 'Last step', html: (t) => stepsMarkup(t, 4) },
    ],
    policy: {
      use: ['Use on forms with three to six clear steps that people go through in order.'],
      dont: ['Do not use for forms whose steps change with the answers.', 'Do not make the steps clickable links.'],
      rules: ['Mark the current step with `aria-current="step"` and completed steps in words, not colour alone.', 'On a phone only the current step’s name shows; the "Step 2 of 4" line stays.'],
      a11y: ['The caption gives the position in words, so screen readers do not count list items.'],
      content: ['Name steps with nouns people recognise: "Payment", not "Stage 3".'],
    },
  },
  {
    id: 'tabs',
    name: 'Tabs',
    group: 'Navigation',
    status: 'draft',
    after: 'step-indicator',
    summary: 'Switches between short, related panels of content on one page, such as requirements and fees of a service.',
    preview: (t) => tabsMarkup(t, 'cx-tabs'),
    states: [
      { label: 'Second tab selected', html: (t, p) => tabsMarkup(t, p, { on: 1 }) },
      { label: 'Focus', html: (t, p) => tabsMarkup(t, p, { state: 'focus' }) },
      { label: 'Hover', html: (t, p) => tabsMarkup(t, p, { on: 0 }).replace(`id="${p}-tab-1"`, `id="${p}-tab-1" data-state="hover"`) },
    ],
    policy: {
      use: ['Use when people need only one of a few panels and are unlikely to compare them.'],
      dont: ['Do not hide information everyone needs behind a tab.', 'Do not use tabs as page navigation. Use links.'],
      rules: ['Three to five tabs, each label one or two words.', 'Arrow keys move between tabs; Tab moves into the panel.', 'Without JavaScript all panels show, one after another.'],
      a11y: ['Uses `role="tablist"`, `tab` and `tabpanel` with `aria-selected` and `aria-controls` (WAI-ARIA tabs pattern).'],
      content: ['Labels must fit on one line on a phone in every language.'],
    },
  },
  {
    id: 'pagination',
    name: 'Pagination',
    group: 'Navigation',
    status: 'draft',
    after: 'tabs',
    summary: 'Moves between pages of search results or long lists.',
    preview: (t) => paginationMarkup(t),
    states: [
      { label: 'First page', html: (t) => paginationMarkup(t, { current: 1 }).replace('aria-label="', 'aria-label="First page, ') },
      { label: 'Last page', html: (t) => paginationMarkup(t, { current: 12 }).replace('aria-label="', 'aria-label="Last page, ') },
      { label: 'Hover', html: (t) => paginationMarkup(t, { state: 'hover' }).replace('aria-label="', 'aria-label="Hover, ') },
    ],
    policy: {
      use: ['Use for search results and lists of more than about 20 items.'],
      dont: ['Do not use for content people read in order. Make it one page.', 'Do not use infinite scroll for public-service content.'],
      rules: ['Show the first, last, current and neighbouring pages; replace gaps with an ellipsis.', 'Keep the page number in the URL (`?page=3`) so it can be shared.', 'Hide Previous on the first page and Next on the last.'],
      a11y: ['Wrap in `<nav>` with a label; mark the current page with `aria-current="page"`. Every target is 44px.'],
      content: ['Numbers use the digits the page uses elsewhere.'],
    },
  },

  // Feedback
  {
    id: 'confirmation-panel',
    name: 'Confirmation panel',
    group: 'Feedback',
    status: 'draft',
    after: 'error-summary',
    summary: 'Tells people their application went through and gives them the reference number to keep.',
    preview: (t) => `<div class="egds-panel">
  <h2 class="egds-panel__title">${t.done}</h2>
  <p class="egds-panel__body">${t.yourRef}<strong class="egds-panel__ref">EGD-4821-77KQ</strong></p>
</div>`,
    policy: {
      use: ['Use once, on the page that follows a successful submission.'],
      dont: ['Do not use for anything but the end of a transaction.', 'Do not put the next steps inside the panel; write them below it.'],
      rules: ['The reference number is plain text people can select and copy.', 'Also send the reference by SMS or email if you have consent.'],
      a11y: ['The title is the page’s `<h1>`; move focus to the top of the page on load.'],
      content: ['Say what happens next and when, below the panel.'],
    },
  },
  {
    id: 'warning-text',
    name: 'Warning text',
    group: 'Feedback',
    status: 'draft',
    after: 'confirmation-panel',
    summary: 'A short legal or safety warning people must read before they continue.',
    preview: (t) => `<div class="egds-warning">
  <span class="egds-warning__icon" aria-hidden="true">!</span>
  <p><span class="egds-visually-hidden">${t.warn}: </span>${t.warnText}</p>
</div>`,
    policy: {
      use: ['Use for consequences people need to know: a fine, a deadline, a legal duty.'],
      dont: ['Do not use for general information. Use an alert.', 'Do not use more than one per page.'],
      rules: ['Keep it to one sentence.', 'Place it just before the action it warns about.'],
      a11y: ['The word "Warning" is hidden text before the sentence, so the icon is never the only signal.'],
      content: ['State the consequence plainly, with the amount or date.'],
    },
  },
  {
    id: 'tag',
    name: 'Tag',
    group: 'Feedback',
    status: 'draft',
    after: 'warning-text',
    summary: 'Shows the status of an application or item in a word: received, in review, approved.',
    preview: (t) => `<div class="cx-row">
  <strong class="egds-tag egds-tag--neutral">${t.received2}</strong>
  <strong class="egds-tag egds-tag--info">${t.inReview}</strong>
  <strong class="egds-tag egds-tag--success">${t.approved}</strong>
  <strong class="egds-tag egds-tag--warning">${t.actionNeeded}</strong>
  <strong class="egds-tag egds-tag--danger">${t.declined}</strong>
</div>`,
    policy: {
      use: ['Use to show a status that people check, in a table or summary list.'],
      dont: ['Do not make a tag a link or a button.', 'Do not use tags for categories or keywords.'],
      rules: ['One tag per item. Use the same word for the same status everywhere.'],
      a11y: ['The word carries the status; colour only repeats it (WCAG 1.4.1). Every tone passes 4.5:1.'],
      content: ['One or two words, in the language of the page.'],
    },
  },

  // Forms
  {
    id: 'checkboxes',
    name: 'Checkboxes',
    group: 'Forms',
    status: 'draft',
    after: 'radios',
    summary: 'Lets people choose any number of options from a list, or answer one yes-or-no statement.',
    preview: (t) => checkboxesMarkup(t, 'cx-cb'),
    states: [
      { label: 'Checked', html: (t, p) => checkboxesMarkup(t, p, { checked: [0, 1] }) },
      { label: 'Focus', html: (t, p) => checkboxesMarkup(t, p, { focus: 0 }) },
      { label: 'Error', html: (t, p) => checkboxesMarkup(t, p, {}, t.errDocs) },
      { label: 'Option disabled', html: (t, p) => checkboxesMarkup(t, p, { disabled: [2] }) },
    ],
    policy: {
      use: ['Use when people may select more than one option, or need to confirm one statement.'],
      dont: ['Do not use when only one answer is allowed. Use radios.', 'Do not pre-tick consent boxes.'],
      rules: ['Wrap a group in `<fieldset>` with a `<legend>` that asks the question, and say "Select all that apply".', 'Offer "None of these" when no option may fit, separated from the rest.'],
      a11y: ['Native inputs only. The label is clickable and the row is at least 44px tall.'],
      content: ['Options start with a capital and end without a full stop.'],
    },
  },
  {
    id: 'select',
    name: 'Select',
    group: 'Forms',
    status: 'draft',
    after: 'checkboxes',
    summary: 'A drop-down list for choosing one option from a long list that people know, such as their region.',
    preview: (t) => selectMarkup(t, 'cx-region'),
    states: [
      { label: 'Selected', html: (t, p) => selectMarkup(t, p, { value: 0 }) },
      { label: 'Focus', html: (t, p) => selectMarkup(t, p, { state: 'focus' }) },
      { label: 'Error', html: (t, p) => selectMarkup(t, p, { e: t.errRegion }) },
      { label: 'Disabled', html: (t, p) => selectMarkup(t, p, { disabled: true, value: 0 }) },
    ],
    policy: {
      use: ['Use only for long lists people know the answer to: region, month, country.'],
      dont: ['Do not use for fewer than about 7 options. Use radios, so every option is visible.', 'Do not submit or change the page when the value changes.'],
      rules: ['Start with an empty option that asks people to choose; never pre-select a region.', 'Sort regions alphabetically in the page’s language.'],
      a11y: ['Use the native `<select>`. Custom drop-downs break screen readers and phone pickers.'],
      content: ['List the regions and city administrations by their names in the page’s language.'],
    },
  },
  {
    id: 'textarea',
    name: 'Textarea and character count',
    group: 'Forms',
    status: 'draft',
    after: 'text-input',
    summary: 'A multi-line field for longer answers, with a live count when there is a limit.',
    preview: (t) => textareaMarkup(t, 'cx-request'),
    states: [
      { label: 'Focus', html: (t, p) => textareaMarkup(t, p, { state: 'focus' }) },
      { label: 'Near the limit', html: (t, p) => textareaMarkup(t, p, { count: 480 }) },
      { label: 'Over the limit', html: (t, p) => textareaMarkup(t, p, { count: 512 }) },
    ],
    policy: {
      use: ['Use when people need to explain something in their own words.'],
      dont: ['Do not use for answers that fit on one line. Use a text input.', 'Do not cut people off with `maxlength`. Let them type and show the count.'],
      rules: ['Count characters as people type and announce the count politely, not on every key.', 'Ethiopic characters count as one each, whatever their byte length.'],
      a11y: ['The count is linked with `aria-describedby` and lives in an `aria-live="polite"` region.'],
      content: ['Say in the hint what to include and what to leave out.'],
    },
  },
  {
    id: 'password',
    name: 'Password',
    group: 'Forms',
    status: 'draft',
    after: 'textarea',
    summary: 'A password field with a Show button, so people can check what they typed.',
    preview: (t) => passwordMarkup(t, 'cx-pw'),
    states: [
      { label: 'Shown', html: (t, p) => passwordMarkup(t, p, { shown: true, value: 'tena-yistilign-7' }) },
      { label: 'Focus', html: (t, p) => passwordMarkup(t, p, { state: 'focus' }) },
      { label: 'Error', html: (t, p) => passwordMarkup(t, p, { e: t.errPassword }) },
    ],
    policy: {
      use: ['Use for signing in or setting a password, only when the service needs an account.'],
      dont: ['Do not block pasting.', 'Do not set rules beyond a minimum length of 8.'],
      rules: ['Set `autocomplete="current-password"` to sign in and `new-password` to create one, so password managers work.', 'The Show button changes the field to plain text and back; it never submits.'],
      a11y: ['The button says what it will do and carries `aria-pressed` and `aria-controls`.'],
      content: ['Tell people the minimum length before they type, not after.'],
    },
  },
  {
    id: 'ethiopian-name',
    name: 'Ethiopian name',
    group: 'Forms',
    status: 'draft',
    after: 'fayda-id',
    summary: 'Given name, father’s name and grandfather’s name, as most Ethiopian IDs record them.',
    preview: (t) => nameMarkup(t, 'cx-nm'),
    states: [{ label: 'Error', html: (t, p) => nameMarkup(t, p, { e: t.errGiven }) }],
    policy: {
      use: ['Use when you must match a name to a Fayda or kebele ID record.'],
      dont: ['Do not use "first name" and "last name" labels. Most Ethiopians have no family surname.', 'Do not require the grandfather’s name when the record does not.'],
      rules: ['Accept any script and any length. Store the three parts separately and in the script typed.', 'Use one "Full name" text input when you do not need to match a record.'],
      a11y: ['Each part has its own visible label inside one `<fieldset>`.'],
      content: ['Ask for the name as it appears on the ID.'],
    },
  },
  {
    id: 'address',
    name: 'Ethiopian address',
    group: 'Forms',
    status: 'draft',
    after: 'ethiopian-name',
    summary: 'Region, city or zone, woreda and kebele. House numbers are optional; postcodes are not used.',
    preview: (t, p = 'cx-addr') => `<fieldset class="egds-fieldset">
  <legend class="egds-legend">${t.address}</legend>
  <div class="egds-address">
    ${selectMarkup(t, `${p}-region`).replace(`<p class="egds-hint" id="${p}-region-hint">${t.regionHint}</p>`, '').replace(` aria-describedby="${p}-region-hint"`, '')}
    ${textField(`${p}-city`, t.city, '', '', 'autocomplete="address-level2"')}
    ${textField(`${p}-woreda`, t.woreda, '', '', 'autocomplete="address-level3"')}
    ${textField(`${p}-kebele`, t.kebele, '', '', 'inputmode="numeric" autocomplete="address-level4"', 'egds-input--w4')}
    ${textField(`${p}-house`, t.house, '', '', 'autocomplete="address-line1"', 'egds-input--w12')}
    ${textField(`${p}-landmark`, t.landmark, t.landmarkHint, '', 'autocomplete="off"')}
  </div>
</fieldset>`,
    policy: {
      use: ['Use when you need to send something or visit, and only the parts you need.'],
      dont: ['Do not ask for a postcode or a street name; most addresses have neither.', 'Do not make house number required.'],
      rules: ['Region is a select; city, woreda and kebele are free text, because lists change.', 'Offer an optional landmark field; many people find home by "near the post office", not by a number.', 'House number and landmark are always optional; many addresses have neither.'],
      a11y: ['Group the parts in a `<fieldset>`; set `autocomplete` on each part.'],
      content: ['Use the words people use locally: "Sub-city" in Addis Ababa and Dire Dawa, "Woreda" elsewhere.'],
    },
  },
  {
    id: 'money',
    name: 'Amount in birr',
    group: 'Forms',
    status: 'draft',
    after: 'address',
    summary: 'An amount of money in birr, with the unit shown after the number.',
    preview: (t, p = 'cx-amt') => `<div class="egds-field">
  <label class="egds-label" for="${p}">${t.amount}</label>
  ${hint(p, t.amountHint)}
  <div class="egds-input-group"><input class="egds-input egds-input--w12 egds-input--num" id="${p}" name="amount" inputmode="decimal" spellcheck="false" aria-describedby="${p}-hint"><span class="egds-input-group__suffix" aria-hidden="true">${t.birr}</span></div>
</div>`,
    states: [
      {
        label: 'Error',
        html: (t, p) => `<div class="egds-field egds-field--error"><label class="egds-label" for="${p}">${t.amount}</label>${hint(p, t.amountHint)}${err(p, t.errAmount)}<div class="egds-input-group"><input class="egds-input egds-input--w12 egds-input--num" id="${p}" inputmode="decimal" aria-invalid="true" aria-describedby="${p}-hint ${p}-error" value="12.5.0"><span class="egds-input-group__suffix" aria-hidden="true">${t.birr}</span></div></div>`,
      },
    ],
    policy: {
      use: ['Use for any amount people type: a fee, a declared income, a payment.'],
      dont: ['Do not use `type="number"`; it rejects commas and adds spinners.'],
      rules: ['Accept commas and spaces as thousands separators and up to 2 decimals (santim).', 'Accept amounts written as people say them ("1.5 million") and show the exact figure back for confirmation before saving: "1,500,000 birr".', 'Store amounts in santim as whole numbers.'],
      a11y: ['The unit is in the hint as text, so the decorative suffix can be hidden.'],
      content: ['Show the amount back with separators: 1,250.50 birr. Never repeat a spoken amount only as written; always expand it to digits so mistyping "million" for "thousand" is caught.'],
    },
  },

  {
    id: 'form-flow',
    name: 'Question flow',
    group: 'Forms',
    status: 'draft',
    after: 'money',
    summary: 'One question per page, a check-your-answers step, and Change links that return people to where they were.',
    preview: (t) => `<div class="cx-stack">
  ${stepsMarkup(t, 4)}
  <h3 class="egds-legend">${t.check}</h3>
  ${summaryMarkup(t)}
  <button type="button" class="egds-button egds-button--primary">${t.continue}</button>
</div>`,
    policy: {
      use: ['Use for transactions of more than a few questions: applications, registrations, payments.'],
      dont: ['Do not split a short form of two or three related fields onto separate pages.', 'Do not ask the same thing twice. The name is asked once and reused.'],
      rules: [
        'One question per page when it helps people focus; group questions that belong together (the parts of a name or an address) on one page.',
        'End with a "Check your answers" page before submission. Each Change link goes back to the question with the answer already filled in, and returns to the check page after saving.',
        'After moving between steps, the current step slides in briefly; under `prefers-reduced-motion` the change is instant.',
        'The back link and the browser Back button both keep the answers already given.',
      ],
      a11y: ['Moving to a new step resets focus to the top of the page and announces the step change, never just the visuals.', 'Errors appear in the error summary at the top, in the words of a helpful clerk: say how to fix it, not what failed.'],
      content: ['Write questions and error text in Amharic first, then translate. They should read like a clerk at the counter, not a system message.'],
    },
  },

  // Content
  {
    id: 'details',
    name: 'Details',
    group: 'Content',
    status: 'draft',
    summary: 'A short link that opens extra help, for the few people who need it.',
    preview: (t) => detailsMarkup(t),
    states: [
      { label: 'Open', html: (t) => detailsMarkup(t, { open: true }) },
      { label: 'Hover', html: (t) => detailsMarkup(t, { state: 'hover' }) },
      { label: 'Focus', html: (t) => detailsMarkup(t, { state: 'focus' }) },
    ],
    policy: {
      use: ['Use for help most people do not need: where to find a number, what counts as proof.'],
      dont: ['Do not hide information everyone needs.', 'Do not nest details inside details.'],
      rules: ['Built on `<details>` and `<summary>`: works without JavaScript and finds text with the browser’s search.'],
      a11y: ['Opens with Enter or Space; screen readers announce it as expandable.'],
      content: ['Write the summary as the question people have.'],
    },
  },
  {
    id: 'summary-list',
    name: 'Summary list',
    group: 'Content',
    status: 'draft',
    after: 'details',
    summary: 'Shows answers back as label and value pairs, with a Change link on each, before people submit.',
    preview: (t) => `<h3 class="egds-legend">${t.check}</h3>\n${summaryMarkup(t)}`,
    policy: {
      use: ['Use on a "Check your answers" page before submission, and to show a record.'],
      dont: ['Do not use for data people compare across rows. Use a table.'],
      rules: ['Each Change link goes to the question and returns here after saving.', 'Mask sensitive values such as ID numbers.'],
      a11y: ['Built on `<dl>`. Each Change link has hidden text naming what it changes.'],
      content: ['Show values the way people typed them, in their script.'],
    },
  },
  {
    id: 'table',
    name: 'Table',
    group: 'Content',
    status: 'draft',
    after: 'summary-list',
    summary: 'Lays out data people compare across rows and columns, such as fees and processing times.',
    preview: (t) => tableMarkup(t),
    states: [{ label: 'With status tags', html: (t) => `<table class="egds-table"><caption>${t.status}</caption><tbody><tr><th scope="row">EGD-4821</th><td><strong class="egds-tag egds-tag--info">${t.inReview}</strong></td></tr><tr><th scope="row">EGD-4790</th><td><strong class="egds-tag egds-tag--success">${t.approved}</strong></td></tr></tbody></table>` }],
    policy: {
      use: ['Use for data that has rows and columns. Never for layout.'],
      dont: ['Do not put form fields in a table.'],
      rules: ['Give every table a `<caption>` and `<th scope>` headers.', 'Right-align numbers and use tabular figures.', 'On small screens the table scrolls sideways inside its own focusable region.'],
      a11y: ['The scroll wrapper is a labelled region with `tabindex="0"`, so keyboard users can scroll it.'],
      content: ['Put the unit in the column header, not in every cell.'],
    },
  },
];
