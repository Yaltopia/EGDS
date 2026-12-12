// SPDX-License-Identifier: MIT
// The calendar with the Gregorian day under each Ethiopian date follows ethiopian-datepicker-shadcn
// by Henaorth16 (MIT, https://github.com/henaorth16/ethiopian-datepicker-shadcn). This is a new
// implementation: no code is copied, and it adds keyboard support, a grid with full day names,
// Pagume and leap years, and a typed date field. See NOTICE.
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import {
  ETHIOPIAN_MONTHS_AM,
  addEthiopianDays,
  addEthiopianMonths,
  daysInEthiopianMonth,
  ethiopianWeekday,
  sameEthiopianDate,
  toEthiopian,
  toGregorian,
  type EthiopianDate,
} from '../../lib/ethiopian-calendar.js';

export interface EthiopianDatePickerLabels {
  choose: string;
  close: string;
  today: string;
  previousMonth: string;
  nextMonth: string;
  gregorian: string;
  /** Monday first, short names for the column heads. */
  weekdaysShort: string[];
  /** Monday first, full names for each day's accessible name. */
  weekdaysLong: string[];
}

export const AMHARIC_LABELS: EthiopianDatePickerLabels = {
  choose: 'ቀን ይምረጡ',
  close: 'ዝጋ',
  today: 'ዛሬ',
  previousMonth: 'ያለፈው ወር',
  nextMonth: 'የሚቀጥለው ወር',
  gregorian: 'በጎርጎርዮስ አቆጣጠር',
  weekdaysShort: ['ሰኞ', 'ማክ', 'ረቡ', 'ሐሙ', 'ዓር', 'ቅዳ', 'እሑ'],
  weekdaysLong: ['ሰኞ', 'ማክሰኞ', 'ረቡዕ', 'ሐሙስ', 'ዓርብ', 'ቅዳሜ', 'እሑድ'],
};

export interface EthiopianDatePickerProps {
  /** The visible label of the field. */
  label: ReactNode;
  /** Help under the label, such as an example date. */
  hint?: ReactNode;
  /** An error message; marks the field invalid. */
  error?: ReactNode;
  /** The chosen date (controlled). */
  value?: EthiopianDate | null;
  /** The first chosen date (uncontrolled). */
  defaultValue?: EthiopianDate | null;
  /** Called with the Ethiopian date and the same day in the Gregorian calendar. */
  onChange?: (value: EthiopianDate, gregorian: Date) => void;
  /** Days that cannot be chosen, such as weekends or past days. */
  isDateDisabled?: (date: EthiopianDate) => boolean;
  /** The 13 month names in the page language. Defaults to Amharic. */
  monthNames?: string[];
  labels?: EthiopianDatePickerLabels;
  /** Formats the Gregorian date shown under the field. */
  formatGregorian?: (date: Date) => string;
  /** The date the calendar treats as today (tests, other time zones). */
  today?: EthiopianDate;
  id?: string;
  name?: string;
}

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const defaultGregorian = (d: Date) =>
  new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);

/**
 * A date field with a calendar in the Ethiopian calendar: 13 months, Pagume with 5 or 6 days,
 * weeks from Monday, the Gregorian day small under each date. The field can always be typed in.
 */
export function EthiopianDatePicker({
  label,
  hint,
  error,
  value,
  defaultValue = null,
  onChange,
  isDateDisabled,
  monthNames = ETHIOPIAN_MONTHS_AM,
  labels = AMHARIC_LABELS,
  formatGregorian = defaultGregorian,
  today: todayProp,
  id: idProp,
  name,
}: EthiopianDatePickerProps) {
  const auto = useId();
  const id = idProp ?? `egds-dp-${auto.replace(/:/g, '')}`;
  const [inner, setInner] = useState<EthiopianDate | null>(defaultValue);
  const selected = value !== undefined ? value : inner;
  const today = useMemo(() => todayProp ?? toEthiopian(new Date()), [todayProp]);
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState<EthiopianDate>(selected ?? today);
  const grid = useRef<HTMLTableElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const moved = useRef(false);

  const format = (d: EthiopianDate) => `${monthNames[d.month - 1]} ${d.day} ${d.year}`;
  // null shows the chosen date; a string is what the person is typing
  const [draft, setDraft] = useState<string | null>(null);
  const text = draft ?? (selected ? format(selected) : '');
  useEffect(() => {
    if (open && moved.current)
      grid.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
    moved.current = false;
  }, [open, focus]);

  const choose = (d: EthiopianDate) => {
    if (isDateDisabled?.(d)) return;
    if (value === undefined) setInner(d);
    setDraft(null);
    onChange?.(d, toGregorian(d));
    setOpen(false);
    toggle.current?.focus();
  };
  const openCalendar = () => {
    setFocus(selected ?? today);
    moved.current = true;
    setOpen(true);
  };
  const move = (d: EthiopianDate) => {
    moved.current = true;
    setFocus(d);
  };

  const onGridKey = (e: KeyboardEvent) => {
    const step: Record<string, () => EthiopianDate> = {
      ArrowLeft: () => addEthiopianDays(focus, -1),
      ArrowRight: () => addEthiopianDays(focus, 1),
      ArrowUp: () => addEthiopianDays(focus, -7),
      ArrowDown: () => addEthiopianDays(focus, 7),
      PageUp: () => addEthiopianMonths(focus, -1),
      PageDown: () => addEthiopianMonths(focus, 1),
      Home: () => addEthiopianDays(focus, -ethiopianWeekday(focus)),
      End: () => addEthiopianDays(focus, 6 - ethiopianWeekday(focus)),
    };
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      toggle.current?.focus();
      return;
    }
    const next = step[e.key];
    if (!next) return;
    e.preventDefault();
    move(next());
  };

  const { year, month } = focus;
  const days = daysInEthiopianMonth(year, month);
  const lead = ethiopianWeekday({ year, month, day: 1 });
  const cells: Array<number | null> = [
    ...Array<null>(lead).fill(null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);
  const rows: Array<Array<number | null>> = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));

  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const gregId = `${id}-greg`;
  const titleId = `${id}-title`;
  const calId = `${id}-calendar`;

  return (
    <div
      className={['egds-field', 'egds-datepicker', error ? 'egds-field--error' : '']
        .filter(Boolean)
        .join(' ')}
    >
      <label className="egds-label" htmlFor={id}>
        {label}
      </label>
      {hint ? (
        <p className="egds-hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="egds-error-message" id={errorId}>
          <span className="egds-visually-hidden">Error: </span>
          {error}
        </p>
      ) : null}
      <div className="egds-datepicker__row">
        <input
          className="egds-input egds-input--w16"
          id={id}
          name={name}
          autoComplete="off"
          value={text}
          onChange={(e) => setDraft(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={[hintId, gregId, errorId].filter(Boolean).join(' ')}
        />
        <button
          ref={toggle}
          type="button"
          className="egds-button egds-button--secondary egds-datepicker__open"
          aria-expanded={open}
          aria-controls={calId}
          onClick={() => (open ? setOpen(false) : openCalendar())}
        >
          {labels.choose}
        </button>
      </div>
      <p className="egds-datepicker__greg" id={gregId} aria-live="polite">
        {selected ? (
          <>
            {labels.gregorian}: <b>{formatGregorian(toGregorian(selected))}</b>
          </>
        ) : null}
      </p>
      <div id={calId} className="egds-datepicker__pop" hidden={!open}>
        {open ? (
          <div className="egds-cal" role="dialog" aria-modal="false" aria-labelledby={titleId}>
            <div className="egds-cal__head">
              <button
                type="button"
                className="egds-cal__nav"
                aria-label={labels.previousMonth}
                onClick={() => setFocus(addEthiopianMonths(focus, -1))}
              >
                ‹
              </button>
              <h3 className="egds-cal__title" id={titleId} aria-live="polite">
                {monthNames[month - 1]} {year}
              </h3>
              <button
                type="button"
                className="egds-cal__nav"
                aria-label={labels.nextMonth}
                onClick={() => setFocus(addEthiopianMonths(focus, 1))}
              >
                ›
              </button>
            </div>
            <table className="egds-cal__grid" aria-labelledby={titleId} ref={grid}>
              <thead>
                <tr>
                  {labels.weekdaysShort.map((w, i) => (
                    <th key={w} scope="col" abbr={labels.weekdaysLong[i]}>
                      {w}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((d, ci) => {
                      if (!d) return <td key={ci} />;
                      const date = { year, month, day: d };
                      const g = toGregorian(date);
                      const disabled = isDateDisabled?.(date) ?? false;
                      return (
                        <td key={ci}>
                          <button
                            type="button"
                            className={[
                              'egds-cal__day',
                              sameEthiopianDate(date, today) ? 'egds-cal__day--today' : '',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                            tabIndex={d === focus.day ? 0 : -1}
                            aria-label={`${labels.weekdaysLong[ci]} ${d} ${monthNames[month - 1]} ${year}`}
                            aria-pressed={sameEthiopianDate(date, selected) ? true : undefined}
                            aria-current={sameEthiopianDate(date, today) ? 'date' : undefined}
                            disabled={disabled}
                            onClick={() => choose(date)}
                            onKeyDown={onGridKey}
                            onFocus={() => d !== focus.day && setFocus(date)}
                          >
                            <span className="egds-cal__eth" aria-hidden="true">
                              {d}
                            </span>
                            <span className="egds-cal__greg" aria-hidden="true">
                              {g.getUTCDate() === 1 || d === 1
                                ? `${MON[g.getUTCMonth()]} ${g.getUTCDate()}`
                                : g.getUTCDate()}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="egds-cal__foot">
              <button
                type="button"
                className="egds-button egds-button--secondary"
                onClick={() => move(today)}
              >
                {labels.today}
              </button>
              <button
                type="button"
                className="egds-button egds-button--secondary"
                onClick={() => {
                  setOpen(false);
                  toggle.current?.focus();
                }}
              >
                {labels.close}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
