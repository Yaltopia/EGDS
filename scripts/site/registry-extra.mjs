// SPDX-License-Identifier: MIT
/**
 * The third batch of draft components: page chrome (header, footer, service and side navigation),
 * banners and messages, sign-in (Fayda, one-time code), the Ethiopian date picker, the location map,
 * and content patterns (accordion, task list). registry.mjs merges this in, like registry-states.mjs.
 *
 * Sample strings exist in English and Amharic; the other languages show English until a translator
 * adds them (docs/translations.md). New Amharic strings still need a native-speaker review.
 */
import { MONTHS_AM, daysInEthMonth, ethToGregorian } from './calendar.mjs';

export const EXTRA = {
  en: {
    searchPh: 'For example: passport, ፓስፖርት', searchClear: 'Clear search', searchSug: 'Suggestions', kindService: 'Service', kindGuide: 'Guide',
    sug: ['Apply for a passport', 'Renew a business licence', 'Pay a traffic fine', 'Register a birth', 'Get your Fayda number', 'Find your nearest office'],
    sugNone: 'No suggestions. Press Search to look through every page.',
    resNote: 'Results also match other spellings, such as ሀ, ሐ and ኀ.', resA: 'Apply for a passport', resAB: 'Immigration › Passports',
    resAS: 'Apply online, then bring your Fayda card and birth certificate to the office you choose.', resB: 'Renew a passport', resBB: 'Immigration › Passports',
    resBS: 'Renew up to 6 months before it ends. You keep the same passport number.', noRes: (q) => `No results for “${q}”`,
    noResTips: ['Check the spelling, or try another spelling of the same word.', 'Use fewer or more general words.', 'Search in another language.'],
    institution: 'Example Institution', serviceName: 'Apply for a business licence', menu: 'Menu', signIn: 'Sign in', langLabel: 'Language',
    navApply: 'Apply', navTrack: 'Track an application', navPay: 'Pay a fee', navHelp: 'Help',
    footA11y: 'Accessibility statement', footPrivacy: 'Privacy', footContact: 'Contact', footTerms: 'Terms of use',
    footCopy: '© 2019 E.C. Example Institution. Content is available under an open licence unless stated otherwise.',
    footNav: 'Support links',
    sideLabel: 'Business licences', sideOverview: 'Overview', sideNew: 'New licence', sideEligibility: 'Who can apply',
    sideDocs: 'Documents you need', sideTrade: 'Trade names', sideRenew: 'Renew a licence', sideOnline: 'Renew online',
    sideOffice: 'Renew at an office', sideClose: 'Close a business', toggleSection: (s) => `Show pages in ${s}`,
    important: 'Important', success: 'Success',
    notifBody: 'The office is closed on Friday 15 Tir for a public holiday.', notifLink: 'See opening hours',
    notifDone: 'Application received', notifDoneBody: 'We sent a confirmation to +251 9•• ••• 78.',
    phaseBeta: 'Beta', phaseBody: 'This is a new service. Your', phaseLink: 'feedback', phaseEnd: 'will help us improve it.',
    cookieTitle: 'Cookies on this service',
    cookieBody: 'We use some essential cookies to make this service work. We would also like to use analytics cookies to understand how you use it.',
    cookieAccept: 'Accept analytics cookies', cookieReject: 'Reject analytics cookies', cookieView: 'View cookies',
    cookieAccepted: 'You have accepted analytics cookies. You can change your cookie settings at any time.',
    cookieRejected: 'You have rejected analytics cookies. You can change your cookie settings at any time.',
    hideMessage: 'Hide cookie message',
    tinLabel: 'Taxpayer identification number (TIN)', tinHint: 'It is 10 digits, on your TIN certificate',
    errTin: 'Enter your TIN in the correct format, like 0012345678',
    insetBody: 'It can take up to 10 working days to get your licence if your trade name needs to be checked.',
    useful: 'Is this page useful?', yes: 'Yes', no: 'No', reportProblem: 'Report a problem with this page',
    thanks: 'Thank you for your feedback.',
    exitPage: 'Exit this page', exitHint: 'Or press Shift 3 times', exiting: 'Loading.',
    addressQ: 'What is your address?', subCity: 'Sub-city', woreda: 'Woreda', houseNo: 'House number (optional)',
    otpLabel: 'Enter the 6-digit code', otpHint: 'We sent a code by SMS to +251 9•• ••• 78. It expires in 10 minutes.',
    otpResend: 'Send a new code', otpWait: (s) => `You can ask for a new code in ${s} seconds`, otpConfirm: 'Confirm',
    otpErr: 'The code is wrong. Check the SMS and enter the 6 digits again', otpExpired: 'The code has expired. Ask for a new code',
    otpSent: 'We sent a new code. Codes you received before no longer work.', otpChange: 'Change the phone number',
    faydaTitle: 'Prove who you are with Fayda',
    faydaBody: 'You will go to the Fayda sign-in page to confirm your identity with your Fayda number and a one-time code. Then you come back here.',
    faydaShare: 'This service will receive', faydaName: 'your full name', faydaDob: 'your date of birth', faydaPhone: 'your phone number',
    faydaContinue: 'Continue with Fayda', faydaOther: 'Prove who you are another way', faydaRedirect: 'Going to Fayda…',
    faydaCancelled: 'You cancelled the Fayda sign-in. Try again, or prove who you are another way.',
    dpErr: 'Enter a real date, like Tahsas 27 2019', dpLabel: 'Date of appointment', dpHint: 'For example, Tahsas 27 2019', dpChoose: 'Choose date', dpClose: 'Close',
    dpPrev: 'Previous month', dpNext: 'Next month', dpToday: 'Today', dpGregorian: 'Gregorian date',
    dpWeekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], dpWeekdaysLong: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    dpMonths: ['Meskerem', 'Tikimt', 'Hidar', 'Tahsas', 'Tir', 'Yekatit', 'Megabit', 'Miyazya', 'Ginbot', 'Sene', 'Hamle', 'Nehase', 'Pagume'],
    mapTitle: 'Bole sub-city office', mapAddress: 'Africa Avenue, Bole, Addis Ababa', mapHours: 'Monday to Friday, 8:30 to 17:30',
    mapShow: 'Show the map', mapNote: 'The map comes from Gebeta Maps. Showing it sends your IP address to Gebeta.',
    mapNoToken: 'This preview has no Gebeta access token. On your service, the map loads here.', mapLabel: 'Map of the office location',
    accTitle: 'Before you apply', accShowAll: 'Show all sections', accHideAll: 'Hide all sections',
    acc1: 'Who can apply', acc1Body: 'Any Ethiopian citizen or registered company with a valid TIN.',
    acc2: 'Documents you need', acc2Body: 'Your kebele ID or Fayda number, your TIN certificate and a lease agreement.',
    acc3: 'How long it takes', acc3Body: 'Most applications are decided in 5 working days.',
    taskTitle: 'Apply for a business licence', task1: 'Your details', task2: 'Business details', task3: 'Upload documents',
    task4: 'Pay the fee', task5: 'Check and send', completed: 'Completed', incomplete: 'Incomplete', cannotStart: 'Cannot start yet',
  },
  am: {
    searchPh: 'ለምሳሌ፦ ፓስፖርት፣ passport', searchClear: 'ፍለጋውን አጽዳ', searchSug: 'ጥቆማዎች', kindService: 'አገልግሎት', kindGuide: 'መመሪያ',
    sug: ['ለፓስፖርት ያመልክቱ', 'የንግድ ፈቃድ ያድሱ', 'የትራፊክ ቅጣት ይክፈሉ', 'ልደት ያስመዝግቡ', 'የፋይዳ ቁጥርዎን ያግኙ', 'በአቅራቢያዎ ያለ ቢሮ ያግኙ'],
    sugNone: 'ምንም ጥቆማ የለም። በሁሉም ገጾች ለመፈለግ «ፈልግ»ን ይጫኑ።',
    resNote: 'ውጤቶቹ እንደ ሀ፣ ሐ እና ኀ ያሉ ሌሎች አጻጻፎችንም ያካትታሉ።', resA: 'ለፓስፖርት ያመልክቱ', resAB: 'ኢሚግሬሽን › ፓስፖርት',
    resAS: 'በመስመር ላይ ያመልክቱ፤ ከዚያ የፋይዳ ካርድዎን እና የልደት ምስክር ወረቀትዎን ይዘው ወደ መረጡት ቢሮ ይምጡ።', resB: 'ፓስፖርት ያድሱ', resBB: 'ኢሚግሬሽን › ፓስፖርት',
    resBS: 'ከማለቁ 6 ወር በፊት ጀምሮ ማደስ ይችላሉ። የፓስፖርት ቁጥርዎ አይቀየርም።', noRes: (q) => `ለ“${q}” ምንም ውጤት አልተገኘም`,
    noResTips: ['ፊደሉን ያረጋግጡ፤ ወይም የቃሉን ሌላ አጻጻፍ ይሞክሩ።', 'ጥቂት ወይም አጠቃላይ ቃላትን ይጠቀሙ።', 'በሌላ ቋንቋ ይፈልጉ።'],
    institution: 'የምሳሌ ተቋም', serviceName: 'የንግድ ፈቃድ ማመልከቻ', menu: 'ማውጫ', signIn: 'ይግቡ', langLabel: 'ቋንቋ',
    navApply: 'ያመልክቱ', navTrack: 'ማመልከቻን ይከታተሉ', navPay: 'ክፍያ ይፈጽሙ', navHelp: 'እገዛ',
    footA11y: 'የተደራሽነት መግለጫ', footPrivacy: 'ግላዊነት', footContact: 'ያግኙን', footTerms: 'የአጠቃቀም ውሎች',
    footCopy: '© 2019 ዓ.ም. የምሳሌ ተቋም። ሌላ ካልተገለጸ በስተቀር ይዘቱ በክፍት ፈቃድ ይገኛል።', footNav: 'የድጋፍ አገናኞች',
    sideLabel: 'የንግድ ፈቃዶች', sideOverview: 'አጠቃላይ', sideNew: 'አዲስ ፈቃድ', sideEligibility: 'ማን ማመልከት ይችላል',
    sideDocs: 'የሚያስፈልጉ ሰነዶች', sideTrade: 'የንግድ ስሞች', sideRenew: 'ፈቃድ ማደስ', sideOnline: 'በመስመር ላይ ማደስ',
    sideOffice: 'በቢሮ ማደስ', sideClose: 'ንግድ መዝጋት', toggleSection: (s) => `የ${s} ገጾችን አሳይ`,
    important: 'አስፈላጊ', success: 'ተሳክቷል',
    notifBody: 'ቢሮው ዓርብ ጥር 15 በሕዝባዊ በዓል ምክንያት ዝግ ነው።', notifLink: 'የሥራ ሰዓቶችን ይመልከቱ',
    notifDone: 'ማመልከቻው ደርሷል', notifDoneBody: 'ማረጋገጫ ወደ +251 9•• ••• 78 ልከናል።',
    phaseBeta: 'ሙከራ', phaseBody: 'ይህ አዲስ አገልግሎት ነው። የእርስዎ', phaseLink: 'አስተያየት', phaseEnd: 'እንድናሻሽለው ይረዳናል።',
    cookieTitle: 'በዚህ አገልግሎት ላይ ኩኪዎች',
    cookieBody: 'አገልግሎቱ እንዲሠራ አስፈላጊ ኩኪዎችን እንጠቀማለን። አገልግሎቱን እንዴት እንደሚጠቀሙ ለመረዳት የትንታኔ ኩኪዎችንም መጠቀም እንፈልጋለን።',
    cookieAccept: 'የትንታኔ ኩኪዎችን ተቀበል', cookieReject: 'የትንታኔ ኩኪዎችን አትቀበል', cookieView: 'ኩኪዎችን ይመልከቱ',
    cookieAccepted: 'የትንታኔ ኩኪዎችን ተቀብለዋል። ቅንብሩን በማንኛውም ጊዜ መቀየር ይችላሉ።',
    cookieRejected: 'የትንታኔ ኩኪዎችን አልተቀበሉም። ቅንብሩን በማንኛውም ጊዜ መቀየር ይችላሉ።', hideMessage: 'የኩኪ መልእክቱን ደብቅ',
    tinLabel: 'የግብር ከፋይ መለያ ቁጥር (TIN)', tinHint: '10 አሃዝ ነው፣ በTIN ሰርተፊኬትዎ ላይ ይገኛል',
    errTin: 'TINዎን በትክክለኛው ቅርጸት ያስገቡ፣ ለምሳሌ 0012345678',
    insetBody: 'የንግድ ስምዎ መፈተሽ ካለበት ፈቃድዎን ለማግኘት እስከ 10 የሥራ ቀናት ሊወስድ ይችላል።',
    useful: 'ይህ ገጽ ጠቃሚ ነው?', yes: 'አዎ', no: 'አይደለም', reportProblem: 'በዚህ ገጽ ላይ ችግር ሪፖርት ያድርጉ', thanks: 'ስለ አስተያየትዎ እናመሰግናለን።',
    exitPage: 'ከዚህ ገጽ ውጣ', exitHint: 'ወይም Shiftን 3 ጊዜ ይጫኑ', exiting: 'በመጫን ላይ።',
    addressQ: 'አድራሻዎ ምንድን ነው?', subCity: 'ክፍለ ከተማ', woreda: 'ወረዳ', houseNo: 'የቤት ቁጥር (አማራጭ)',
    otpLabel: 'ባለ 6 አሃዝ ኮዱን ያስገቡ', otpHint: 'ኮድ በኤስኤምኤስ ወደ +251 9•• ••• 78 ልከናል። በ10 ደቂቃ ውስጥ ጊዜው ያልፋል።',
    otpResend: 'አዲስ ኮድ ላክ', otpWait: (s) => `በ${s} ሰከንድ ውስጥ አዲስ ኮድ መጠየቅ ይችላሉ`, otpConfirm: 'አረጋግጥ',
    otpErr: 'ኮዱ ትክክል አይደለም። ኤስኤምኤሱን አይተው 6ቱን አሃዞች እንደገና ያስገቡ', otpExpired: 'የኮዱ ጊዜ አልፏል። አዲስ ኮድ ይጠይቁ',
    otpSent: 'አዲስ ኮድ ልከናል። ቀደም ብለው የደረሱዎት ኮዶች አይሠሩም።', otpChange: 'ስልክ ቁጥሩን ቀይር',
    faydaTitle: 'ማንነትዎን በፋይዳ ያረጋግጡ',
    faydaBody: 'በፋይዳ ቁጥርዎና በአንድ ጊዜ ኮድ ማንነትዎን ለማረጋገጥ ወደ ፋይዳ የመግቢያ ገጽ ይሄዳሉ። ከዚያ ወደዚህ ይመለሳሉ።',
    faydaShare: 'ይህ አገልግሎት የሚቀበለው', faydaName: 'ሙሉ ስምዎን', faydaDob: 'የትውልድ ቀንዎን', faydaPhone: 'ስልክ ቁጥርዎን',
    faydaContinue: 'በፋይዳ ይቀጥሉ', faydaOther: 'ማንነትዎን በሌላ መንገድ ያረጋግጡ', faydaRedirect: 'ወደ ፋይዳ በመሄድ ላይ…',
    faydaCancelled: 'የፋይዳ መግቢያውን ሰርዘዋል። እንደገና ይሞክሩ፣ ወይም ማንነትዎን በሌላ መንገድ ያረጋግጡ።',
    dpErr: 'ትክክለኛ ቀን ያስገቡ፣ ለምሳሌ ታኅሣሥ 27 2019', dpLabel: 'የቀጠሮ ቀን', dpHint: 'ለምሳሌ፣ ታኅሣሥ 27 2019', dpChoose: 'ቀን ይምረጡ', dpClose: 'ዝጋ',
    dpPrev: 'ያለፈው ወር', dpNext: 'የሚቀጥለው ወር', dpToday: 'ዛሬ', dpGregorian: 'በጎርጎርዮስ አቆጣጠር',
    dpWeekdays: ['ሰኞ', 'ማክ', 'ረቡ', 'ሐሙ', 'ዓር', 'ቅዳ', 'እሑ'], dpWeekdaysLong: ['ሰኞ', 'ማክሰኞ', 'ረቡዕ', 'ሐሙስ', 'ዓርብ', 'ቅዳሜ', 'እሑድ'],
    dpMonths: MONTHS_AM,
    mapTitle: 'የቦሌ ክፍለ ከተማ ቢሮ', mapAddress: 'አፍሪካ ጎዳና፣ ቦሌ፣ አዲስ አበባ', mapHours: 'ከሰኞ እስከ ዓርብ፣ 2:30 እስከ 11:30',
    mapShow: 'ካርታውን አሳይ', mapNote: 'ካርታው ከገበታ ማፕስ ይመጣል። ሲያሳዩት የአይፒ አድራሻዎ ወደ ገበታ ይላካል።',
    mapNoToken: 'ይህ ቅድመ እይታ የገበታ መዳረሻ ቶከን የለውም። በአገልግሎትዎ ላይ ካርታው እዚህ ይጫናል።', mapLabel: 'የቢሮው መገኛ ካርታ',
    accTitle: 'ከማመልከትዎ በፊት', accShowAll: 'ሁሉንም ክፍሎች አሳይ', accHideAll: 'ሁሉንም ክፍሎች ደብቅ',
    acc1: 'ማን ማመልከት ይችላል', acc1Body: 'ማንኛውም ኢትዮጵያዊ ዜጋ ወይም ትክክለኛ TIN ያለው የተመዘገበ ኩባንያ።',
    acc2: 'የሚያስፈልጉ ሰነዶች', acc2Body: 'የቀበሌ መታወቂያዎ ወይም የፋይዳ ቁጥርዎ፣ የTIN ሰርተፊኬትዎና የኪራይ ውል።',
    acc3: 'ምን ያህል ጊዜ ይወስዳል', acc3Body: 'አብዛኞቹ ማመልከቻዎች በ5 የሥራ ቀናት ውስጥ ይወሰናሉ።',
    taskTitle: 'የንግድ ፈቃድ ማመልከቻ', task1: 'የእርስዎ ዝርዝሮች', task2: 'የንግዱ ዝርዝሮች', task3: 'ሰነዶችን ይስቀሉ',
    task4: 'ክፍያውን ይፈጽሙ', task5: 'ይፈትሹና ይላኩ', completed: 'ተጠናቋል', incomplete: 'አልተጠናቀቀም', cannotStart: 'ገና መጀመር አይቻልም',
  },
};

const st = (state) => (state ? ` data-state="${state}"` : '');
const errP = (id, msg) => `<p class="egds-error-message" id="${id}-error"><span class="egds-visually-hidden">Error:</span> ${msg}</p>`;

// ---------------------------------------------------------------- navigation
const SEARCH_ICON = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" stroke-width="2"/><path d="m13 13 4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const CLEAR_ICON = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="m5.5 5.5 9 9m0-9-9 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
/**
 * Search: a GET form that works without JavaScript. With JavaScript (site/components.js here, your own
 * script in a service) it suggests as people type: a combobox with a listbox, matched across Ethiopic
 * spelling variants. `open` shows the list, `active` marks one suggestion, `none` the empty list.
 */
export const searchMarkup = (t, { id = 'cx-search', value = '', open = false, active = -1, none = false, state, labelVisible = false } = {}) => {
  const opts = t.sug
    .map((s, i) => `<li class="egds-search__option" role="option" id="${id}-o${i}" aria-selected="${i === active}"${open && value && i > 2 ? ' hidden' : ''}><span class="egds-search__opt-icon" aria-hidden="true">${SEARCH_ICON}</span><span class="egds-search__opt-t">${s}</span><span class="egds-search__kind">${i === 5 ? t.kindGuide : t.kindService}</span></li>`)
    .join('');
  return `<form class="egds-search" role="search" action="#" method="get" data-egds-search>
  <label class="${labelVisible ? 'egds-label' : 'egds-visually-hidden'}" for="${id}">${t.search}</label>
  <div class="egds-search__bar">
    <span class="egds-search__icon" aria-hidden="true">${SEARCH_ICON}</span>
    <input class="egds-search__input" id="${id}" name="q" type="search" value="${value}" placeholder="${t.searchPh}" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="${open}" aria-controls="${id}-list"${active >= 0 ? ` aria-activedescendant="${id}-o${active}"` : ''}${state ? ` data-state="${state}"` : ''}>
    <button class="egds-search__clear" type="button" aria-label="${t.searchClear}"${value ? '' : ' hidden'}>${CLEAR_ICON}</button>
    <button class="egds-button egds-button--primary egds-search__submit" type="submit">${t.searchBtn}</button>
  </div>
  <div class="egds-search__pop"${open ? '' : ' hidden'}>
    <ul class="egds-search__list" id="${id}-list" role="listbox" aria-label="${t.searchSug}"${none ? ' hidden' : ''}>${opts}</ul>
    <p class="egds-search__none" role="status"${none ? '' : ' hidden'}>${t.sugNone}</p>
  </div>
</form>`;
};

/** A results page: the count and the query as the heading, then results with their place in the site. */
export const searchResultsMarkup = (t, { id = 'cx-sr', empty = false } = {}) =>
  empty
    ? `<div class="egds-search-results">${searchMarkup(t, { id, value: 'ፓስፓርት' })}
<h2 class="egds-search-results__h">${t.noRes('ፓስፓርት')}</h2>
<ul class="egds-search-results__tips">${t.noResTips.map((x) => `<li>${x}</li>`).join('')}</ul></div>`
    : `<div class="egds-search-results">${searchMarkup(t, { id, value: t.query })}
<h2 class="egds-search-results__h">${t.results(2, t.query)}</h2>
<p class="egds-search-results__note">${t.resNote}</p>
<ol class="egds-search-results__list">
  <li><p class="egds-search-results__crumb">${t.resAB}</p><a href="#">${t.resA}</a><p>${t.resAS}</p></li>
  <li><p class="egds-search-results__crumb">${t.resBB}</p><a href="#">${t.resB}</a><p>${t.resBS}</p></li>
</ol></div>`;

const MENU_ICON = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
/**
 * Header: the institution's name and the language links on top; the service name, its sections and
 * an optional sign-in under them. On a phone the sections fold behind a disclosure button.
 */
const headerMarkup = (t, { id = 'cx-hd', state, menu = true, open = false, signIn = false, logoState } = {}) => {
  const links = [t.navApply, t.navTrack, t.navPay, t.navHelp]
    .map((l, i) => `<li><a href="#"${i === 0 ? ' aria-current="page"' : ''}${i === 1 && state ? st(state) : ''}>${l}</a></li>`)
    .join('');
  return `<header class="egds-header">
  <div class="egds-header__bar">
    <a class="egds-header__logo" href="#"${st(logoState)}><span class="egds-header__mark" aria-hidden="true"></span><span class="egds-header__name">${t.institution}</span></a>
    <nav class="egds-header__lang" aria-label="${t.langLabel}"><a href="#" lang="am" hreflang="am" aria-current="true">አማርኛ</a><a href="#" lang="om" hreflang="om">Afaan Oromoo</a><a href="#" lang="en" hreflang="en">English</a></nav>
  </div>
  <div class="egds-header__service${open ? ' is-open' : ''}">
    <a class="egds-header__title" href="#">${t.serviceName}</a>
    ${signIn ? `<a class="egds-header__signin" href="#">${t.signIn}</a>` : ''}
    ${menu ? `<button class="egds-header__menu" type="button" aria-expanded="${open}" aria-controls="${id}-nav">${MENU_ICON}<span>${t.menu}</span></button>
    <nav class="egds-header__nav" id="${id}-nav" aria-label="${t.menu}"><ul>${links}</ul></nav>` : ''}
  </div>
</header>`;
};

const serviceNavMarkup = (t, { on = 0, state } = {}) => `<nav class="egds-service-nav" aria-label="${t.menu}"><ul>${[t.navApply, t.navTrack, t.navPay, t.navHelp]
  .map((l, i) => `<li><a href="#"${i === on ? ' aria-current="page"' : ''}${i === 1 && state ? st(state) : ''}>${l}</a></li>`)
  .join('')}</ul></nav>`;

const sideNavMarkup = (t, p, { open = [0], current = 'docs', state } = {}) => {
  const leaf = (key, label) => `<li><a href="#"${current === key ? ' aria-current="page"' : ''}${state && key === 'trade' ? st(state) : ''}>${label}</a></li>`;
  const branch = (i, key, label, kids) => `<li class="egds-sidenav__branch"><div class="egds-sidenav__row"><a href="#"${current === key ? ' aria-current="page"' : ''}>${label}</a><button class="egds-sidenav__toggle" type="button" aria-expanded="${open.includes(i)}" aria-controls="${p}-b${i}"><span class="egds-visually-hidden">${t.toggleSection(label)}</span></button></div><ul id="${p}-b${i}"${open.includes(i) ? '' : ' hidden'}>${kids}</ul></li>`;
  return `<nav class="egds-sidenav" aria-label="${t.sideLabel}"><p class="egds-sidenav__title">${t.sideLabel}</p><ul>
${leaf('overview', t.sideOverview)}
${branch(0, 'new', t.sideNew, `${leaf('elig', t.sideEligibility)}${branch(1, 'docs-b', t.sideDocs, `${leaf('docs', t.sideDocs)}${leaf('trade', t.sideTrade)}`)}`)}
${branch(2, 'renew', t.sideRenew, `${leaf('online', t.sideOnline)}${leaf('office', t.sideOffice)}`)}
${leaf('close', t.sideClose)}
</ul></nav>`;
};

const footerMarkup = (t) => `<footer class="egds-footer">
  <nav aria-label="${t.footNav}"><ul class="egds-footer__links"><li><a href="#">${t.footA11y}</a></li><li><a href="#">${t.footPrivacy}</a></li><li><a href="#">${t.footContact}</a></li><li><a href="#">${t.footTerms}</a></li></ul></nav>
  <p class="egds-footer__meta">${t.footCopy}</p>
</footer>`;

// ---------------------------------------------------------------- feedback
const notifMarkup = (t, p, { success = false } = {}) =>
  success
    ? `<div class="egds-notification egds-notification--success" role="alert" aria-labelledby="${p}-t"><h2 class="egds-notification__title" id="${p}-t">${t.success}</h2><div class="egds-notification__body"><p class="egds-notification__heading">${t.notifDone}</p><p>${t.notifDoneBody}</p></div></div>`
    : `<div class="egds-notification" role="region" aria-labelledby="${p}-t"><h2 class="egds-notification__title" id="${p}-t">${t.important}</h2><div class="egds-notification__body"><p class="egds-notification__heading">${t.notifBody} <a href="#">${t.notifLink}</a></p></div></div>`;

const phaseMarkup = (t) => `<div class="egds-phase"><strong class="egds-tag egds-tag--info">${t.phaseBeta}</strong><p>${t.phaseBody} <a href="#">${t.phaseLink}</a> ${t.phaseEnd}</p></div>`;

const cookieMarkup = (t, p, { done } = {}) => `<div class="egds-cookie" role="region" aria-label="${t.cookieTitle}" data-egds-cookie data-accepted="${t.cookieAccepted}" data-rejected="${t.cookieRejected}">
  <div class="egds-cookie__ask"${done ? ' hidden' : ''}><h2 class="egds-cookie__title">${t.cookieTitle}</h2><p>${t.cookieBody}</p>
  <div class="egds-button-group"><button class="egds-button egds-button--primary" type="button" data-cookie="accept">${t.cookieAccept}</button><button class="egds-button egds-button--primary" type="button" data-cookie="reject">${t.cookieReject}</button><a href="#">${t.cookieView}</a></div></div>
  <div class="egds-cookie__done" role="status"${done ? '' : ' hidden'}><p data-cookie-msg>${done === 'reject' ? t.cookieRejected : t.cookieAccepted}</p><div class="egds-button-group"><button class="egds-button egds-button--primary" type="button" data-cookie="hide">${t.hideMessage}</button></div></div>
</div>`;

const tinMarkup = (t, p, { e } = {}) => `<div class="egds-field${e ? ' egds-field--error' : ''}"><label class="egds-label" for="${p}-tin">${t.tinLabel}</label><p class="egds-hint" id="${p}-tin-hint">${t.tinHint}</p>${e ? errP(`${p}-tin`, t.errTin) : ''}<input class="egds-input egds-input--w12 egds-input--mono" id="${p}-tin" name="tin" inputmode="numeric" autocomplete="off" spellcheck="false" aria-describedby="${p}-tin-hint${e ? ` ${p}-tin-error` : ''}"${e ? ' aria-invalid="true" value="12345"' : ''}></div>`;

const feedbackMarkup = (t, p, { done = false, state } = {}) => `<div class="egds-feedback" data-egds-feedback><div class="egds-feedback__ask"${done ? ' hidden' : ''}><h2 class="egds-feedback__q" id="${p}-q">${t.useful}</h2><div class="egds-feedback__answers" role="group" aria-labelledby="${p}-q"><button class="egds-button egds-button--secondary" type="button" data-answer="yes"${st(state)}>${t.yes}</button><button class="egds-button egds-button--secondary" type="button" data-answer="no">${t.no}</button></div></div><p class="egds-feedback__thanks" role="status"${done ? '' : ' hidden'}>${t.thanks}</p><a class="egds-feedback__report" href="#">${t.reportProblem}</a></div>`;

const exitMarkup = (t, { state } = {}) => `<div class="egds-exit" data-egds-exit><a class="egds-button egds-button--danger egds-exit__button" href="#" rel="nofollow noreferrer" data-exit-to="https://www.google.com"${st(state)}><span>${t.exitPage}</span></a><p class="egds-exit__hint">${t.exitHint}</p></div>`;

// ---------------------------------------------------------------- forms
const fieldsetMarkup = (t, p) => `<fieldset class="egds-fieldset"><legend class="egds-legend egds-legend--l"><h1 class="egds-legend__heading">${t.addressQ}</h1></legend>
<div class="egds-field"><label class="egds-label" for="${p}-sc">${t.subCity}</label><input class="egds-input egds-input--w16" id="${p}-sc" autocomplete="address-level2"></div>
<div class="egds-field"><label class="egds-label" for="${p}-wo">${t.woreda}</label><input class="egds-input egds-input--w4" id="${p}-wo" inputmode="numeric"></div>
<div class="egds-field"><label class="egds-label" for="${p}-hn">${t.houseNo}</label><input class="egds-input egds-input--w4" id="${p}-hn"></div>
</fieldset>`;

const otpMarkup = (t, p, { e, sent = false, wait = 0, state, value = '' } = {}) => `<form class="egds-otp" data-egds-otp novalidate>
${sent ? `<div class="egds-notification egds-notification--success egds-notification--slim" role="status"><p>${t.otpSent}</p></div>` : ''}
<div class="egds-field${e ? ' egds-field--error' : ''}"><label class="egds-label" for="${p}-code">${t.otpLabel}</label><p class="egds-hint" id="${p}-code-hint">${t.otpHint}</p>${e ? errP(`${p}-code`, e === 'expired' ? t.otpExpired : t.otpErr) : ''}
<input class="egds-input egds-otp__input" id="${p}-code" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" spellcheck="false" aria-describedby="${p}-code-hint${e ? ` ${p}-code-error` : ''}"${e ? ' aria-invalid="true"' : ''}${value ? ` value="${value}"` : ''}${st(state)}></div>
<div class="egds-button-group"><button class="egds-button egds-button--primary" type="submit">${t.otpConfirm}</button><button class="egds-button egds-button--secondary" type="button" data-otp-resend data-wait="${wait}"${wait ? ' aria-disabled="true"' : ''}>${t.otpResend}</button></div>
<p class="egds-hint egds-otp__wait" data-otp-wait aria-live="polite">${wait ? t.otpWait(wait) : ''}</p>
<p><a href="#">${t.otpChange}</a></p>
</form>`;

const faydaMarkup = (t, p, { state, loading = false, cancelled = false } = {}) => `<div class="egds-fayda">
${cancelled ? `<div class="egds-error-summary egds-error-summary--slim" role="alert"><p>${t.faydaCancelled}</p></div>` : ''}
<h2 class="egds-fayda__title">${t.faydaTitle}</h2><p>${t.faydaBody}</p>
<p class="egds-fayda__share">${t.faydaShare}:</p><ul class="egds-fayda__list"><li>${t.faydaName}</li><li>${t.faydaDob}</li><li>${t.faydaPhone}</li></ul>
<a class="egds-button egds-button--primary egds-fayda__go${loading ? ' egds-button--loading' : ''}" href="#"${loading ? ' aria-disabled="true" aria-busy="true"' : ''}${st(state)}>${loading ? `<span class="egds-button__spinner" aria-hidden="true"></span>${t.faydaRedirect}` : t.faydaContinue}</a>
<p><a href="#">${t.faydaOther}</a></p>
</div>`;

/** A month of the Ethiopian calendar as a grid, Monday first, the Gregorian day small under each day. */
export function calendarGrid(t, p, { year = 2019, month = 4, selected = 27, today = 3, focus } = {}) {
  const days = daysInEthMonth(year, month);
  const first = ethToGregorian(year, month, 1);
  const lead = (first.getUTCDay() + 6) % 7;
  const cells = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const rows = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
  const g = (d) => ethToGregorian(year, month, d);
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const cell = (d, col) => {
    if (!d) return '<td></td>';
    const gd = g(d);
    const label = `${t.dpWeekdaysLong[col]} ${d} ${t.dpMonths[month - 1]} ${year}`;
    const on = d === selected;
    const tab = d === (focus ?? selected) ? '0' : '-1';
    return `<td><button class="egds-cal__day${d === today ? ' egds-cal__day--today' : ''}" type="button" tabindex="${tab}" aria-label="${label}" data-day="${d}"${on ? ' aria-pressed="true"' : ''}${d === focus ? ' data-state="focus"' : ''}><span class="egds-cal__eth" aria-hidden="true">${d}</span><span class="egds-cal__greg" aria-hidden="true">${gd.getUTCDate() === 1 || d === 1 ? `${MON[gd.getUTCMonth()]} ${gd.getUTCDate()}` : gd.getUTCDate()}</span></button></td>`;
  };
  return `<div class="egds-cal" role="dialog" aria-modal="false" aria-labelledby="${p}-cal-h" data-egds-cal data-year="${year}" data-month="${month}" data-selected="${selected}" data-months='${JSON.stringify(t.dpMonths)}' data-wd='${JSON.stringify(t.dpWeekdaysLong)}'>
<div class="egds-cal__head"><button class="egds-cal__nav" type="button" data-cal="prev" aria-label="${t.dpPrev}">‹</button><h3 class="egds-cal__title" id="${p}-cal-h" aria-live="polite">${t.dpMonths[month - 1]} ${year}</h3><button class="egds-cal__nav" type="button" data-cal="next" aria-label="${t.dpNext}">›</button></div>
<table class="egds-cal__grid" aria-labelledby="${p}-cal-h"><thead><tr>${t.dpWeekdays.map((w, i) => `<th scope="col" abbr="${t.dpWeekdaysLong[i]}">${w}</th>`).join('')}</tr></thead>
<tbody>${rows.map((r) => `<tr>${r.map(cell).join('')}</tr>`).join('')}</tbody></table>
<div class="egds-cal__foot"><button class="egds-button egds-button--secondary" type="button" data-cal="today">${t.dpToday}</button><button class="egds-button egds-button--secondary" type="button" data-cal="close">${t.dpClose}</button></div>
</div>`;
}

const datePickerMarkup = (t, p, { open = false, e, value = '', focus } = {}) => `<div class="egds-field egds-datepicker${e ? ' egds-field--error' : ''}" data-egds-datepicker>
<label class="egds-label" for="${p}-dp">${t.dpLabel}</label><p class="egds-hint" id="${p}-dp-hint">${t.dpHint}</p>${e ? errP(`${p}-dp`, e) : ''}
<div class="egds-datepicker__row"><input class="egds-input egds-input--w16" id="${p}-dp" name="date" autocomplete="off" aria-describedby="${p}-dp-hint ${p}-dp-greg${e ? ` ${p}-dp-error` : ''}"${e ? ' aria-invalid="true"' : ''} value="${value}"><button class="egds-button egds-button--secondary egds-datepicker__open" type="button" aria-expanded="${open}" aria-controls="${p}-cal">${t.dpChoose}</button></div>
<p class="egds-datepicker__greg" id="${p}-dp-greg" aria-live="polite" data-label="${t.dpGregorian}">${value && !e ? `${t.dpGregorian}: <b>4 January 2027</b>` : ''}</p>
<div id="${p}-cal" class="egds-datepicker__pop"${open ? '' : ' hidden'}>${calendarGrid(t, p, { focus })}</div>
</div>`;

// ---------------------------------------------------------------- content
const mapMarkup = (t, p, { shown = false } = {}) => `<section class="egds-map" aria-labelledby="${p}-mt" data-egds-map data-lat="8.9958" data-lng="38.7869" data-zoom="16" data-token-url="" data-no-token="${t.mapNoToken}">
<h3 class="egds-map__title" id="${p}-mt">${t.mapTitle}</h3>
<p class="egds-map__address">${t.mapAddress}</p><p class="egds-map__hours">${t.mapHours}</p>
<div class="egds-map__frame" role="region" aria-label="${t.mapLabel}">${shown ? `<p class="egds-map__empty">${t.mapNoToken}</p>` : `<button class="egds-button egds-button--secondary" type="button" data-map-show>${t.mapShow}</button><p class="egds-map__note">${t.mapNote}</p>`}</div>
</section>`;

const accordionMarkup = (t, p, { open = [], state } = {}) => {
  const items = [[t.acc1, t.acc1Body], [t.acc2, t.acc2Body], [t.acc3, t.acc3Body]];
  return `<div class="egds-accordion" data-egds-accordion data-show="${t.accShowAll}" data-hide="${t.accHideAll}">
<button class="egds-accordion__all" type="button" aria-expanded="${open.length === items.length}" hidden>${open.length === items.length ? t.accHideAll : t.accShowAll}</button>
${items
  .map(
    ([h, b], i) => `<div class="egds-accordion__section"><h3 class="egds-accordion__heading"><button type="button" aria-expanded="${open.includes(i)}" aria-controls="${p}-a${i}"${i === 0 ? st(state) : ''}>${h}</button></h3><div class="egds-accordion__content" id="${p}-a${i}"${open.includes(i) ? '' : ' data-closed'}><p>${b}</p></div></div>`,
  )
  .join('\n')}
</div>`;
};

const taskListMarkup = (t, p, { state } = {}) => {
  const tasks = [
    [t.task1, 'done'], [t.task2, 'done'], [t.task3, 'todo'], [t.task4, 'todo'], [t.task5, 'blocked'],
  ];
  const tag = (s) => (s === 'done' ? `<strong class="egds-tag egds-tag--success">${t.completed}</strong>` : s === 'todo' ? `<strong class="egds-tag egds-tag--info">${t.incomplete}</strong>` : `<span class="egds-task__blocked">${t.cannotStart}</span>`);
  return `<ul class="egds-tasks">${tasks
    .map(
      ([name, s], i) => `<li class="egds-task">${s === 'blocked' ? `<span class="egds-task__name" id="${p}-t${i}">${name}</span>` : `<a class="egds-task__name" href="#" aria-describedby="${p}-s${i}"${i === 2 ? st(state) : ''}>${name}</a>`}<span class="egds-task__status" id="${p}-s${i}">${tag(s)}</span></li>`,
    )
    .join('')}</ul>`;
};

export const EXTRA_COMPONENTS = [
  // Actions
  {
    id: 'exit-this-page', name: 'Exit this page', group: 'Actions', status: 'draft', after: 'button',
    summary: 'Lets someone leave a sensitive service quickly, to a neutral website, with one tap or three presses of Shift.',
    preview: (t) => exitMarkup(t),
    states: [
      { label: 'Hover', html: (t) => exitMarkup(t, { state: 'hover' }) },
      { label: 'Focus', html: (t) => exitMarkup(t, { state: 'focus' }) },
    ],
    policy: {
      use: ['Use on services where someone may be at risk if another person sees the page: domestic violence, abuse, mental health, sexual health.'],
      dont: ['Do not use on ordinary services. It worries people for no reason.'],
      rules: ['Put it at the top of every page of the service, and keep it in view when the page scrolls.', 'Send people to a neutral website that opens fast, and replace the page in the history so Back does not return to the service.', 'Pressing Shift 3 times within 2 seconds does the same.'],
      a11y: ['It is a link styled as a button. Its text says what it does, in the page language.'],
      content: ['Pair it with advice on clearing the browser history, on its own page.'],
    },
  },
  // Navigation
  {
    id: 'header', name: 'Header', group: 'Navigation', status: 'draft', after: 'skip-link',
    summary: 'The top of every page: the institution’s name and logo, the language links and the name of the service.',
    preview: (t) => headerMarkup(t),
    states: [
      { label: 'Menu open on a phone', html: (t, p) => headerMarkup(t, { id: p, open: true }) },
      { label: 'With sign-in', html: (t, p) => headerMarkup(t, { id: p, signIn: true }) },
      { label: 'Section link hover', html: (t, p) => headerMarkup(t, { id: p, open: true, state: 'hover' }) },
      { label: 'Logo focus', html: (t, p) => headerMarkup(t, { id: p, logoState: 'focus' }) },
      { label: 'Without sections', html: (t, p) => headerMarkup(t, { id: p, menu: false }) },
    ],
    policy: {
      use: ['Use on every page of a public website or service.'],
      dont: ['Do not use the national emblem or flag unless your institution is allowed to by law.', 'Do not put a search box, a sign-in and a menu all in the header of a one-page form.', 'Do not hide the language links behind the menu button.'],
      rules: ['The institution’s name links to its home page; the service name links to the start of the service.', 'Language links come first after the name, so a reader finds them before reading anything.', 'Four or five section links at most. On screens narrower than 48rem they fold behind the menu button; wider, they show in a row.', 'Sign-in goes last. With Fayda, the link starts the Fayda sign-in pattern.'],
      a11y: ['Inside `<header>`, after the skip link. The language links and the sections are separate `<nav>`s, each with its own label.', 'The menu button is a `<button>` with `aria-expanded` and `aria-controls`; it keeps its visible word next to the icon.', 'The current section has `aria-current="page"` and a bar under it, not only a colour.'],
      content: ['Write the institution’s name in full in the page language. The service name says what people can do: “Apply for a business licence”.'],
    },
  },
  {
    id: 'service-navigation', name: 'Service navigation', group: 'Navigation', status: 'draft', after: 'header',
    summary: 'The main sections of one service, under the header: up to five links, the current one marked.',
    preview: (t) => serviceNavMarkup(t),
    states: [{ label: 'Hover', html: (t) => serviceNavMarkup(t, { state: 'hover' }) }, { label: 'Focus', html: (t) => serviceNavMarkup(t, { state: 'focus' }) }],
    policy: {
      use: ['Use when a service has a few sections people move between: apply, track, pay.'],
      dont: ['Do not use on a single form. People should go through it step by step.'],
      rules: ['Five links at most. Mark the current section with `aria-current="page"`.', 'On a phone the links wrap onto two lines; they never hide behind a menu button.'],
      a11y: ['A `<nav>` with a label, a list of links. The current section is marked by more than colour: a thick bar under it.'],
      content: ['One or two words each, verbs first: Apply, Track, Pay.'],
    },
  },
  {
    id: 'side-navigation', name: 'Side navigation', group: 'Navigation', status: 'draft', after: 'service-navigation',
    summary: 'A tree of nested pages beside the content: sections open and close, the page you are on is marked.',
    preview: (t) => sideNavMarkup(t, 'cx-sn'),
    states: [
      { label: 'All open', html: (t, p) => sideNavMarkup(t, p, { open: [0, 1, 2] }) },
      { label: 'All closed', html: (t, p) => sideNavMarkup(t, p, { open: [], current: 'overview' }) },
      { label: 'Link focus', html: (t, p) => sideNavMarkup(t, p, { state: 'focus' }) },
    ],
    policy: {
      use: ['Use for guidance with many pages in levels: a section, its pages, their sub-pages.'],
      dont: ['Do not go deeper than three levels. Split the content instead.', 'Do not use in a step-by-step form.'],
      rules: ['Open the branch that holds the current page when the page loads. Keep the others closed.', 'A section has its own page and a separate button that opens its children, so both work.', 'On a phone, put it after the content, not before.'],
      a11y: ['Nested lists in a `<nav>` with a label. Each toggle is a `<button>` with `aria-expanded` and `aria-controls`, and a hidden name: “Show pages in …”.', 'The current page has `aria-current="page"` and a bar, not only a colour.'],
      content: ['Use the page titles as they are, so people recognise them.'],
    },
  },
  {
    id: 'footer', name: 'Footer', group: 'Navigation', status: 'draft', after: 'side-navigation',
    summary: 'The bottom of every page: the required links (accessibility, privacy, contact, terms) and the licence line.',
    preview: (t) => footerMarkup(t),
    policy: {
      use: ['Use on every page.'],
      dont: ['Do not hide the accessibility statement or privacy notice anywhere else. The footer is where people look.'],
      rules: ['Link the accessibility statement, privacy notice, contact page and terms of use. The website standard requires them.', 'Date the copyright line in the Ethiopian calendar, the Gregorian year after it if you need it.'],
      a11y: ['Inside `<footer>`; the links are a `<nav>` with its own label.'],
      content: ['Keep it short. Long lists of links belong on a sitemap page.'],
    },
  },
  // Feedback
  {
    id: 'notification-banner', name: 'Notification banner', group: 'Feedback', status: 'draft', after: 'alert',
    summary: 'Tells people about something that affects the whole service, or confirms that an action worked.',
    preview: (t) => notifMarkup(t, 'cx-nb'),
    states: [{ label: 'Success', html: (t, p) => notifMarkup(t, p, { success: true }) }],
    policy: {
      use: ['Use for news that affects everyone using the service: a closure, a change of fee.', 'Use the success style after an action on the same page worked.'],
      dont: ['Do not use for errors in a form. Use the error summary.', 'Do not show more than one at a time.'],
      rules: ['Put it at the top of the main content, before the h1.', 'The success style takes `role="alert"` so it is read out; the neutral style is a labelled region.'],
      a11y: ['Its title (“Important”, “Success”) is an h2 that labels it.'],
      content: ['One sentence. Link to more detail rather than writing it here.'],
    },
  },
  {
    id: 'phase-banner', name: 'Phase banner', group: 'Feedback', status: 'draft', after: 'notification-banner',
    summary: 'Says a service is new and still being tested, and asks for feedback.',
    preview: (t) => phaseMarkup(t),
    policy: {
      use: ['Use while a service is in alpha or beta.'],
      dont: ['Do not keep it after the service is finished.'],
      rules: ['Put it under the header, before the main content. Link to a feedback form.'],
      a11y: ['The tag is text, not only a colour.'],
      content: ['Say it is new, then ask for feedback in one sentence.'],
    },
  },
  {
    id: 'cookie-banner', name: 'Cookie banner', group: 'Feedback', status: 'draft', after: 'phase-banner',
    summary: 'Asks people to accept or reject cookies that are not essential, and confirms their choice.',
    preview: (t) => cookieMarkup(t, 'cx-ck'),
    states: [{ label: 'Accepted', html: (t, p) => cookieMarkup(t, p, { done: 'accept' }) }, { label: 'Rejected', html: (t, p) => cookieMarkup(t, p, { done: 'reject' }) }],
    policy: {
      use: ['Use only when your service sets cookies that are not essential, such as analytics. With no such cookies, do not show a banner at all.'],
      dont: ['Do not set analytics cookies before people accept.', 'Do not make Accept bigger or brighter than Reject.'],
      rules: ['Put it first in `<body>`, before the skip link, so keyboard users meet it first.', 'Remember the choice for a year, and link to a cookies page where people can change it.'],
      a11y: ['A labelled region. After a choice, the confirmation is a status message and focus moves to it.'],
      content: ['Say which cookies and why, in plain words. Never “We value your privacy”.'],
    },
  },
  {
    id: 'error-message', name: 'Error message', group: 'Feedback', status: 'draft', after: 'error-summary',
    summary: 'Tells people what went wrong with one answer and how to fix it, between the hint and the field.',
    preview: (t) => tinMarkup(t, 'cx-em', { e: true }),
    states: [{ label: 'Before the error', html: (t, p) => tinMarkup(t, p) }],
    policy: {
      use: ['Use when an answer fails validation, together with the error summary at the top of the page.'],
      dont: ['Do not validate while people are still typing.', 'Do not clear what they typed.'],
      rules: ['Put it after the hint and before the field, and add `aria-invalid="true"` and the message id to `aria-describedby`.', 'Use the same words in the error summary.'],
      a11y: ['Start the message with a hidden “Error:” so screen readers say it is an error. The red bar repeats it; colour is never the only signal.'],
      content: ['Say how to fix it: “Enter your TIN in the correct format, like 0012345678”. Not “Invalid input”.'],
    },
  },
  {
    id: 'inset-text', name: 'Inset text', group: 'Feedback', status: 'draft', after: 'warning-text',
    summary: 'Sets a short piece of content apart: a quote, an example or extra information.',
    preview: (t) => `<div class="egds-inset"><p>${t.insetBody}</p></div>`,
    policy: {
      use: ['Use to set apart information people should notice but that is not a warning.'],
      dont: ['Do not use for warnings. Use warning text.', 'Do not use more than once on a page.'],
      rules: ['Keep it to one or two sentences.'],
      a11y: ['It is plain text in a `<div>`; the bar is decoration.'],
      content: ['Write it as part of the page, not as a heading.'],
    },
  },
  {
    id: 'feedback', name: 'Page feedback', group: 'Feedback', status: 'draft', after: 'inset-text',
    summary: 'Asks “Is this page useful?” at the foot of a page, and links to a form to report a problem.',
    preview: (t) => feedbackMarkup(t, 'cx-fb'),
    states: [{ label: 'Button focus', html: (t, p) => feedbackMarkup(t, p, { state: 'focus' }) }, { label: 'Answered', html: (t, p) => feedbackMarkup(t, p, { done: true }) }],
    policy: {
      use: ['Use at the foot of guidance pages, before the footer.'],
      dont: ['Do not ask for personal details in the feedback form.'],
      rules: ['Record the answer with the page address, and nothing that identifies the person.', 'After an answer, replace the question with a thank-you message.'],
      a11y: ['The two buttons are a group labelled by the question. The thank-you is a status message.'],
      content: ['Keep the question as it is, so answers compare across pages.'],
    },
  },
  // Forms
  {
    id: 'fieldset', name: 'Fieldset', group: 'Forms', status: 'draft', after: 'text-input',
    summary: 'Groups related fields under one question, such as the parts of an address.',
    preview: (t) => fieldsetMarkup(t, 'cx-fs'),
    policy: {
      use: ['Use when several fields answer one question: an address, a name, a date.'],
      dont: ['Do not nest fieldsets.'],
      rules: ['When the fieldset is the only question on the page, put the h1 inside the `<legend>`.'],
      a11y: ['Screen readers say the legend before each field, so keep it short.'],
      content: ['Write the legend as a question.'],
    },
  },
  {
    id: 'otp-input', name: 'One-time code', group: 'Forms', status: 'draft', after: 'password',
    summary: 'Confirms a phone number or a sign-in with a 6-digit code sent by SMS, with a way to send a new one.',
    preview: (t) => otpMarkup(t, 'cx-otp', { wait: 30 }),
    states: [
      { label: 'Focus', html: (t, p) => otpMarkup(t, p, { state: 'focus', value: '483' }) },
      { label: 'Wrong code', html: (t, p) => otpMarkup(t, p, { e: 'wrong', value: '483912' }) },
      { label: 'Expired', html: (t, p) => otpMarkup(t, p, { e: 'expired', value: '483912' }) },
      { label: 'New code sent', html: (t, p) => otpMarkup(t, p, { sent: true, wait: 60 }) },
    ],
    policy: {
      use: ['Use to confirm a phone number, or as the second step of a sign-in.'],
      dont: ['Do not split the code into six boxes. One field works with paste, autofill and screen readers.', 'Do not put a time limit on the page itself; let the code expire on the server.'],
      rules: ['Use `autocomplete="one-time-code"` and `inputmode="numeric"`, so phones offer the code from the SMS.', 'Accept spaces and hyphens, and Ethiopic or Latin digits.', 'Let people ask for a new code after 30 seconds, and say which phone number it went to, partly hidden.', 'Lock the code after 5 wrong tries and say what to do next.'],
      a11y: ['The wait before a new code is a polite live region. The resend button stays focusable while it waits and says why it does not work yet.'],
      content: ['Send the SMS in the language of the page, with the service name and “Do not share this code”.'],
    },
  },
  {
    id: 'fayda-sign-in', name: 'Sign in with Fayda', group: 'Forms', status: 'draft', after: 'fayda-id',
    summary: 'Sends people to Fayda to prove who they are, says what the service will receive, and handles their return.',
    preview: (t) => faydaMarkup(t, 'cx-fy'),
    states: [
      { label: 'Focus', html: (t, p) => faydaMarkup(t, p, { state: 'focus' }) },
      { label: 'Going to Fayda', html: (t, p) => faydaMarkup(t, p, { loading: true }) },
      { label: 'Came back cancelled', html: (t, p) => faydaMarkup(t, p, { cancelled: true }) },
    ],
    policy: {
      use: ['Use when a service must know who someone is, and your institution is registered as a relying party with the National ID Program.'],
      dont: ['Do not use Fayda’s logo or colours unless the National ID Program gives you its brand files.', 'Do not ask for more than the service needs. Each item you request is listed on this page.'],
      rules: ['Fayda sign-in uses OpenID Connect. Redirect with the authorization-code flow and PKCE, and check `state` and `nonce` when people return.', 'List what the service will receive before people leave, in the same words as your consent request.', 'Always offer another way to prove identity, for people without a Fayda number.'],
      a11y: ['It is a link: it leaves the service. While it redirects it says so, and it cannot be pressed twice.'],
      content: ['Say “Fayda” in the page language and script: ፋይዳ in Amharic and Tigrinya.'],
    },
  },
  {
    id: 'date-picker', name: 'Ethiopian date picker', group: 'Forms', status: 'draft', after: 'ethiopian-date-input',
    summary: 'A calendar in the Ethiopian calendar, 13 months with Pagume, the Gregorian day small under each date, for choosing a near date.',
    preview: (t) => datePickerMarkup(t, 'cx-dp', { open: true }),
    states: [
      { label: 'Closed, with a date', html: (t, p) => datePickerMarkup(t, p, { value: `${t.dpMonths[3]} 27 2019` }) },
      { label: 'Day focus', html: (t, p) => datePickerMarkup(t, p, { open: true, focus: 12 }) },
      { label: 'Error', html: (t, p) => datePickerMarkup(t, p, { e: t.dpErr, value: '31/13/2019' }) },
    ],
    policy: {
      use: ['Use for dates close to today that people pick from a calendar: an appointment, a delivery, a start date.'],
      dont: ['Do not use for dates people know, such as a date of birth. Use the Ethiopian date input.', 'Do not make the calendar the only way in: people can always type the date.'],
      rules: ['Show the Ethiopian calendar first, 13 months, Pagume with 5 days or 6 in a leap year. Show the Gregorian day under each date and the full Gregorian date under the field.', 'Weeks start on Monday. Today is marked; days that cannot be chosen are disabled and say why.', 'Arrow keys move by day and week, Page Up and Page Down by month, Home and End to the week’s ends, Escape closes and returns focus to the button.'],
      a11y: ['The days are buttons in a table; each has a full name: “Monday 27 Tahsas 2019”. Only the chosen day is in the tab order.', 'The month title is a polite live region, so moving month is announced.'],
      content: ['Month names in the page language: ታኅሣሥ in Amharic, Tahsas in English.'],
    },
    credit: 'The calendar with the Gregorian day under each Ethiopian date follows ethiopian-datepicker-shadcn by Henaorth16 (MIT).',
  },
  // Content
  {
    id: 'accordion', name: 'Accordion', group: 'Content', status: 'draft', after: 'details',
    summary: 'Lets people show and hide sections of related content, one or all at once.',
    preview: (t) => accordionMarkup(t, 'cx-ac'),
    states: [
      { label: 'One open', html: (t, p) => accordionMarkup(t, p, { open: [1] }) },
      { label: 'Heading focus', html: (t, p) => accordionMarkup(t, p, { state: 'focus' }) },
      { label: 'All open', html: (t, p) => accordionMarkup(t, p, { open: [0, 1, 2] }) },
    ],
    policy: {
      use: ['Use when people need only some sections of a long page, and the headings tell them which.'],
      dont: ['Do not use for content everyone needs. Show it.', 'Do not use for a single section. Use details.'],
      rules: ['Each heading is a real heading with a button inside it. Content stays visible when scripts do not run.', 'Offer “Show all sections”.'],
      a11y: ['Buttons with `aria-expanded` and `aria-controls`. Browser find opens a closed section.'],
      content: ['Headings that say what is inside, not “More information”.'],
    },
  },
  {
    id: 'task-list', name: 'Task list', group: 'Content', status: 'draft', after: 'summary-list',
    summary: 'Shows the tasks of a long application, their status, and which one to do next.',
    preview: (t) => taskListMarkup(t, 'cx-tl'),
    states: [{ label: 'Task hover', html: (t, p) => taskListMarkup(t, p, { state: 'hover' }) }, { label: 'Task focus', html: (t, p) => taskListMarkup(t, p, { state: 'focus' }) }],
    policy: {
      use: ['Use for applications with several parts that people may do in any order, over more than one visit.'],
      dont: ['Do not use for a short form. Use one question per page.'],
      rules: ['Each task links to its first page. A task that cannot start yet is plain text and says why.', 'Statuses: Completed, Incomplete, Cannot start yet. Use the same words everywhere.'],
      a11y: ['The status is read with the task name (`aria-describedby`). The whole row is the target for a pointer.'],
      content: ['Task names are nouns people recognise: Your details, Business details.'],
    },
  },
  {
    id: 'location-map', name: 'Location map', group: 'Content', status: 'draft', after: 'task-list',
    summary: 'The address and opening hours of an office, with a map from Gebeta Maps that loads only when people ask for it.',
    preview: (t) => mapMarkup(t, 'cx-map'),
    states: [{ label: 'Map requested, no token', html: (t, p) => mapMarkup(t, p, { shown: true }) }],
    policy: {
      use: ['Use on contact and office pages, beside the written address.'],
      dont: ['Do not show the map without the written address. The address is the content; the map helps.', 'Do not load the map before people ask: it sends their IP address to the map provider.'],
      rules: ['Use Gebeta Maps (gebeta.app), the Ethiopian map provider, with your institution’s own account. Request a short-lived access token from your server; never put a key in the page.', 'Write the address as people say it: street, district, sub-city, city.', 'Link to directions in the same provider when you can.'],
      a11y: ['The map is a labelled region and never the only way to find the office. The button that loads it says what happens.'],
      content: ['Say what the map shares, in one sentence, next to the button.'],
    },
    credit: 'Maps by Gebeta Maps (gebeta.app). Check Gebeta’s terms for the attribution your service must show.',
  },
];
