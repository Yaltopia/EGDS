// SPDX-License-Identifier: MIT
// Ethiopian <-> Gregorian conversion through fixed day numbers (RD, day 1 = 1 January, year 1).
// Ethiopian year 1, Meskerem 1 is RD 2796. Months 1-12 have 30 days; Pagume (13) has 5, or 6 when
// the Ethiopian year leaves 3 when divided by 4 (the year before a Gregorian leap year).
// The same maths as scripts/site/calendar.mjs, which the website uses.

/** A date in the Ethiopian calendar. Months are 1 (Meskerem) to 13 (Pagume). */
export interface EthiopianDate {
  year: number;
  month: number;
  day: number;
}

const EPOCH = 2796;
const RD_UNIX = 719163; // RD of 1970-01-01

export const ETHIOPIAN_MONTHS_AM = [
  'መስከረም',
  'ጥቅምት',
  'ኅዳር',
  'ታኅሣሥ',
  'ጥር',
  'የካቲት',
  'መጋቢት',
  'ሚያዝያ',
  'ግንቦት',
  'ሰኔ',
  'ሐምሌ',
  'ነሐሴ',
  'ጳጉሜ',
];
export const ETHIOPIAN_MONTHS_EN = [
  'Meskerem',
  'Tikimt',
  'Hidar',
  'Tahsas',
  'Tir',
  'Yekatit',
  'Megabit',
  'Miyazya',
  'Ginbot',
  'Sene',
  'Hamle',
  'Nehase',
  'Pagume',
];

const ethToRd = (y: number, m: number, d: number) =>
  EPOCH - 1 + 365 * (y - 1) + Math.floor(y / 4) + 30 * (m - 1) + d;

function rdToEth(rd: number): EthiopianDate {
  const y = Math.floor((4 * (rd - EPOCH) + 1463) / 1461);
  const m = Math.floor((rd - ethToRd(y, 1, 1)) / 30) + 1;
  return { year: y, month: m, day: rd + 1 - ethToRd(y, m, 1) };
}

/** Days in an Ethiopian month: 30, or 5 or 6 for Pagume. */
export const daysInEthiopianMonth = (year: number, month: number) =>
  month < 13 ? 30 : year % 4 === 3 ? 6 : 5;

/** True when the date exists (Pagume 6 only in a leap year). */
export const isValidEthiopianDate = ({ year, month, day }: EthiopianDate) =>
  Number.isInteger(year) &&
  Number.isInteger(month) &&
  Number.isInteger(day) &&
  month >= 1 &&
  month <= 13 &&
  day >= 1 &&
  day <= daysInEthiopianMonth(year, month);

/** The Gregorian date, as a Date at midnight UTC. */
export const toGregorian = ({ year, month, day }: EthiopianDate) =>
  new Date((ethToRd(year, month, day) - RD_UNIX) * 864e5);

/** The Ethiopian date of a Date, read in local time. */
export const toEthiopian = (date: Date): EthiopianDate =>
  rdToEth(
    Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5) + RD_UNIX,
  );

/** Moves a date by whole months, keeping the day when it exists (Pagume shortens it). */
export function addEthiopianMonths({ year, month, day }: EthiopianDate, by: number): EthiopianDate {
  let m = month + by;
  let y = year;
  while (m < 1) {
    m += 13;
    y--;
  }
  while (m > 13) {
    m -= 13;
    y++;
  }
  return { year: y, month: m, day: Math.min(day, daysInEthiopianMonth(y, m)) };
}

/** Moves a date by days, across months and years. */
export const addEthiopianDays = (date: EthiopianDate, by: number): EthiopianDate =>
  rdToEth(ethToRd(date.year, date.month, date.day) + by);

/** 0 = Monday … 6 = Sunday. */
export const ethiopianWeekday = (date: EthiopianDate) => (toGregorian(date).getUTCDay() + 6) % 7;

export const sameEthiopianDate = (a?: EthiopianDate | null, b?: EthiopianDate | null) =>
  !!a && !!b && a.year === b.year && a.month === b.month && a.day === b.day;

export const compareEthiopianDates = (a: EthiopianDate, b: EthiopianDate) =>
  ethToRd(a.year, a.month, a.day) - ethToRd(b.year, b.month, b.day);
