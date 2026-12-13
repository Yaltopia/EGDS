// SPDX-License-Identifier: MIT
/**
 * Search helpers shared by the Search component demo (components.js) and the site search
 * (egds-search.js). No dependencies; copy this file into a service as it is.
 *
 * normalise(): lower case, no Latin accents, and one spelling for Ethiopic letters that sound the
 * same: ሐ and ኀ series → ሀ, ሠ → ሰ, ዐ → አ, ፀ → ጸ, and ሃ → ሀ, ኣ → አ. "ሐበሻ" finds "ሀበሻ".
 */
const FOLD = [
  [0x1210, 0x1217, -0x10], // ሐ → ሀ
  [0x1280, 0x1287, -0x80], // ኀ → ሀ
  [0x1220, 0x1227, 0x10], // ሠ → ሰ
  [0x12d0, 0x12d7, -0x30], // ዐ → አ
  [0x1340, 0x1347, -0x08], // ፀ → ጸ
];
const fold = (ch) => {
  let c = ch.codePointAt(0);
  for (const [a, b, d] of FOLD) if (c >= a && c <= b) c += d;
  if (c === 0x1203) c = 0x1200; // ሃ → ሀ
  if (c === 0x12a3) c = 0x12a0; // ኣ → አ
  return String.fromCodePoint(c);
};

export const normalise = (s) =>
  [...String(s).normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()].map(fold).join('');

/** Words of a query: split on spaces and Ethiopic word marks (፡ ። ፣ ፤). */
export const terms = (q) => normalise(q).split(/[\s፡-፨.,;:!?/()"'“”-]+/).filter(Boolean);

/** Edit distance at most `max`, stopping early once every path passes it. */
function within(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      best = Math.min(best, row[j]);
    }
    if (best > max) return false;
    prev = row;
  }
  return prev[b.length] <= max;
}

const WORD_SPLIT = /[\s፡-፨.,;:!?/()"'“”-]+/;

/**
 * Score a text against the query terms: every term must appear. A match at the start of the text
 * or of a word counts more. A term of 4 letters or more may also be one typing mistake away from a
 * word ("calender" finds "calendar"; from 7 letters, two mistakes). Returns 0 for no match.
 */
export function score(text, qs) {
  const t = normalise(text);
  let words = null;
  let total = 0;
  for (const q of qs) {
    const i = t.indexOf(q);
    if (i >= 0) {
      total += i === 0 ? 3 : /[\s፡-፨(-]/.test(t[i - 1]) ? 2 : 1;
      continue;
    }
    const n = q.length;
    if (n < 4) return 0;
    words ??= t.split(WORD_SPLIT);
    const max = n >= 7 ? 2 : 1;
    if (!words.some((w) => within(q, w.slice(0, n + max), max) || within(q, w.slice(0, n), max))) return 0;
    total += 0.5;
  }
  return total;
}

/**
 * Wrap the matched parts of `text` in <mark>. Works on the normalised form and maps back, so
 * "ሐ" in the query marks "ሀ" in the text. Returns HTML; the text is escaped.
 */
export function highlight(text, qs) {
  const chars = [...String(text)];
  const norm = chars.map((c) => normalise(c));
  const on = new Array(chars.length).fill(false);
  const flat = norm.join('');
  // map each position of the normalised string back to a source character
  const owner = [];
  norm.forEach((n, i) => {
    for (let k = 0; k < n.length; k++) owner.push(i);
  });
  for (const q of qs) {
    let from = 0;
    for (;;) {
      const at = flat.indexOf(q, from);
      if (at < 0) break;
      for (let k = at; k < at + q.length; k++) on[owner[k]] = true;
      from = at + q.length;
    }
  }
  const esc = (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c;
  let out = '';
  let open = false;
  chars.forEach((c, i) => {
    if (on[i] && !open) (out += '<mark>'), (open = true);
    if (!on[i] && open) (out += '</mark>'), (open = false);
    out += esc(c);
  });
  return open ? out + '</mark>' : out;
}

/**
 * The Search component's suggestions: filter the options already in the list, as a combobox.
 * Up/Down move, Enter chooses, Escape closes and then clears, the clear button empties and refocuses.
 */
export function enhanceSearch(form) {
  if (form.dataset.enhanced) return;
  form.dataset.enhanced = '';
  const input = form.querySelector('.egds-search__input');
  const clear = form.querySelector('.egds-search__clear');
  const pop = form.querySelector('.egds-search__pop');
  const list = form.querySelector('.egds-search__list');
  const none = form.querySelector('.egds-search__none');
  if (!input || !list) return;
  const options = [...list.querySelectorAll('[role="option"]')];
  for (const o of options) o.dataset.text ??= o.querySelector('.egds-search__opt-t')?.textContent ?? o.textContent;
  let active = -1;
  const visible = () => options.filter((o) => !o.hidden);
  const setActive = (i) => {
    const v = visible();
    active = v.length ? (i + v.length) % v.length : -1;
    options.forEach((o) => o.setAttribute('aria-selected', 'false'));
    if (active < 0) return input.removeAttribute('aria-activedescendant');
    v[active].setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', v[active].id);
    v[active].scrollIntoView({ block: 'nearest' });
  };
  const close = () => {
    pop.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    setActive(-1);
  };
  const update = () => {
    const qs = terms(input.value);
    if (clear) clear.hidden = !input.value;
    if (!qs.length) return close();
    let shown = 0;
    for (const o of options) {
      const hit = score(o.dataset.text, qs) > 0 && shown < 6;
      o.hidden = !hit;
      if (hit) {
        shown++;
        const t = o.querySelector('.egds-search__opt-t');
        if (t) t.innerHTML = highlight(o.dataset.text, qs);
      }
    }
    pop.hidden = false;
    list.hidden = !shown;
    if (none) none.hidden = !!shown;
    input.setAttribute('aria-expanded', 'true');
    setActive(-1);
  };
  const choose = (o) => {
    input.value = o.dataset.text;
    close();
    if (clear) clear.hidden = false;
    input.focus();
  };
  input.addEventListener('input', update);
  input.addEventListener('keydown', (e) => {
    const open = !pop.hidden && !list.hidden;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (pop.hidden) update();
      setActive(active + 1);
    } else if (e.key === 'ArrowUp' && open) {
      e.preventDefault();
      setActive(active - 1);
    } else if (e.key === 'Enter' && open && active >= 0) {
      e.preventDefault();
      choose(visible()[active]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      if (!pop.hidden) close();
      else {
        input.value = '';
        if (clear) clear.hidden = true;
      }
    }
  });
  input.addEventListener('blur', () => setTimeout(() => form.contains(document.activeElement) || close(), 120));
  list.addEventListener('mousedown', (e) => e.preventDefault());
  list.addEventListener('click', (e) => {
    const o = e.target.closest('[role="option"]');
    if (o) choose(o);
  });
  clear?.addEventListener('click', () => {
    input.value = '';
    clear.hidden = true;
    close();
    input.focus();
  });
  form.addEventListener('submit', (e) => {
    if (form.getAttribute('action') === '#') e.preventDefault();
    close();
  });
}
