// SPDX-License-Identifier: MIT
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  EthiopianDatePicker,
  ETHIOPIAN_MONTHS_EN,
  Heading,
  Link,
  List,
  Text,
  addEthiopianDays,
  daysInEthiopianMonth,
  isValidEthiopianDate,
  toEthiopian,
  toGregorian,
} from '../src/index.js';
import { expectNoA11yViolations } from './axe.js';

const iso = (d: Date) => d.toISOString().slice(0, 10);

describe('Ethiopian calendar', () => {
  it.each([
    [{ year: 2016, month: 1, day: 1 }, '2023-09-12'], // Enkutatash after a 6-day Pagume
    [{ year: 2017, month: 1, day: 1 }, '2024-09-11'],
    [{ year: 2017, month: 4, day: 29 }, '2025-01-07'], // Genna
    [{ year: 2015, month: 13, day: 6 }, '2023-09-11'], // Pagume 6 in a leap year
    [{ year: 2019, month: 4, day: 27 }, '2027-01-05'],
  ])('converts %o to %s and back', (eth, gregorian) => {
    expect(iso(toGregorian(eth))).toBe(gregorian);
    const [y = 0, m = 1, d = 1] = gregorian.split('-').map(Number);
    expect(toEthiopian(new Date(y, m - 1, d))).toEqual(eth);
  });

  it('gives Pagume 6 days only in the year before a Gregorian leap year', () => {
    expect(daysInEthiopianMonth(2015, 13)).toBe(6);
    expect(daysInEthiopianMonth(2016, 13)).toBe(5);
    expect(isValidEthiopianDate({ year: 2016, month: 13, day: 6 })).toBe(false);
    expect(addEthiopianDays({ year: 2016, month: 13, day: 5 }, 1)).toEqual({
      year: 2017,
      month: 1,
      day: 1,
    });
  });
});

describe('Typography', () => {
  it('keeps the outline level apart from the visual size', async () => {
    const { container } = render(
      <main>
        <Heading level={1} caption="ደረጃ 2 ከ 4">
          የንግድ ፈቃድ ማመልከቻ
        </Heading>
        <Text variant="lead">EGDS components for Ethiopian public websites.</Text>
        <Heading level={2} size="sm">
          Documents
        </Heading>
        <List variant="number">
          <li>Kebele ID</li>
          <li>TIN certificate</li>
        </List>
        <Link href="https://example.org" external>
          Rules
        </Link>
      </main>,
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ደረጃ 2 ከ 4የንግድ ፈቃድ ማመልከቻ');
    expect(screen.getByRole('heading', { level: 2 })).toHaveClass('egds-heading--sm');
    expect(screen.getByRole('link', { name: /Rules\s+\(opens in a new tab\)/ })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
    await expectNoA11yViolations(container);
  });
});

describe('EthiopianDatePicker', () => {
  const today = { year: 2019, month: 4, day: 3 };

  it('opens on today, moves by keyboard and returns both calendars', async () => {
    const onChange = vi.fn();
    render(
      <EthiopianDatePicker
        label="Date of appointment"
        monthNames={ETHIOPIAN_MONTHS_EN}
        today={today}
        onChange={onChange}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'ቀን ይምረጡ' }));
    expect(screen.getByRole('heading', { name: 'Tahsas 2019' })).toBeInTheDocument();
    expect(document.activeElement).toHaveAccessibleName('ቅዳሜ 3 Tahsas 2019');
    await userEvent.keyboard('{ArrowDown}{ArrowRight}');
    expect(document.activeElement).toHaveAccessibleName('እሑድ 11 Tahsas 2019');
    await userEvent.keyboard('{PageDown}');
    expect(screen.getByRole('heading', { name: 'Tir 2019' })).toBeInTheDocument();
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledWith(
      { year: 2019, month: 5, day: 11 },
      new Date(Date.UTC(2027, 0, 19)),
    );
    expect(screen.getByLabelText('Date of appointment')).toHaveValue('Tir 11 2019');
    expect(document.activeElement).toHaveAccessibleName('ቀን ይምረጡ');
  });

  it('closes on Escape and has no accessibility violations while open', async () => {
    const { container } = render(
      <EthiopianDatePicker label="Date" hint="For example, Tahsas 27 2019" today={today} />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'ቀን ይምረጡ' }));
    await expectNoA11yViolations(container);
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'ቀን ይምረጡ' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('skips days that cannot be chosen', async () => {
    const onChange = vi.fn();
    render(
      <EthiopianDatePicker
        label="Date"
        today={today}
        isDateDisabled={(d) => d.day === 5}
        onChange={onChange}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'ቀን ይምረጡ' }));
    const off = screen.getByRole('button', { name: /^ሰኞ 5 / });
    expect(off).toBeDisabled();
  });
});
