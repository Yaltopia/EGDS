// SPDX-License-Identifier: MIT
// The site header: disclosure menus (click, keyboard, hover on a mouse) and the phone sheet.
const header = document.querySelector('[data-egh]');
if (header) {
  const desktop = matchMedia('(min-width: 1024px)');
  const hoverable = matchMedia('(hover: hover) and (pointer: fine)');
  const toggle = header.querySelector('.egh-toggle');
  const sheet = header.querySelector('#egh-sheet');
  const menuButtons = [...header.querySelectorAll('.egh-bar [aria-controls]:not(.egh-toggle)')];
  const target = (btn) => document.getElementById(btn.getAttribute('aria-controls'));
  let openBtn = null;
  let closeTimer = 0;

  const close = (btn = openBtn, { focus = false } = {}) => {
    if (!btn) return;
    btn.setAttribute('aria-expanded', 'false');
    target(btn).hidden = true;
    btn.closest('li, .egh-lang')?.classList.remove('is-open');
    if (focus) btn.focus();
    if (openBtn === btn) openBtn = null;
  };
  const open = (btn) => {
    clearTimeout(closeTimer);
    if (openBtn && openBtn !== btn) close(openBtn);
    btn.setAttribute('aria-expanded', 'true');
    target(btn).hidden = false;
    btn.closest('li, .egh-lang')?.classList.add('is-open');
    openBtn = btn;
  };

  for (const btn of menuButtons) {
    const box = btn.closest('li, .egh-lang');
    btn.addEventListener('click', () => (btn.getAttribute('aria-expanded') === 'true' ? close(btn) : open(btn)));
    // a mouse opens on hover after a moment and closes after leaving the item and its panel
    box.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !hoverable.matches || !desktop.matches) return;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => open(btn), openBtn ? 0 : 90);
    });
    box.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse' || !hoverable.matches) return;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => close(btn), 280);
    });
    // focus leaving the item and its panel closes it
    box.addEventListener('focusout', (e) => {
      if (!box.contains(e.relatedTarget) && e.relatedTarget) close(btn);
    });
  }

  document.addEventListener('pointerdown', (e) => {
    if (openBtn && !openBtn.closest('li, .egh-lang').contains(e.target)) close();
  });

  // phone sheet
  const focusables = () =>
    [toggle, ...sheet.querySelectorAll('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null || el === toggle);
  const setSheet = (on, { focus = true } = {}) => {
    sheet.hidden = !on;
    header.classList.toggle('is-sheet', on);
    document.body.classList.toggle('nav-locked', on);
    toggle.setAttribute('aria-expanded', String(on));
    toggle.setAttribute('aria-label', on ? toggle.dataset.closeLabel : toggle.dataset.openLabel);
    if (on && focus) sheet.querySelector('a[href], button')?.focus();
    if (!on && focus) toggle.focus();
  };
  toggle.addEventListener('click', () => setSheet(sheet.hidden));
  for (const head of sheet.querySelectorAll('button.egh-sheet__head')) {
    head.addEventListener('click', () => {
      const on = head.getAttribute('aria-expanded') !== 'true';
      head.setAttribute('aria-expanded', String(on));
      target(head).hidden = !on;
    });
  }
  sheet.addEventListener('click', (e) => {
    if (e.target.closest('a[href]')) setSheet(false, { focus: false });
  });
  desktop.addEventListener('change', (e) => {
    if (e.matches && !sheet.hidden) setSheet(false, { focus: false });
    if (!e.matches) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (openBtn) {
        close(openBtn, { focus: true });
        e.stopImmediatePropagation();
      } else if (!sheet.hidden) {
        setSheet(false);
        e.stopImmediatePropagation();
      }
      return;
    }
    // keep Tab inside the open sheet
    if (e.key === 'Tab' && !sheet.hidden) {
      const list = focusables();
      const i = list.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        list[list.length - 1].focus();
      } else if (!e.shiftKey && i === list.length - 1) {
        e.preventDefault();
        list[0].focus();
      }
    }
  });
}
