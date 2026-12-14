// SPDX-License-Identifier: MIT
/**
 * The working languages, and the markup of the language switcher: a native <details> disclosure,
 * so it opens and closes without JavaScript. Kept apart so registry.mjs and registry-states.mjs
 * can both use it without importing each other.
 */

/** Preview languages, each named in its own script. */
export const LANGS = [
  { code: 'am', name: 'አማርኛ' },
  { code: 'om', name: 'Afaan Oromoo' },
  { code: 'ti', name: 'ትግርኛ' },
  { code: 'so', name: 'Af-Soomaali' },
  { code: 'aa', name: 'Qafaraf' },
  { code: 'en', name: 'English' },
];

const CHECK =
  '<svg class="egds-lang__check" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/**
 * Language switcher markup.
 * The trigger carries an Ethiopic and a Latin letter instead of a flag or a globe, and always says
 * "Language" in English beside the page language's word, so someone who cannot read the current
 * script can still find their way back.
 * @param {Record<string, string>} t sample strings (t.language, t.langCode)
 * @param {{ open?: boolean, focus?: 'trigger' | string, label?: string }} [opts]
 *   focus: 'trigger', or a language code to show that link focused (documentation only)
 */
export function languageSwitcher(t, { open = false, focus, label = t.language } = {}) {
  const now = LANGS.find((l) => l.code === t.langCode) ?? LANGS.at(-1);
  const en = (t.langCode ?? now.code) === 'en' ? '' : ` <span class="egds-lang__en" lang="en">· Language</span>`;
  const item = (l) => {
    const current = l.code === now.code;
    const state = focus === l.code ? ' data-state="focus"' : '';
    return `      <li><a href="#" lang="${l.code}" hreflang="${l.code}"${current ? ' aria-current="true"' : ''}${state}><span class="egds-lang__name">${l.name}</span>${current ? CHECK : `<span class="egds-lang__code" aria-hidden="true">${l.code.toUpperCase()}</span>`}</a></li>`;
  };
  return `<nav class="egds-lang" aria-label="${label}">
  <details class="egds-lang__menu"${open ? ' open' : ''}>
    <summary class="egds-lang__trigger"${focus === 'trigger' ? ' data-state="focus"' : ''}>
      <span class="egds-lang__glyph" aria-hidden="true"><span lang="am">አ</span><span lang="en">A</span></span>
      <span class="egds-lang__text"><span class="egds-lang__label">${t.language}${en}</span><span class="egds-lang__current" lang="${now.code}">${now.name}</span></span>
    </summary>
    <ul class="egds-lang__list">
${LANGS.map(item).join('\n')}
    </ul>
  </details>
</nav>`;
}
