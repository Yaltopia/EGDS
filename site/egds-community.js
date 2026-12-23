// Fills in community numbers (GitHub stars, open issues, …) from ./community.json, written at deploy time by
// scripts/site/update-community.mjs. Same-origin only: visitors' browsers never call GitHub.
// Without JavaScript, every link still works; only the numbers are missing.
const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '')}k` : String(n));
const STAR =
  '<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor"><path d="M8 .25a.75.75 0 0 1 .67.42l1.88 3.8 4.2.61a.75.75 0 0 1 .41 1.28l-3.04 2.96.72 4.18a.75.75 0 0 1-1.09.79L8 12.33l-3.75 1.97a.75.75 0 0 1-1.09-.79l.72-4.18L.84 6.37a.75.75 0 0 1 .41-1.28l4.2-.61L7.33.67A.75.75 0 0 1 8 .25z"/></svg>';

fetch(new URL('./community.json', import.meta.url))
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => {
    if (!d) return;
    // the header's star button: the count after "Star"
    if (typeof d.stars === 'number') {
      for (const n of document.querySelectorAll('[data-stars]')) {
        n.innerHTML = STAR;
        n.append(fmt(d.stars));
        const sr = document.createElement('span');
        sr.className = 'sr-only';
        sr.textContent = d.stars === 1 ? ' star' : ' stars';
        n.append(sr);
        n.hidden = false;
      }
    }
    // star badge next to other GitHub links
    if (typeof d.stars === 'number') {
      for (const a of document.querySelectorAll('a.eg-gh')) {
        if (a.querySelector('.eg-stars')) continue;
        const s = document.createElement('span');
        s.className = 'eg-stars';
        s.innerHTML = STAR;
        s.firstElementChild.setAttribute('aria-hidden', 'true');
        s.append(d.stars > 0 ? fmt(d.stars) : 'Star');
        if (d.stars > 0) {
          const sr = document.createElement('span');
          sr.className = 'sr-only';
          sr.textContent = d.stars === 1 ? ' star' : ' stars';
          s.append(sr);
        }
        a.append(s);
        a.title = 'Star EGDS on GitHub';
      }
    }
    // numbers on the contribute hub
    for (const a of document.querySelectorAll('[data-community]')) {
      const n = d[a.dataset.community];
      if (typeof n !== 'number') continue;
      a.querySelector('.ct-stat__n').textContent = fmt(n);
      a.querySelector('.ct-stat__n').removeAttribute('aria-hidden');
      a.classList.add('is-live');
    }
  })
  .catch(() => {});
