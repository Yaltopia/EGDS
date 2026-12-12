// Synced from scripts/site/calendar.mjs by scripts/site/build-components.mjs. Do not edit.
// SPDX-License-Identifier: MIT
// Ethiopian <-> Gregorian conversion through fixed day numbers (RD, day 1 = 1 January, year 1).
// Ethiopian year 1, Meskerem 1 is RD 2796. Months 1-12 have 30 days; Pagume (13) has 5, or 6 when
// the Ethiopian year is divisible by 4 by remainder 3 (the year before a Gregorian leap year).

const EPOCH = 2796;
const RD_UNIX = 719163; // RD of 1970-01-01

export const MONTHS_AM = [
  'መስከረም', 'ጥቅምት', 'ኅዳር', 'ታኅሣሥ', 'ጥር', 'የካቲት', 'መጋቢት',
  'ሚያዝያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜ',
];

export const ethToRd = (y, m, d) => EPOCH - 1 + 365 * (y - 1) + Math.floor(y / 4) + 30 * (m - 1) + d;

export function rdToEth(rd) {
  const y = Math.floor((4 * (rd - EPOCH) + 1463) / 1461);
  const m = Math.floor((rd - ethToRd(y, 1, 1)) / 30) + 1;
  return { year: y, month: m, day: rd + 1 - ethToRd(y, m, 1) };
}

export const daysInEthMonth = (y, m) => (m < 13 ? 30 : y % 4 === 3 ? 6 : 5);

export const rdToDate = (rd) => new Date((rd - RD_UNIX) * 864e5);
export const dateToRd = (date) =>
  Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5) + RD_UNIX;

export const ethToGregorian = (y, m, d) => rdToDate(ethToRd(y, m, d));
export const gregorianToEth = (date) => rdToEth(dateToRd(date));

/** "ታኅሣሥ 3 ቀን 2019 ዓ.ም." */
export const formatEth = ({ year, month, day }) => `${MONTHS_AM[month - 1]} ${day} ቀን ${year} ዓ.ም.`;

/** Gregorian date in the page language, falling back to English. */
export function formatGregorian(date, lang = globalThis.document?.documentElement.lang ?? 'en') {
  const opts = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC', calendar: 'gregory' };
  try {
    return new Intl.DateTimeFormat(lang === 'aa' ? 'en' : lang, opts).format(date);
  } catch {
    return new Intl.DateTimeFormat('en', opts).format(date);
  }
}
