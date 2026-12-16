// SPDX-License-Identifier: MIT
// Component explorer. Without this script every component, preview and code block is simply listed.
import { enhanceDateInputs } from './egds-site.js';
import { enhanceSearch, highlight, score, terms } from './egds-search-core.js';

const root = document.documentElement;
root.classList.add('cx-js');

let items = [...document.querySelectorAll('[data-cx-item]')];
const links = [...document.querySelectorAll('[data-cx-link]')];
const LANG_KEY = 'egds-preview-lang';

// ---------------------------------------------------------------- routing: one component at a time, by hash
function show(id, { focus = false } = {}) {
  const target = items.find((el) => el.dataset.cxItem === id) ?? items[0];
  for (const el of items) el.classList.toggle('is-on', el === target);
  for (const a of links) {
    if (a.dataset.cxLink === target.dataset.cxItem) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  }
  const name = target.querySelector('h2').textContent;
  document.title = document.title.replace(/^(.*?: )?/, `${name}: `);
  if (focus) {
    target.querySelector('h2').setAttribute('tabindex', '-1');
    target.querySelector('h2').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  if (!narrow.matches || side?.classList.contains('is-open')) currentLink()?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  updateBar(target, name);
}
const currentLink = () => document.querySelector('.cx__nav a[aria-current="true"]');

// ---------------------------------------------------------------- phone and tablet: the sticky bar and the sidebar drawer
const narrow = matchMedia('(max-width: 1023px)');
const side = document.querySelector('.cx__side');
const openBtn = document.querySelector('[data-cx-open]');
const bar = {
  current: document.querySelector('[data-cx-current]'),
  pos: document.querySelector('[data-cx-pos]'),
  prev: document.querySelector('[data-cx-prev]'),
  next: document.querySelector('[data-cx-next]'),
};
function updateBar(target, name) {
  if (!bar.current) return;
  const i = items.indexOf(target);
  bar.current.textContent = name;
  bar.pos.textContent = `${i + 1}/${items.length}`;
  bar.pos.setAttribute('aria-label', `${i + 1} of ${items.length}`);
  for (const [a, other] of [[bar.prev, items[i - 1]], [bar.next, items[i + 1]]]) {
    const label = a.querySelector('.egds-visually-hidden');
    const word = a === bar.prev ? 'Previous' : 'Next';
    if (other) {
      a.href = `#c-${other.dataset.cxItem}`;
      a.removeAttribute('aria-disabled');
      label.textContent = `${word}: ${other.querySelector('h2').textContent}`;
    } else {
      a.removeAttribute('href');
      a.setAttribute('aria-disabled', 'true');
      label.textContent = word;
    }
  }
}

const scrim = document.createElement('div');
scrim.className = 'cx-scrim';
scrim.hidden = true;
document.body.append(scrim);
const outside = () => [document.querySelector('.egh'), document.querySelector('.cx__content'), document.querySelector('[data-cx-mbar]'), document.querySelector('footer')].filter(Boolean);
const isOpen = () => side?.classList.contains('is-open');
function setDrawer(on, { focus = true } = {}) {
  if (!side || !openBtn || on === isOpen()) return;
  side.classList.toggle('is-open', on);
  openBtn.setAttribute('aria-expanded', String(on));
  if (on) {
    side.setAttribute('role', 'dialog');
    side.setAttribute('aria-modal', 'true');
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add('is-on'));
  } else {
    side.removeAttribute('role');
    side.removeAttribute('aria-modal');
    scrim.classList.remove('is-on');
    scrim.hidden = true;
  }
  for (const el of outside()) el.inert = on;
  document.body.classList.toggle('nav-locked', on);
  if (on) {
    const here = currentLink();
    here?.scrollIntoView({ block: 'center' });
    if (focus) (here ?? filter)?.focus({ preventScroll: true });
  } else if (focus) openBtn.focus();
}
openBtn?.addEventListener('click', () => setDrawer(!isOpen()));
document.querySelector('[data-cx-close]')?.addEventListener('click', () => setDrawer(false));
scrim.addEventListener('click', () => setDrawer(false));
side?.addEventListener('click', (e) => {
  if (isOpen() && e.target.closest('.cx__nav a[href^="#c-"]')) setDrawer(false, { focus: false });
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isOpen()) {
    e.preventDefault();
    setDrawer(false);
  }
});
narrow.addEventListener('change', (e) => {
  if (!e.matches) setDrawer(false, { focus: false });
});
const fromHash = () => location.hash.replace(/^#c-/, '');
window.addEventListener('hashchange', () => {
  if (location.hash.startsWith('#c-')) show(fromHash(), { focus: true });
});
window.addEventListener('cx:item-loaded', () => {
  items = [...document.querySelectorAll('[data-cx-item]')];
  show(fromHash(), { focus: true });
});
show(fromHash());

// ---------------------------------------------------------------- filter: names, other words and summaries, across Ethiopic spellings
// "/" focuses it, Down moves into the list, Enter opens the best match, Escape clears.
const filter = document.querySelector('[data-cx-filter]');
const empty = document.querySelector('[data-cx-empty]');
const count = document.querySelector('[data-cx-count]');
const clearBtn = document.querySelector('[data-cx-clear]');
const names = new Map(links.map((a) => [a, a.querySelector('span')?.textContent ?? a.textContent]));
let best = null;
const runFilter = () => {
  const qs = terms(filter.value);
  let shown = 0;
  let top = 0;
  best = null;
  for (const a of links) {
    const name = names.get(a);
    const s = qs.length ? score(name, qs) * 4 || score(`${name} ${a.dataset.cxLink} ${a.dataset.cxKeys ?? ''}`, qs) : 1;
    a.parentElement.hidden = !s;
    const label = a.querySelector('span');
    if (label) label.innerHTML = qs.length && s ? highlight(name, qs) : name.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
    if (s) shown++;
    if (s > top) (top = s), (best = a);
  }
  for (const g of document.querySelectorAll('.cx__group')) {
    const list = g.nextElementSibling;
    g.hidden = ![...list.children].some((li) => !li.hidden);
  }
  empty.hidden = shown > 0;
  clearBtn.hidden = !filter.value;
  count.textContent = qs.length ? `${shown} of ${links.length} match` : '';
};
filter?.addEventListener('input', runFilter);
filter?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && best) {
    setDrawer(false, { focus: false });
    if (location.hash === best.getAttribute('href')) show(fromHash(), { focus: true });
    else location.hash = best.getAttribute('href');
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    links.find((a) => !a.parentElement.hidden)?.focus();
  }
  if (e.key === 'Escape' && filter.value) {
    e.stopPropagation();
    filter.value = '';
    runFilter();
  }
});
clearBtn?.addEventListener('click', () => {
  filter.value = '';
  runFilter();
  filter.focus();
});
// Up and Down move through the visible list
document.querySelector('.cx__nav')?.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  const vis = links.filter((a) => !a.parentElement.hidden);
  const i = vis.indexOf(document.activeElement);
  if (i < 0) return;
  e.preventDefault();
  if (e.key === 'ArrowUp' && i === 0) return filter.focus();
  vis[Math.min(vis.length - 1, Math.max(0, i + (e.key === 'ArrowDown' ? 1 : -1)))].focus();
});
document.addEventListener('keydown', (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
  if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) {
    e.preventDefault();
    if (narrow.matches) setDrawer(true, { focus: false });
    filter?.focus();
    filter?.select();
  }
});

// Search component previews: suggestions as you type
const enhanceSearches = () => document.querySelectorAll('[data-egds-search]').forEach(enhanceSearch);
enhanceSearches();

// ---------------------------------------------------------------- each demo: tabs, language, width, copy
const savedLang = (() => { try { return localStorage.getItem(LANG_KEY); } catch { return null; } })();

for (const demo of document.querySelectorAll('[data-cx-demo]')) {
  const tabs = [...demo.querySelectorAll('[data-cx-tab]')];
  const panels = [...demo.querySelectorAll('[data-cx-panel]')];
  const canvas = demo.querySelector('[data-cx-canvas]');
  const code = demo.querySelector('[data-cx-code]');
  const react = demo.querySelector('[data-cx-react]');
  const select = demo.querySelector('[data-cx-lang]');

  const selectTab = (tab, focus) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    }
    for (const p of panels) p.classList.toggle('is-on', p.dataset.cxPanel === tab.dataset.cxTab);
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (step) { e.preventDefault(); selectTab(tabs[(i + step + tabs.length) % tabs.length], true); }
      if (e.key === 'Home') { e.preventDefault(); selectTab(tabs[0], true); }
      if (e.key === 'End') { e.preventDefault(); selectTab(tabs.at(-1), true); }
    });
  });

  const setLang = (lang) => {
    const tpl = demo.querySelector(`[data-cx-tpl="${lang}"]`);
    if (!tpl) return;
    canvas.innerHTML = tpl.innerHTML;
    canvas.lang = lang === 'aa' ? 'en' : lang;
    canvas.dir = lang === 'ar' ? 'rtl' : 'ltr';
    code.textContent = tpl.innerHTML;
    const rt = demo.querySelector(`[data-cx-react-tpl="${lang}"]`);
    if (react && rt) react.innerHTML = rt.innerHTML;
    select.value = lang;
    enhanceDateInputs(canvas);
  };
  select.addEventListener('change', () => {
    try { localStorage.setItem(LANG_KEY, select.value); } catch { /* private mode */ }
    for (const other of document.querySelectorAll('[data-cx-lang]')) {
      if (other !== select) other.value = select.value;
    }
    document.dispatchEvent(new CustomEvent('cx:lang', { detail: select.value }));
  });
  document.addEventListener('cx:lang', (e) => setLang(e.detail));
  if (savedLang && savedLang !== select.value) setLang(savedLang);
  else enhanceDateInputs(canvas);

  for (const b of demo.querySelectorAll('[data-cx-width]')) {
    b.addEventListener('click', () => {
      for (const o of demo.querySelectorAll('[data-cx-width]')) o.setAttribute('aria-pressed', String(o === b));
      canvas.classList.toggle('is-mobile', b.dataset.cxWidth === 'mobile');
    });
  }

  for (const btn of demo.querySelectorAll('[data-cx-copy]')) {
    btn.addEventListener('click', async () => {
      const text = btn.nextElementSibling.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Copied';
      } catch {
        btn.textContent = 'Select and copy';
      }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
    });
  }

  // previews are demonstrations: links and forms inside them go nowhere
  canvas.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    const href = a.getAttribute('href');
    if (href.length > 1) canvas.querySelector(href)?.focus();
  });
  canvas.addEventListener('submit', (e) => e.preventDefault());
}

/* Behaviour of draft components inside previews and states (delegated, so it survives a language
   swap): tabs, show/hide password, live character count. Reference behaviour for implementers. */
const inExplorer = (el) => el.closest('.cx-canvas');
document.addEventListener('click', (e) => {
  const tab = e.target.closest?.('.egds-tabs [role="tab"]');
  if (tab && inExplorer(tab)) selectEgdsTab(tab);
  const pw = e.target.closest?.('[data-egds-password] button');
  if (pw && inExplorer(pw)) {
    const input = document.getElementById(pw.getAttribute('aria-controls'));
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    pw.setAttribute('aria-pressed', String(show));
    pw.textContent = show ? pw.dataset.hide : pw.dataset.show;
  }
});
document.addEventListener('keydown', (e) => {
  const tab = e.target.closest?.('.egds-tabs [role="tab"]');
  if (!tab || !inExplorer(tab) || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
  const tabs = [...tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')];
  const i = tabs.indexOf(tab);
  const rtl = getComputedStyle(tab).direction === 'rtl';
  const step = (e.key === 'ArrowRight') !== rtl ? 1 : -1;
  const next = e.key === 'Home' ? tabs[0] : e.key === 'End' ? tabs.at(-1) : tabs[(i + step + tabs.length) % tabs.length];
  e.preventDefault();
  selectEgdsTab(next);
  next.focus();
});
function selectEgdsTab(tab) {
  for (const t of tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(t.getAttribute('aria-controls'));
    if (panel) panel.hidden = !on;
  }
}
let countTimer;
document.addEventListener('input', (e) => {
  const field = e.target.closest?.('[data-egds-count]');
  if (!field || !inExplorer(field)) return;
  const max = Number(field.dataset.egdsCount);
  const n = [...e.target.value].length; // code points: an Ethiopic syllable counts once
  const out = field.querySelector('.egds-count');
  clearTimeout(countTimer);
  countTimer = setTimeout(() => {
    const left = max - n;
    const amharic = (field.closest('[lang]')?.lang || 'en') === 'am';
    out.textContent = left >= 0
      ? (amharic ? `${left} ፊደላት ይቀራሉ` : `You have ${left} characters remaining`)
      : (amharic ? `${-left} ፊደላት በላይ ጽፈዋል` : `You have ${-left} characters too many`);
    out.classList.toggle('egds-count--over', left < 0);
    field.classList.toggle('egds-field--error', left < 0);
    e.target.toggleAttribute('aria-invalid', left < 0);
  }, 400);
});

// ---------------------------------------------------------------- third batch: behaviour of the draft components
// Delegated, so it works for previews that are swapped when the preview language changes.
import { ethToGregorian, gregorianToEth, daysInEthMonth } from './egds-calendar.js';

const GREG = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// language switcher: a <details> that works alone. Escape closes it and returns focus to the trigger;
// a click outside, or opening another, closes it. Only menus a person opened: the "Open" state stays open.
const userLangMenus = new Set();
const closeLangMenus = (keep) => {
  for (const menu of userLangMenus) if (menu !== keep && !menu.contains(keep)) { menu.open = false; userLangMenus.delete(menu); }
};
document.addEventListener('click', (e) => {
  const trigger = e.target.closest?.('.egds-lang__trigger');
  closeLangMenus(trigger?.parentElement ?? e.target);
  if (trigger && !trigger.parentElement.open) userLangMenus.add(trigger.parentElement);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const menu = e.target.closest?.('.egds-lang__menu[open]');
  if (!menu) return;
  menu.open = false;
  userLangMenus.delete(menu);
  menu.querySelector('summary').focus();
});

// accordion: one section, or all
document.addEventListener('click', (e) => {
  const acc = e.target.closest('.egds-accordion');
  if (!acc) return;
  const all = e.target.closest('.egds-accordion__all');
  const head = e.target.closest('.egds-accordion__heading button');
  const set = (btn, open) => {
    btn.setAttribute('aria-expanded', String(open));
    document.getElementById(btn.getAttribute('aria-controls'))?.toggleAttribute('data-closed', !open);
  };
  const heads = [...acc.querySelectorAll('.egds-accordion__heading button')];
  if (head) set(head, head.getAttribute('aria-expanded') !== 'true');
  if (all) {
    const open = all.getAttribute('aria-expanded') !== 'true';
    heads.forEach((b) => set(b, open));
  }
  const allOpen = heads.every((b) => b.getAttribute('aria-expanded') === 'true');
  const btn = acc.querySelector('.egds-accordion__all');
  if (btn) {
    btn.setAttribute('aria-expanded', String(allOpen));
    btn.textContent = allOpen ? acc.dataset.hide : acc.dataset.show;
  }
});
// browser find opens a closed section
document.addEventListener('beforematch', (e) => e.target.closest?.('.egds-accordion__content')?.removeAttribute('data-closed'), true);

// side navigation: open and close a branch
document.addEventListener('click', (e) => {
  const t = e.target.closest('.egds-sidenav__toggle');
  if (!t) return;
  const open = t.getAttribute('aria-expanded') !== 'true';
  t.setAttribute('aria-expanded', String(open));
  document.getElementById(t.getAttribute('aria-controls'))?.toggleAttribute('hidden', !open);
});

// header: the menu button folds the sections on a narrow header; mark headers enhanced as they render
const enhanceHeaders = () => document.querySelectorAll('.egds-header:not([data-enhanced])').forEach((h) => h.setAttribute('data-enhanced', ''));
enhanceHeaders();
new MutationObserver(() => (enhanceHeaders(), enhanceSearches())).observe(document.body, { childList: true, subtree: true });
document.addEventListener('click', (e) => {
  const b = e.target.closest('.egds-header__menu');
  if (!b) return;
  const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', String(open));
  b.closest('.egds-header__service')?.classList.toggle('is-open', open);
});

// chips: filter chips toggle; a removed chip hands focus to the next chip, else to the clear button
document.addEventListener('click', (e) => {
  const chip = e.target.closest('button.egds-chip');
  if (chip && !chip.disabled) chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
  const rm = e.target.closest('.egds-chip__remove');
  if (rm) {
    const li = rm.closest('li');
    const field = li.closest('.egds-chips-field');
    const next = li.nextElementSibling ?? li.previousElementSibling;
    li.remove();
    (next?.querySelector('.egds-chip__remove') ?? field?.querySelector('.egds-chips__clear'))?.focus();
  }
  const clear = e.target.closest('.egds-chips__clear');
  if (clear) clear.closest('.egds-chips-field')?.querySelectorAll('li').forEach((li) => li.remove());
});

// toast: the live region is in the page from the start; a toast stays 6s or more, and waits while hovered or focused
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-egds-toast-trigger]');
  if (trigger) {
    const demo = trigger.closest('[data-egds-toast-demo]');
    const region = demo.querySelector('[data-egds-toasts]');
    region.replaceChildren(demo.querySelector('[data-egds-toast-template]').content.cloneNode(true));
    const toast = region.firstElementChild;
    const words = toast.textContent.trim().split(/\s+/).length;
    let left = 6000 + Math.max(0, words - 10) * 1000;
    let t0 = Date.now();
    let timer = setTimeout(() => dismiss(toast), left);
    const pause = () => { clearTimeout(timer); left -= Date.now() - t0; };
    const resume = () => { if (toast.matches(':hover, :focus-within')) return; t0 = Date.now(); timer = setTimeout(() => dismiss(toast), Math.max(left, 2000)); };
    toast.addEventListener('pointerenter', pause);
    toast.addEventListener('focusin', pause);
    toast.addEventListener('pointerleave', resume);
    toast.addEventListener('focusout', () => setTimeout(resume));
  }
  const close = e.target.closest('.egds-toast__close, .egds-toast__action');
  if (close) {
    const toast = close.closest('.egds-toast');
    const region = toast.closest('[data-egds-toasts]');
    if (region) {
      dismiss(toast);
      region.closest('[data-egds-toast-demo]')?.querySelector('[data-egds-toast-trigger]')?.focus();
    } else toast.closest('.egds-toast-region')?.setAttribute('hidden', '');
  }
});
function dismiss(toast) {
  if (!toast.isConnected) return;
  toast.classList.add('is-leaving');
  setTimeout(() => toast.remove(), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180);
}

// cookie banner: accept, reject, hide
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-cookie]');
  if (!b) return;
  const box = b.closest('[data-egds-cookie]');
  const choice = b.dataset.cookie;
  if (choice === 'hide') { box.hidden = true; return; }
  const done = box.querySelector('.egds-cookie__done');
  const msg = done.querySelector('[data-cookie-msg]');
  msg.textContent = choice === 'accept' ? (box.dataset.accepted ?? msg.textContent) : (box.dataset.rejected ?? msg.textContent);
  box.querySelector('.egds-cookie__ask').hidden = true;
  done.hidden = false;
  done.setAttribute('tabindex', '-1');
  done.focus();
});

// page feedback: one answer, then thanks
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-egds-feedback] [data-answer]');
  if (!b) return;
  const box = b.closest('[data-egds-feedback]');
  box.querySelector('.egds-feedback__ask').hidden = true;
  const thanks = box.querySelector('.egds-feedback__thanks');
  thanks.hidden = false;
});

// exit this page: replace the page (no Back), or Shift three times within 2 seconds
function exitNow(link) {
  if (inExplorer(link)) { link.querySelector('span').textContent = '…'; return; }
  location.replace(link.dataset.exitTo || 'https://www.google.com');
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-egds-exit] a');
  if (!a) return;
  e.preventDefault();
  exitNow(a);
});
let shifts = [];
document.addEventListener('keyup', (e) => {
  if (e.key !== 'Shift') return;
  const link = document.querySelector('[data-egds-exit] a');
  if (!link || inExplorer(link)) return;
  const now = Date.now();
  shifts = [...shifts.filter((t) => now - t < 2000), now];
  if (shifts.length >= 3) exitNow(link);
});

// one-time code: Ethiopic digits and spaces are accepted; resend waits, then counts down again
const ETH_DIGITS = { '፩': '1', '፪': '2', '፫': '3', '፬': '4', '፭': '5', '፮': '6', '፯': '7', '፰': '8', '፱': '9' };
document.addEventListener('input', (e) => {
  const i = e.target.closest('.egds-otp__input');
  if (!i) return;
  const v = i.value.replace(/[፩-፱]/g, (d) => ETH_DIGITS[d]).replace(/[\s-]/g, '').replace(/\D/g, '').slice(0, 6);
  if (v !== i.value) i.value = v;
});
function otpCountdown(btn, seconds) {
  const form = btn.closest('[data-egds-otp]');
  const out = form.querySelector('[data-otp-wait]');
  const tpl = out.dataset.tpl ?? out.textContent.replace(/\d+/, '{n}');
  out.dataset.tpl = tpl;
  btn.setAttribute('aria-disabled', 'true');
  let n = seconds;
  clearInterval(btn._t);
  const tick = () => {
    if (n <= 0) { clearInterval(btn._t); btn.removeAttribute('aria-disabled'); out.textContent = ''; return; }
    if (n % 10 === 0 || n <= 5 || n === seconds) out.textContent = tpl.replace('{n}', n);
    n--;
  };
  tick();
  btn._t = setInterval(tick, 1000);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-otp-resend]');
  if (!b || b.getAttribute('aria-disabled') === 'true') return;
  otpCountdown(b, 60);
});
for (const b of document.querySelectorAll('[data-otp-resend][data-wait]')) if (+b.dataset.wait && !inExplorer(b)) otpCountdown(b, +b.dataset.wait);

// Ethiopian date picker: a calendar grid with full keyboard support
function renderCal(cal, year, month, focusDay) {
  const months = JSON.parse(cal.dataset.months);
  const wd = JSON.parse(cal.dataset.wd);
  const sel = cal.dataset.sel ? JSON.parse(cal.dataset.sel) : null;
  const today = gregorianToEth(new Date());
  const days = daysInEthMonth(year, month);
  const lead = (ethToGregorian(year, month, 1).getUTCDay() + 6) % 7;
  const tbody = cal.querySelector('tbody');
  const rows = [];
  let row = [];
  for (let i = 0; i < lead; i++) row.push(document.createElement('td'));
  for (let d = 1; d <= days; d++) {
    const td = document.createElement('td');
    const b = document.createElement('button');
    const g = ethToGregorian(year, month, d);
    b.type = 'button';
    b.className = 'egds-cal__day';
    b.dataset.day = d;
    b.tabIndex = d === focusDay ? 0 : -1;
    b.setAttribute('aria-label', `${wd[(lead + d - 1) % 7]} ${d} ${months[month - 1]} ${year}`);
    if (today.year === year && today.month === month && today.day === d) b.classList.add('egds-cal__day--today');
    if (sel && sel.year === year && sel.month === month && sel.day === d) b.setAttribute('aria-pressed', 'true');
    b.innerHTML = `<span class="egds-cal__eth" aria-hidden="true">${d}</span><span class="egds-cal__greg" aria-hidden="true">${g.getUTCDate() === 1 || d === 1 ? `${MON[g.getUTCMonth()]} ${g.getUTCDate()}` : g.getUTCDate()}</span>`;
    td.append(b);
    row.push(td);
    if (row.length === 7) { rows.push(row); row = []; }
  }
  if (row.length) { while (row.length < 7) row.push(document.createElement('td')); rows.push(row); }
  tbody.replaceChildren(...rows.map((r) => { const tr = document.createElement('tr'); tr.append(...r); return tr; }));
  cal.dataset.year = year;
  cal.dataset.month = month;
  cal.querySelector('.egds-cal__title').textContent = `${months[month - 1]} ${year}`;
}
const moveMonth = (y, m, by) => { m += by; while (m < 1) { m += 13; y--; } while (m > 13) { m -= 13; y++; } return [y, m]; };
function focusDay(cal, y, m, d) {
  if (+cal.dataset.year !== y || +cal.dataset.month !== m) renderCal(cal, y, m, d);
  const max = daysInEthMonth(y, m);
  d = Math.min(d, max);
  for (const b of cal.querySelectorAll('.egds-cal__day')) b.tabIndex = +b.dataset.day === d ? 0 : -1;
  cal.querySelector(`.egds-cal__day[data-day="${d}"]`)?.focus();
}
function choose(cal, d) {
  const y = +cal.dataset.year, m = +cal.dataset.month;
  const months = JSON.parse(cal.dataset.months);
  cal.dataset.sel = JSON.stringify({ year: y, month: m, day: d });
  for (const b of cal.querySelectorAll('.egds-cal__day')) {
    if (+b.dataset.day === d) b.setAttribute('aria-pressed', 'true');
    else b.removeAttribute('aria-pressed');
  }
  const field = cal.closest('[data-egds-datepicker]');
  if (!field) return;
  field.querySelector('input').value = `${months[m - 1]} ${d} ${y}`;
  const out = field.querySelector('.egds-datepicker__greg');
  const label = out.dataset.label ?? (out.textContent.split(':')[0] || 'Gregorian date');
  out.dataset.label = label;
  out.innerHTML = `${label}: <b>${GREG.format(ethToGregorian(y, m, d))}</b>`;
  closeCal(field);
}
function openCal(field) {
  const pop = field.querySelector('.egds-datepicker__pop');
  const btn = field.querySelector('.egds-datepicker__open');
  pop.hidden = false;
  btn.setAttribute('aria-expanded', 'true');
  const cal = pop.querySelector('[data-egds-cal]');
  const sel = cal.dataset.sel ? JSON.parse(cal.dataset.sel) : null;
  const t = sel ?? gregorianToEth(new Date());
  renderCal(cal, t.year, t.month, t.day);
  focusDay(cal, t.year, t.month, t.day);
}
function closeCal(field) {
  field.querySelector('.egds-datepicker__pop').hidden = true;
  const btn = field.querySelector('.egds-datepicker__open');
  btn.setAttribute('aria-expanded', 'false');
  btn.focus();
}
document.addEventListener('click', (e) => {
  const open = e.target.closest('.egds-datepicker__open');
  if (open) { const f = open.closest('[data-egds-datepicker]'); f.querySelector('.egds-datepicker__pop').hidden ? openCal(f) : closeCal(f); return; }
  const cal = e.target.closest('[data-egds-cal]');
  if (!cal) return;
  const y = +cal.dataset.year, m = +cal.dataset.month;
  const day = e.target.closest('.egds-cal__day');
  if (day) return choose(cal, +day.dataset.day);
  const act = e.target.closest('[data-cal]')?.dataset.cal;
  if (act === 'prev' || act === 'next') { const [ny, nm] = moveMonth(y, m, act === 'prev' ? -1 : 1); renderCal(cal, ny, nm, 1); }
  if (act === 'today') { const t = gregorianToEth(new Date()); focusDay(cal, t.year, t.month, t.day); }
  if (act === 'close') { const f = cal.closest('[data-egds-datepicker]'); if (f) closeCal(f); }
});
document.addEventListener('keydown', (e) => {
  const day = e.target.closest?.('.egds-cal__day');
  const cal = e.target.closest?.('[data-egds-cal]');
  if (!cal) return;
  if (e.key === 'Escape') { const f = cal.closest('[data-egds-datepicker]'); if (f) { e.preventDefault(); closeCal(f); } return; }
  if (!day) return;
  let y = +cal.dataset.year, m = +cal.dataset.month, d = +day.dataset.day;
  const max = daysInEthMonth(y, m);
  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
  if (step) {
    d += step;
    if (d < 1) { [y, m] = moveMonth(y, m, -1); d += daysInEthMonth(y, m); }
    else if (d > max) { d -= max; [y, m] = moveMonth(y, m, 1); }
  } else if (e.key === 'PageUp' || e.key === 'PageDown') {
    [y, m] = moveMonth(y, m, e.key === 'PageUp' ? -1 : 1);
  } else if (e.key === 'Home' || e.key === 'End') {
    const col = (ethToGregorian(y, m, d).getUTCDay() + 6) % 7;
    d = e.key === 'Home' ? d - col : d + (6 - col);
    d = Math.max(1, Math.min(max, d));
  } else return;
  e.preventDefault();
  focusDay(cal, y, m, d);
});

// location map: nothing is sent to the map provider until the reader asks
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-map-show]');
  if (!b) return;
  const box = b.closest('[data-egds-map]');
  const frame = box.querySelector('.egds-map__frame');
  const url = box.dataset.tokenUrl;
  if (!url) {
    const p = document.createElement('p');
    p.className = 'egds-map__empty';
    p.textContent = box.dataset.noToken ?? 'This preview has no Gebeta access token. On your service, the map loads here.';
    frame.replaceChildren(p);
    return;
  }
  // On a real service: fetch a short-lived token from your own server, then load the Gebeta Maps SDK.
  const auth = await fetch(url, { credentials: 'same-origin' }).then((r) => r.json());
  await new Promise((ok, fail) => {
    const s = Object.assign(document.createElement('script'), { src: 'https://tiles.gebeta.app/static/v3/gebeta-maps.umd.js', onload: ok, onerror: fail });
    document.head.append(s);
  });
  frame.classList.add('is-live');
  frame.replaceChildren();
  const map = new window.GebetaMaps({ auth });
  map.init({ container: frame, center: [+box.dataset.lng, +box.dataset.lat], zoom: +box.dataset.zoom || 15 });
});
