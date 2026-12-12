// SPDX-License-Identifier: MIT
// Component explorer. Without this script every component, preview and code block is simply listed.
import { enhanceDateInputs } from './egds-site.js';

const root = document.documentElement;
root.classList.add('cx-js');

const items = [...document.querySelectorAll('[data-cx-item]')];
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
  document.querySelector(`[data-cx-link="${target.dataset.cxItem}"]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
const fromHash = () => location.hash.replace(/^#c-/, '');
window.addEventListener('hashchange', () => {
  if (location.hash.startsWith('#c-')) show(fromHash(), { focus: true });
});
show(fromHash());

// ---------------------------------------------------------------- filter, "/" to focus, Enter opens the first match
const filter = document.querySelector('[data-cx-filter]');
const empty = document.querySelector('[data-cx-empty]');
filter?.addEventListener('input', () => {
  const q = filter.value.trim().toLowerCase();
  let shown = 0;
  for (const a of links) {
    const hit = !q || a.textContent.toLowerCase().includes(q) || a.dataset.cxLink.includes(q);
    a.parentElement.hidden = !hit;
    shown += hit;
  }
  for (const g of document.querySelectorAll('.cx__group')) {
    const list = g.nextElementSibling;
    g.hidden = ![...list.children].some((li) => !li.hidden);
  }
  empty.hidden = shown > 0;
});
filter?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const first = links.find((a) => !a.parentElement.hidden);
    if (first) location.hash = first.getAttribute('href');
  }
  if (e.key === 'Escape') { filter.value = ''; filter.dispatchEvent(new Event('input')); }
});
document.addEventListener('keydown', (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
  if (e.key === '/' && !typing) { e.preventDefault(); filter?.focus(); }
});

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
    const target = a.getAttribute('href').length > 1 && canvas.querySelector(a.getAttribute('href'));
    target?.focus();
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
