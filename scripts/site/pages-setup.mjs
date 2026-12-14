// SPDX-License-Identifier: MIT
/**
 * The setup guide (/get-started/): a prompt to paste into an AI coding assistant at the top, then
 * the same setup by hand: styles, language and fonts, components in HTML, server templates, React,
 * a theme and the checks. English for now; other languages show a note.
 */
export const SITE = 'https://egds.yaltopia.com';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The rules an assistant follows: in the prompt, in llms-full.txt and in the rules file (llms.mjs). */
export const AI_RULES = `Build Ethiopian public-service websites with the Ethiopian Government Design System (EGDS): ${SITE}. Read ${SITE}/llms-full.txt for the HTML and usage rules of every component before writing any. Follow these rules.

Setup
1. Download these files into the project's static folder (for example public/css/egds/) and load them in this order in the base layout. Do not hotlink them.
   - ${SITE}/vendor/egds/tokens.css (design tokens)
   - ${SITE}/vendor/egds/styles.css (stable components)
   - ${SITE}/egds-drafts.css (draft components, only if a page uses one)
2. Self-host the Noto Sans Ethiopic font (SIL Open Font License 1.1) and use it through the tokens: font-family: var(--egds-font-family-base).
3. Set <html lang> to the page language (am, om, ti, so, aa or en), and lang on any passage in another language.

Components
4. Take every component's HTML from ${SITE}/en/components/ and keep its classes (egds-*), ARIA attributes and structure exactly. Change only the text.
5. In Laravel Blade, Django, Rails or any server template, put each component in a partial and escape all text with the template engine.
6. In React, once the packages are published on npm, install one package per component: pnpm add @egds/tokens @egds/react-button, then import '@egds/tokens/tokens.css', import '@egds/react-button/styles.css' and import { Button } from '@egds/react-button'. Until they are published, use the HTML.
7. If EGDS has no component for a need, build it from EGDS tokens only, and tell me that it is not an EGDS component.

Rules
8. Meet WCAG 2.2 AA: a visible label on every field, errors linked with aria-describedby and listed in an error summary, targets at least 44px, the focus ring never removed, never colour alone.
9. Write plain language in every language the service supports. Show dates in the Ethiopian calendar first, amounts in birr, phone numbers as +251.
10. Do not use the national emblem, the flag or any agency logo, and do not present the site as an official government product unless the institution owns it.
11. For the institution's colours, use the theme generator at ${SITE}/en/themes/ and override only the tokens it gives.`;

/** The prompt people copy into Claude, ChatGPT, Copilot, Cursor or any other coding assistant. */
export const AI_PROMPT = `You are helping me build an Ethiopian public-service website. ${AI_RULES}
12. Save these rules in the project as AGENTS.md (or CLAUDE.md for Claude Code) from ${SITE}/egds-rules.md, so they apply in later sessions.

Start by asking me which pages the service needs and which languages it must support.`;

const step = (n, title, body) => `<li class="su-step" id="step-${n}"><span class="su-step__n" aria-hidden="true">${n}</span><div class="su-step__b"><h2>${title}</h2>${body}</div></li>`;
const code = (lang, src) => `<pre class="su-code" tabindex="0"><code data-lang="${lang}">${esc(src)}</code></pre>`;

export function setupPage(lang, { head, tail }) {
  const note = lang === 'en' || lang === 'aa' ? '' : `<p class="doc-note">This page is in English. <a href="../translations/index.html">Help translate EGDS</a>.</p>`;
  const steps = [
    step(1, 'Add the styles', `<p>Download the token and component stylesheets into your project and load them in this order. Self-host them; do not link to this website.</p>
${code('html', `<link rel="stylesheet" href="/css/egds/tokens.css">
<link rel="stylesheet" href="/css/egds/styles.css">
<!-- only if a page uses a draft component -->
<link rel="stylesheet" href="/css/egds/egds-drafts.css">`)}
<p class="su-files"><a href="../../vendor/egds/tokens.css" download>tokens.css</a> <a href="../../vendor/egds/styles.css" download>styles.css</a> <a href="../../egds-drafts.css" download>egds-drafts.css</a></p>`),
    step(2, 'Set the language and the fonts', `<p>Give every page its language, and mark any passage in another language. Screen readers choose their voice from it, and EGDS gives Amharic and Tigrinya more line height through it.</p>
${code('html', `<html lang="am">
  …
  <p>የንግድ ፈቃድ ማመልከቻ <span lang="en">(Business licence application)</span></p>`)}
<p>Self-host Noto Sans Ethiopic or a typeface from Font.et. The tokens already name it: <code>font-family: var(--egds-font-family-base)</code>.</p>`),
    step(3, 'Copy components from the explorer', `<p>Open a component in the <a href="../components/index.html">component explorer</a>, choose your language, and copy its HTML. Keep the <code>egds-</code> classes and the ARIA attributes as they are; change only the text.</p>
${code('html', `<button class="egds-button egds-button--primary" type="submit">ቀጥል</button>`)}`),
    step(4, 'Use it in Laravel, Django or Rails', `<p>The HTML works as it is in any server template. Put each component in a partial and let the template engine escape the text.</p>
${code('blade', `{{-- resources/views/components/egds/button.blade.php --}}
<button class="egds-button egds-button--{{ $variant ?? 'primary' }}" type="{{ $type ?? 'button' }}">
  {{ $slot }}
</button>

<x-egds.button type="submit">{{ __('Continue') }}</x-egds.button>`)}`),
    step(5, 'Or use React', `<p>Each component is its own package: install only the ones you use, or <code>@egds/react</code> for all of them. They are not on npm yet; until the first release, use the HTML.</p>
${code('sh', `pnpm add @egds/tokens @egds/react-button`)}
${code('tsx', `import '@egds/tokens/tokens.css';
import '@egds/react-button/styles.css';
import { Button } from '@egds/react-button';

<Button variant="primary">ቀጥል</Button>`)}`),
    step(6, 'Use your institution’s colour', `<p>Make a theme with the <a href="../themes/index.html">theme generator</a>. It checks contrast and gives you a few CSS variables; load them after <code>tokens.css</code>.</p>`),
    step(7, 'Check before you publish', `<ul><li>Test every page with a keyboard only, and with TalkBack on an Android phone.</li><li>Run an automated check such as axe, and fix every WCAG 2.2 AA failure.</li><li>Read every page in each language with a native speaker.</li><li>Follow the <a href="../design-guide/index.html">design guide</a> for colour, type, layout and trust.</li></ul>`),
  ].join('\n');
  return `${head}<main id="top" class="doc-page su"><div class="wrap" lang="en">
<header class="su-head"><p class="ct-eyebrow">Setup guide</p><h1>Get started with EGDS</h1>
<p class="su-lede">Set up EGDS in a new or existing website: plain HTML, Laravel and other server templates, or React. About ten minutes by hand, or one prompt with an AI coding assistant.</p></header>
${note}
<section class="su-ai" aria-labelledby="su-ai-h">
<div class="su-ai__head"><div><h2 id="su-ai-h">Set up with an AI assistant</h2><p>Paste this prompt into Claude, ChatGPT, Copilot, Cursor or another coding assistant. It tells the assistant where the files are and which rules to follow. Check what it writes, as you would any code.</p></div>
<button class="btn btn--primary su-copy" type="button" data-copy="su-prompt"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="5" width="9" height="9" rx="2"/><path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5"/></svg><span>Copy prompt</span></button></div>
<pre class="su-prompt" id="su-prompt" tabindex="0"><code>${esc(AI_PROMPT)}</code></pre>
<p class="su-copied" role="status" data-copied></p>
<div class="su-ai__more">
<h3>Keep the rules in your project</h3>
<p>Save the rules file in your project so every session follows EGDS without pasting the prompt again. Name it for your assistant: <code>AGENTS.md</code> for Codex, Copilot, Cursor, Gemini and most others, <code>CLAUDE.md</code> for Claude Code, <code>.github/copilot-instructions.md</code> or <code>.cursor/rules/egds.mdc</code>.</p>
${code('sh', `curl -o AGENTS.md ${SITE}/egds-rules.md`)}
<p class="su-files"><a href="../../egds-rules.md" download>egds-rules.md</a> <a href="../../llms.txt">llms.txt</a> <a href="../../llms-full.txt">llms-full.txt</a></p>
<p>Assistants that read the web can also start from <a href="../../llms.txt">llms.txt</a>, an index of EGDS, or <a href="../../llms-full.txt">llms-full.txt</a>, every component's HTML and rules in one file.</p>
</div>
</section>
<h2 class="su-manual">Set up by hand</h2>
<ol class="su-steps" role="list">${steps}</ol>
</div></main>${tail.replace('</body>', '<script type="module" src="../../setup.js"></script></body>')}`;
}
