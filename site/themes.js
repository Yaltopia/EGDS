// SPDX-License-Identifier: MIT
// Theme generator: one brand colour in, EGDS tokens out, every text pair kept at WCAG 2.2 AA.
const $ = (s, r = document) => r.querySelector(s);
const form = $('[data-th-form]');
const stage = $('[data-th-stage]');
const hexIn = $('#th-hex');
const pick = $('#th-pick');
const nameIn = $('#th-name');
const report = $('[data-th-report]');
const cssOut = $('[data-th-css]');
const jsonOut = $('[data-th-json]');

const WHITE = '#FFFFFF';
const INK = '#1B1F24';
const SURFACE_MUTED = '#F6F7F8';
const BLUE = '#0F47AF';

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const norm = (v) => {
  const m = String(v).trim().replace(/^#?/, '#').match(/^#([0-9a-f]{6})$/i);
  return m ? `#${m[1].toUpperCase()}` : null;
};
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => `#${c.map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, '0')).join('').toUpperCase()}`;
const lum = (h) => {
  const [r, g, b] = rgb(h).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
// mix toward black (t > 0) or white (t < 0)
const shade = (h, t) => hex(rgb(h).map((v) => (t >= 0 ? v * (1 - t) : v + (255 - v) * -t)));
/** Darken until the colour reaches `min` against `bg`. */
function darkenTo(h, bg, min) {
  let c = h;
  for (let i = 0; i < 100 && ratio(c, bg) < min; i++) c = shade(c, 0.03);
  return c;
}
const tint = (h, t) => shade(h, -t);

function build(base, opts) {
  const primary = darkenTo(base, WHITE, 4.5);
  const hover = darkenTo(shade(primary, 0.22), WHITE, 7);
  const link = opts.link === 'brand' ? darkenTo(primary, SURFACE_MUTED, 4.5) : BLUE;
  const linkHover = shade(link, 0.25);
  const subtle = tint(primary, 0.9);
  const radius = { sharp: ['0.125rem', '0.125rem', '0.25rem', '0.375rem'], soft: ['0.25rem', '0.375rem', '0.5rem', '0.75rem'], round: ['0.375rem', '0.625rem', '0.875rem', '1.25rem'] }[opts.radius];
  const tokens = {
    'color-action-primary': primary,
    'color-action-primary-hover': hover,
    'color-action-primary-text': WHITE,
    'color-brand-subtle': subtle,
    'color-link': link,
    'color-link-hover': linkHover,
    'color-focus-ring': link === BLUE ? BLUE : darkenTo(link, WHITE, 3),
    'radius-sm': radius[0],
    'radius-md': radius[1],
    'radius-lg': radius[2],
    'radius-xl': radius[3],
  };
  const checks = [
    ['Button text on the brand colour', WHITE, primary, 4.5],
    ['Button text on hover', WHITE, hover, 4.5],
    ['Links on white', link, WHITE, 4.5],
    ['Links on light grey', link, SURFACE_MUTED, 4.5],
    ['Brand colour as a control edge', primary, WHITE, 3],
    ['Body text on the brand tint', INK, subtle, 4.5],
  ].map(([label, fg, bg, min]) => ({ label, r: ratio(fg, bg), min }));
  return { primary, changed: primary !== base, tokens, checks };
}

// ---------------------------------------------------------------- compare: the same page in the EGDS default, wiped over yours
const wipe = $('[data-th-wipe]');
const cmp = $('[data-th-cmp]');
let base = null;
function refreshBase() {
  if (!wipe) return;
  base?.remove();
  base = stage.cloneNode(true);
  base.removeAttribute('style');
  base.removeAttribute('data-th-stage');
  base.classList.add('th-stage--base');
  base.setAttribute('aria-hidden', 'true');
  base.inert = true;
  for (const el of base.querySelectorAll('[id]')) el.removeAttribute('id');
  for (const el of base.querySelectorAll('[for], [aria-labelledby], [aria-describedby], [aria-controls]')) {
    for (const a of ['for', 'aria-labelledby', 'aria-describedby', 'aria-controls']) el.removeAttribute(a);
  }
  for (const el of base.querySelectorAll('input[name]')) el.name = `${el.name}-base`;
  wipe.append(base);
}
const setCmp = () => {
  const v = Number(cmp.value);
  wipe.style.setProperty('--cmp', `${v}%`);
  wipe.style.setProperty('--cmp-on', v > 0 ? '1' : '0');
  cmp.setAttribute('aria-valuetext', v === 0 ? 'Your theme only' : v === 100 ? 'EGDS default only' : `EGDS default on the left ${v}%, your theme on the right`);
};
if (cmp) {
  $('[data-th-compare]').hidden = false;
  cmp.addEventListener('input', setCmp);
  setCmp();
}

// ---------------------------------------------------------------- width: desktop or a 390px phone
const frame = $('[data-th-frame]');
for (const b of document.querySelectorAll('[data-th-width]')) {
  b.addEventListener('click', () => {
    for (const o of document.querySelectorAll('[data-th-width]')) o.setAttribute('aria-pressed', String(o === b));
    frame.classList.toggle('is-phone', b.dataset.thWidth === 'phone');
  });
}

function render() {
  const base = norm(hexIn.value);
  hexIn.setAttribute('aria-invalid', String(!base));
  if (!base) {
    report.innerHTML = '<p class="th-err">Enter a six-digit hex colour, like #056B26.</p>';
    return;
  }
  pick.value = base.toLowerCase();
  const opts = { radius: form.radius.value, link: form.link.value };
  const t = build(base, opts);
  for (const [k, v] of Object.entries(t.tokens)) stage.style.setProperty(`--egds-${k}`, v);
  const inst = nameIn.value.trim() || 'Example Institution';
  for (const el of stage.querySelectorAll('[data-th-inst]')) el.textContent = inst;
  const host = $('[data-th-host]', stage);
  if (host) host.textContent = inst.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'example-institution';
  refreshBase();
  report.innerHTML = `${t.changed ? `<p class="th-adj">${base} is too light for white text, so the theme uses <strong>${t.primary}</strong>.</p>` : ''}
<table class="th-checks"><caption>Contrast (WCAG 2.2 AA)</caption><thead><tr><th scope="col">Pair</th><th scope="col">Ratio</th><th scope="col">Needs</th></tr></thead><tbody>
${t.checks.map((c) => `<tr><td>${c.label}</td><td>${c.r.toFixed(2)}:1</td><td>${c.r >= c.min ? '✓' : '✗'} ${c.min}:1</td></tr>`).join('')}</tbody></table>`;
  const slug = inst.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'theme';
  cssOut.textContent = `/* ${inst}: EGDS theme. Load after @egds/tokens/tokens.css. */\n:root {\n${Object.entries(t.tokens).map(([k, v]) => `  --egds-${k}: ${v};`).join('\n')}\n}\n`;
  const json = {};
  for (const [k, v] of Object.entries(t.tokens)) {
    const [group, ...rest] = k.split('-');
    (json[group] ??= {})[rest.join('-')] = { $value: v };
  }
  jsonOut.textContent = JSON.stringify({ $description: `${inst} theme (${slug})`, ...json }, null, 2);
}

for (const b of document.querySelectorAll('.th-preset')) {
  b.addEventListener('click', () => {
    for (const o of document.querySelectorAll('.th-preset')) o.setAttribute('aria-pressed', String(o === b));
    hexIn.value = b.dataset.hex;
    render();
  });
}
pick.addEventListener('input', () => {
  hexIn.value = pick.value.toUpperCase();
  render();
});
form.addEventListener('input', (e) => {
  if (e.target !== pick) render();
});
form.addEventListener('submit', (e) => e.preventDefault());

const tabs = [...document.querySelectorAll('.th-tabs [role="tab"]')];
const showTab = (tab) => {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  }
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => showTab(t));
  t.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    const n = tabs[(i + d + tabs.length) % tabs.length];
    showTab(n);
    n.focus();
  });
});
$('[data-th-copy]').addEventListener('click', async () => {
  const visible = $('.th-code:not([hidden]) code').textContent;
  const msg = $('[data-th-copied]');
  try {
    await navigator.clipboard.writeText(visible);
    msg.textContent = 'Copied.';
  } catch {
    msg.textContent = 'Select the code and copy it.';
  }
});
render();
