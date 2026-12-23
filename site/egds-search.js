// SPDX-License-Identifier: MIT
/**
 * Site search: Ctrl K / ⌘K, "/" (outside the component explorer) or the header button opens a
 * dialog that searches every component, guide, page and section of this language, across Ethiopic
 * spelling variants. The index is site/search/<lang>.json, built by scripts/site/build-components.mjs.
 * ARIA: a modal <dialog>; the input is a combobox controlling a listbox of link options, grouped.
 */
import { highlight, score, terms } from './egds-search-core.js';

const btn = document.querySelector('[data-egs]');
if (btn) init(btn);

function init(btn) {
  const { egsIndex: indexUrl, egsRoot: rootRel, egsPh: ph, egsClose: closeLabel } = btn.dataset;
  const root = new URL(rootRel, location.href);
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const k = btn.querySelector('.egh-search__k');
  if (k && mac) k.textContent = '⌘K';

  const GROUPS = { Guide: 'Start here', Component: 'Components', Page: 'Pages', Whitepaper: 'Whitepapers', Section: 'Sections' };
  const POPULAR = ['#c-install', '#c-introduction', '#c-date-picker', '#c-button', '#c-header', '/themes/', '/get-started/'];

  const dlg = document.createElement('dialog');
  dlg.className = 'egs';
  dlg.setAttribute('aria-label', btn.getAttribute('aria-label') || btn.querySelector('.egh-search__w')?.textContent.trim() || 'Search');
  dlg.innerHTML = `<div class="egs__box">
  <div class="egs__bar">
    <svg class="egs__icon" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" stroke-width="2"/><path d="m13 13 4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    <input class="egs__input" type="search" placeholder="${ph}" aria-label="${ph}" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="egs-list">
    <button class="egs__clear" type="button" aria-label="Clear search" hidden><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="m5.5 5.5 9 9m0-9-9 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <button class="egs__close" type="button" aria-label="${closeLabel}"><kbd class="egs__esc">Esc</kbd><span class="egs__cancel" aria-hidden="true">Cancel</span></button>
  </div>
  <div class="egs__list" id="egs-list" role="listbox" aria-label="${ph}"></div>
  <p class="egs__status" role="status"></p>
  <p class="egs__foot" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>Esc</kbd> close</span><span class="egs__foot-note">ሀ = ሐ = ኀ</span></p>
</div>`;
  document.body.append(dlg);
  const input = dlg.querySelector('.egs__input');
  const list = dlg.querySelector('.egs__list');
  const status = dlg.querySelector('.egs__status');
  const clearBtn = dlg.querySelector('.egs__clear');

  // recently opened results, newest first, kept on this device only
  const RECENT_KEY = 'egds-search-recent';
  const recent = () => {
    try {
      return JSON.parse(localStorage.getItem(RECENT_KEY)) ?? [];
    } catch {
      return [];
    }
  };
  const remember = (u) => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify([u, ...recent().filter((x) => x !== u)].slice(0, 5)));
    } catch {
      /* storage off: nothing to remember */
    }
  };

  let index = null;
  let options = [];
  let active = -1;
  const load = () =>
    (index ??= fetch(indexUrl)
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => []));

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const href = (e) => new URL(e.u, root).href;

  function rank(entries, q) {
    const qs = terms(q);
    if (!qs.length) {
      const mine = recent()
        .map((u) => entries.find((e) => e.u === u))
        .filter(Boolean)
        .map((e) => ({ ...e, g: 'Recent' }));
      const popular = POPULAR.map((p) => entries.find((e) => e.u.endsWith(p))).filter((e) => e && !mine.some((m) => m.u === e.u));
      return [...mine, ...popular.slice(0, 7 - Math.min(mine.length, 3))];
    }
    const weight = { Guide: 1.3, Component: 1.25, Page: 1.1, Whitepaper: 1, Section: 0.9 };
    return entries
      .map((e) => {
        const t = score(e.t, qs);
        const s = t ? t * 10 + (terms(e.t).join(' ') === qs.join(' ') ? 40 : 0) : score(`${e.t} ${e.c} ${e.x ?? ''}`, qs);
        return [s * (weight[e.k] ?? 1), e];
      })
      .filter(([s]) => s > 0)
      .sort((a, b) => b[0] - a[0])
      .slice(0, 24)
      .map(([, e]) => e);
  }

  function render(entries, q) {
    const qs = terms(q);
    const byGroup = new Map();
    for (const e of entries) {
      const g = qs.length ? GROUPS[e.k] : (e.g ?? 'Suggested');
      if (!byGroup.has(g)) byGroup.set(g, []);
      byGroup.get(g).push(e);
    }
    let n = 0;
    list.innerHTML = [...byGroup]
      .map(
        ([g, es], gi) =>
          `<div role="group" aria-labelledby="egs-g${gi}"><p class="egs__group" id="egs-g${gi}" role="presentation">${esc(g)}</p>${es
            .map(
              (e) =>
                `<a class="egs__opt" role="option" id="egs-o${n++}" aria-selected="false" href="${esc(href(e))}" tabindex="-1" data-u="${esc(e.u)}"><span class="egs__kind egs__kind--${e.k.toLowerCase()}" aria-hidden="true">${e.k === 'Component' ? '◧' : e.k === 'Guide' ? '★' : e.k === 'Section' ? '#' : e.k === 'Whitepaper' ? '¶' : '▤'}</span><span class="egs__t"><span class="egs__tt">${qs.length ? highlight(e.t, qs) : esc(e.t)}</span><small>${esc(e.c)}</small></span><span class="egs__go" aria-hidden="true">↵</span></a>`,
            )
            .join('')}</div>`,
      )
      .join('');
    options = [...list.querySelectorAll('[role="option"]')];
    input.setAttribute('aria-expanded', String(options.length > 0));
    clearBtn.hidden = !input.value;
    status.textContent = qs.length ? (options.length ? `${options.length} results` : `No results for “${q}”. Try another word or spelling.`) : '';
    status.classList.toggle('is-empty', qs.length > 0 && !options.length);
    setActive(options.length ? 0 : -1);
  }

  function setActive(i) {
    if (active >= 0 && options[active]) options[active].setAttribute('aria-selected', 'false');
    active = options.length ? (i + options.length) % options.length : -1;
    if (active < 0) return input.removeAttribute('aria-activedescendant');
    options[active].setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', options[active].id);
    options[active].scrollIntoView({ block: 'nearest' });
  }

  let seq = 0;
  const update = async () => {
    const mine = ++seq;
    const entries = await load();
    if (mine === seq) render(rank(entries, input.value), input.value);
  };

  // phones: keep the dialog centred in the part of the screen the keyboard leaves visible
  const vv = window.visualViewport;
  const fit = () => {
    if (!vv) return;
    dlg.style.setProperty('--egs-vh', `${vv.height}px`);
    dlg.style.setProperty('--egs-top', `${vv.offsetTop}px`);
  };
  let last = null;
  const open = () => {
    if (dlg.open) return;
    last = document.activeElement;
    fit();
    vv?.addEventListener('resize', fit);
    vv?.addEventListener('scroll', fit);
    dlg.showModal();
    document.documentElement.classList.add('egs-open');
    input.select();
    update();
  };
  const close = () => dlg.open && dlg.close();
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('egs-open');
    vv?.removeEventListener('resize', fit);
    vv?.removeEventListener('scroll', fit);
    (last ?? btn).focus?.();
  });

  btn.addEventListener('click', open);
  btn.addEventListener('mouseenter', load, { once: true });
  dlg.querySelector('.egs__close').addEventListener('click', close);
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) close();
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      if (input.value && document.activeElement === input) {
        input.value = '';
        update();
      } else close();
    }
  });
  input.addEventListener('input', update);
  clearBtn.addEventListener('click', () => {
    input.value = '';
    input.focus();
    update();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
    } else if (e.key === 'Home' && e.ctrlKey) setActive(0);
    else if (e.key === 'Enter' && options[active]) {
      e.preventDefault();
      go(options[active]);
    }
  });
  list.addEventListener('click', (e) => {
    const a = e.target.closest('a[role="option"]');
    if (a?.dataset.u) remember(a.dataset.u);
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    go(a);
  });
  list.addEventListener('mousemove', (e) => {
    const a = e.target.closest('a[role="option"]');
    if (a) setActive(options.indexOf(a));
  });
  function go(a) {
    const url = new URL(a.href);
    if (a.dataset.u) remember(a.dataset.u);
    close();
    const same = (path) => path.replace(/index\.html$/, '');
    if (same(url.pathname) === same(location.pathname) && url.hash) {
      if (location.hash === url.hash) window.dispatchEvent(new HashChangeEvent('hashchange'));
      else location.hash = url.hash;
    } else location.href = url.href;
  }

  document.addEventListener('keydown', (e) => {
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey) && !e.altKey) {
      e.preventDefault();
      dlg.open ? close() : open();
      return;
    }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if (e.key === '/' && !typing && !dlg.open && !document.querySelector('[data-cx-filter]')) {
      e.preventDefault();
      open();
    }
  });
}
