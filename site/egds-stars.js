// Fills in the GitHub star count from /stars.json (written at deploy time by scripts/site/update-stars.mjs).
// Same-origin only: visitors' browsers never call GitHub. Without JavaScript the links still go to the repository.
const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '')}k` : String(n));
fetch(new URL('./stars.json', import.meta.url))
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => {
    if (!d || typeof d.stars !== 'number') return;
    for (const a of document.querySelectorAll('a.eg-gh')) {
      if (a.querySelector('.eg-stars')) continue;
      const s = document.createElement('span');
      s.className = 'eg-stars';
      s.setAttribute('aria-hidden', 'true');
      s.innerHTML = '<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor"><path d="M8 .25a.75.75 0 0 1 .67.42l1.88 3.8 4.2.61a.75.75 0 0 1 .41 1.28l-3.04 2.96.72 4.18a.75.75 0 0 1-1.09.79L8 12.33l-3.75 1.97a.75.75 0 0 1-1.09-.79l.72-4.18L.84 6.37a.75.75 0 0 1 .41-1.28l4.2-.61L7.33.67A.75.75 0 0 1 8 .25z"/></svg>';
      s.append(d.stars > 0 ? fmt(d.stars) : 'Star');
      a.append(s);
      a.setAttribute('aria-label', d.stars > 0 ? `EGDS on GitHub, ${d.stars} ${d.stars === 1 ? 'star' : 'stars'}` : 'Star EGDS on GitHub');
      a.title = 'Star EGDS on GitHub';
    }
  })
  .catch(() => {});
