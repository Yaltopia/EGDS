// SPDX-License-Identifier: MIT
// Turns the home page's bento cards into working demos (language switcher, Ethiopian date input,
// public-service banner) and powers every [data-egds-date] field. Without JavaScript the cards stay
// as static pictures and are hidden from assistive technology, as before.
import {
  MONTHS_AM, daysInEthMonth, ethToGregorian, gregorianToEth, formatEth, formatGregorian,
} from './egds-calendar.js';

const pageLang = document.documentElement.lang || 'en';
const TRY = { en: 'Try it', am: 'ይሞክሩ', om: 'Yaali', ti: 'ፈትኑ', so: 'Isku day', aa: 'Try it' };
const GC_YEAR = { am: 'እ.ኤ.አ.', ti: 'ዓ.ፈ.', en: 'Year', om: 'Bara', so: 'Sanad', aa: 'Year' };

const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  for (const k of kids) n.append(k);
  return n;
};
const markLive = (card) => {
  const panel = card.closest('.panel');
  if (!panel || panel.querySelector('.eg-try')) return;
  panel.classList.add('is-live');
  const tag = el('span', { className: 'eg-try', textContent: TRY[pageLang] ?? TRY.en });
  tag.setAttribute('aria-hidden', 'true');
  panel.append(tag);
};

// ---------------------------------------------------------------- [data-egds-date]: Ethiopian date fields
export function enhanceDateInputs(scope = document) {
  for (const set of scope.querySelectorAll('[data-egds-date]')) {
    if (set.dataset.enhanced) continue;
    set.dataset.enhanced = '1';
    const [day, month, year] = ['day', 'month', 'year'].map((k) => set.querySelector(`[name$="${k}"]`));
    const out = set.querySelector('[data-egds-date-out]');
    const update = () => {
      const d = Number(day.value), m = Number(month.value), y = Number(year.value);
      if (!d || !y || y < 1900 || y > 2100) { out.textContent = ''; out.classList.remove('egds-date__out--error'); return; }
      const max = daysInEthMonth(y, m);
      if (d > max) {
        out.textContent = `${MONTHS_AM[m - 1]} ${y} has ${max} days.`;
        out.classList.add('egds-date__out--error');
        return;
      }
      out.classList.remove('egds-date__out--error');
      out.replaceChildren('Gregorian: ', el('b', { textContent: formatGregorian(ethToGregorian(y, m, d), 'en') }));
    };
    for (const f of [day, month, year]) f.addEventListener('input', update);
    update();
  }
}

// ---------------------------------------------------------------- home: language switcher card
function languageCard(card) {
  const now = card.querySelector('.eg-langs__now');
  const items = [...card.querySelectorAll('li')];
  if (!now || !items.length) return;
  card.removeAttribute('aria-hidden');
  card.setAttribute('role', 'group');
  card.setAttribute('aria-label', card.querySelector('.eg-langs__head span')?.textContent ?? 'Language');
  const buttons = items.map((li) => {
    const name = li.querySelector('span');
    const b = el('button', { type: 'button', className: 'eg-langs__btn' });
    b.setAttribute('aria-pressed', String(li.classList.contains('is-on')));
    b.append(...li.childNodes);
    li.replaceChildren(b);
    b.addEventListener('click', () => {
      for (const o of items) o.classList.toggle('is-on', o === li);
      for (const o of buttons) o.setAttribute('aria-pressed', String(o === b));
      now.textContent = name.textContent;
      now.lang = name.lang;
      now.classList.remove('is-flash'); void now.offsetWidth; now.classList.add('is-flash');
    });
    return b;
  });
  buttons.forEach((b, i) =>
    b.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (step) { e.preventDefault(); buttons[(i + step + buttons.length) % buttons.length].focus(); }
    }),
  );
  markLive(card);
}

// ---------------------------------------------------------------- home: Ethiopian / Gregorian date card
function dateCard(card) {
  const cells = [...card.querySelectorAll('.eg-date__fields > span')];
  const outs = card.querySelectorAll('.eg-date__out span');
  const switches = [...card.querySelectorAll('.eg-date__switch span')];
  if (cells.length !== 3 || outs.length !== 2 || switches.length !== 2) return;
  card.removeAttribute('aria-hidden');
  card.setAttribute('role', 'group');
  card.setAttribute('aria-label', card.querySelector('.eg-date__label')?.textContent ?? 'Date');

  const uid = Math.random().toString(36).slice(2, 7);
  const labels = cells.map((c) => c.querySelector('small'));
  const yearLabelEth = labels[2].textContent;
  const day = el('input', { id: `egd-d-${uid}`, inputMode: 'numeric', autocomplete: 'off', className: 'eg-date__in', maxLength: 2 });
  const month = el('select', { id: `egd-m-${uid}`, className: 'eg-date__in' });
  const year = el('input', { id: `egd-y-${uid}`, inputMode: 'numeric', autocomplete: 'off', className: 'eg-date__in', maxLength: 4 });
  [day, month, year].forEach((input, i) => {
    const label = el('label', { htmlFor: input.id, textContent: labels[i].textContent });
    label.lang = labels[i].lang || 'am';
    cells[i].replaceChildren(label, input);
  });
  outs.forEach((o) => o.setAttribute('aria-live', 'polite'));

  let mode = 'eth';
  let current = { year: 2019, month: 4, day: 3 }; // as printed on the card
  const gMonths = Array.from({ length: 12 }, (_, i) =>
    new Intl.DateTimeFormat(pageLang === 'aa' ? 'en' : pageLang, { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, i, 1))),
  );

  const fill = () => {
    const opts = mode === 'eth' ? MONTHS_AM : gMonths;
    month.replaceChildren(...opts.map((m, i) => el('option', { value: String(i + 1), textContent: m })));
    month.lang = mode === 'eth' ? 'am' : pageLang;
    if (mode === 'eth') {
      day.value = current.day; month.value = current.month; year.value = current.year;
      cells[2].querySelector('label').textContent = yearLabelEth;
    } else {
      const g = ethToGregorian(current.year, current.month, current.day);
      day.value = g.getUTCDate(); month.value = g.getUTCMonth() + 1; year.value = g.getUTCFullYear();
      cells[2].querySelector('label').textContent = GC_YEAR[pageLang] ?? GC_YEAR.en;
    }
    render();
  };
  const render = () => {
    const d = Number(day.value), m = Number(month.value), y = Number(year.value);
    let valid = d >= 1 && y >= 1900 && y <= 2100;
    if (valid && mode === 'eth') valid = d <= daysInEthMonth(y, m);
    if (valid && mode === 'gre') valid = d <= new Date(Date.UTC(y, m, 0)).getUTCDate();
    card.classList.toggle('is-invalid', !valid);
    if (!valid) { outs[1].textContent = '—'; return; }
    if (mode === 'eth') current = { year: y, month: m, day: d };
    else current = gregorianToEth(new Date(y, m - 1, d));
    const g = ethToGregorian(current.year, current.month, current.day);
    outs[0].textContent = formatEth(current);
    outs[0].lang = 'am';
    outs[1].textContent = formatGregorian(g);
    card.classList.remove('is-flash'); void card.offsetWidth; card.classList.add('is-flash');
  };
  for (const f of [day, month, year]) f.addEventListener('input', render);

  const group = card.querySelector('.eg-date__switch');
  group.setAttribute('role', 'group');
  switches.forEach((s, i) => {
    const b = el('button', { type: 'button', textContent: s.textContent, className: s.className });
    b.setAttribute('aria-pressed', String(i === 0));
    s.replaceWith(b);
    b.addEventListener('click', () => {
      mode = i === 0 ? 'eth' : 'gre';
      for (const o of group.querySelectorAll('button')) {
        const on = o === b;
        o.setAttribute('aria-pressed', String(on));
        o.classList.toggle('is-on', on);
      }
      fill();
    });
  });
  fill();
  markLive(card);
}

// ---------------------------------------------------------------- home: public-service banner card
function bannerCard(card) {
  const how = card.querySelector('.eg-banner__row u');
  const open = card.querySelector('.eg-banner__open');
  if (!how || !open) return;
  card.removeAttribute('aria-hidden');
  const id = `egb-${Math.random().toString(36).slice(2, 7)}`;
  open.id = id;
  const b = el('button', { type: 'button', className: 'eg-banner__how', textContent: how.textContent });
  b.setAttribute('aria-expanded', 'false');
  b.setAttribute('aria-controls', id);
  how.replaceWith(b);
  const wrap = el('div', { className: 'eg-banner__collapse' });
  open.replaceWith(wrap);
  wrap.append(open);
  b.addEventListener('click', () => {
    const on = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(on));
    card.classList.toggle('is-open', on);
  });
  markLive(card);
}

// ---------------------------------------------------------------- home: page-weight card, load time by network
// Nominal downlink speeds, stated on the card; the time is weight / speed, nothing else.
const NETS = [
  { id: '2G', kbps: 200, note: 'EDGE ≈ 0.2 Mbit/s' },
  { id: '3G', kbps: 1000, note: '3G ≈ 1 Mbit/s' },
  { id: '4G', kbps: 10000, note: '4G ≈ 10 Mbit/s' },
];
function weightCard(card) {
  const kb = Number(card.dataset.to);
  const chart = card.querySelector('.ui-stat__chart');
  if (!kb || !chart || card.querySelector('.eg-net')) return;
  const out = el('output', { className: 'eg-net__time' });
  const note = el('span', { className: 'eg-net__note' });
  const group = el('div', { className: 'eg-net__seg' });
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', 'Network');
  const pick = (n, b) => {
    for (const o of group.children) o.setAttribute('aria-pressed', String(o === b));
    const secs = (kb * 8) / n.kbps;
    out.textContent = `≈ ${secs < 1 ? secs.toFixed(2) : secs.toFixed(1)} s`;
    note.textContent = `${kb} KB · ${n.note}`;
    out.classList.remove('is-flash'); void out.offsetWidth; out.classList.add('is-flash');
  };
  NETS.forEach((n, i) => {
    const b = el('button', { type: 'button', textContent: n.id });
    b.addEventListener('click', () => pick(n, b));
    group.append(b);
    if (i === 1) queueMicrotask(() => pick(n, b));
  });
  const box = el('div', { className: 'eg-net' }, group, el('div', { className: 'eg-net__read' }, out, note));
  chart.after(box);
  card.closest('[aria-hidden="true"]')?.removeAttribute('aria-hidden');
  markLive(card);
}

for (const c of document.querySelectorAll('#languages .ui-stat')) weightCard(c);
for (const c of document.querySelectorAll('.eg-langs')) languageCard(c);
for (const c of document.querySelectorAll('.eg-date')) dateCard(c);
for (const c of document.querySelectorAll('.eg-banner')) bannerCard(c);
enhanceDateInputs();
