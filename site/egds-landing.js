// SPDX-License-Identifier: MIT
// The home page's component bento: the language buttons above it redraw every tile in another language,
// from the <template>s build-components.mjs writes beside it. Without JavaScript the buttons stay hidden
// and the tiles show the page's own language.
for (const bento of document.querySelectorAll('[data-lp-bento]')) {
  const bar = bento.querySelector('[data-lp-langs]');
  const canvases = [...bento.querySelectorAll('[data-lp-tile]')];
  const buttons = [...bar.querySelectorAll('[data-lp-lang]')];
  // the page's own language, kept from the first render
  const own = buttons.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.lpLang;
  const parts = new Map([[own, { pl: canvases[0]?.lang, html: canvases.map((c) => c.innerHTML) }]]);
  for (const tpl of bento.querySelectorAll('template[data-lp-tpl]')) {
    const html = [...tpl.content.querySelectorAll('[data-lp-part]')].map((p) => p.innerHTML);
    parts.set(tpl.dataset.lpTpl, { pl: tpl.dataset.lpPl, html });
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const show = (code) => {
    const set = parts.get(code);
    if (!set) return;
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.lpLang === code));
    canvases.forEach((c, i) => {
      c.lang = set.pl;
      c.innerHTML = set.html[i];
      if (!reduce.matches) {
        c.classList.remove('is-swap');
        void c.offsetWidth;
        c.classList.add('is-swap');
      }
    });
  };
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lp-lang]');
    if (b) show(b.dataset.lpLang);
  });
  bar.hidden = false;
}
