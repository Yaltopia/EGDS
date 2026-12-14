# EGDS rules for AI coding assistants

Save this file in your project as AGENTS.md (Codex, Copilot, Cursor, Gemini and most assistants), CLAUDE.md (Claude Code), .github/copilot-instructions.md or .cursor/rules/egds.mdc. The assistant then follows EGDS in every session.

Build Ethiopian public-service websites with the Ethiopian Government Design System (EGDS): https://egds.yaltopia.com. Read https://egds.yaltopia.com/llms-full.txt for the HTML and usage rules of every component before writing any. Follow these rules.

Setup
1. Download these files into the project's static folder (for example public/css/egds/) and load them in this order in the base layout. Do not hotlink them.
   - https://egds.yaltopia.com/vendor/egds/tokens.css (design tokens)
   - https://egds.yaltopia.com/vendor/egds/styles.css (stable components)
   - https://egds.yaltopia.com/egds-drafts.css (draft components, only if a page uses one)
2. Self-host the Noto Sans Ethiopic font (SIL Open Font License 1.1) and use it through the tokens: font-family: var(--egds-font-family-base).
3. Set <html lang> to the page language (am, om, ti, so, aa or en), and lang on any passage in another language.

Components
4. Take every component's HTML from https://egds.yaltopia.com/en/components/ and keep its classes (egds-*), ARIA attributes and structure exactly. Change only the text.
5. In Laravel Blade, Django, Rails or any server template, put each component in a partial and escape all text with the template engine.
6. In React, once the packages are published on npm, install one package per component: pnpm add @egds/tokens @egds/react-button, then import '@egds/tokens/tokens.css', import '@egds/react-button/styles.css' and import { Button } from '@egds/react-button'. Until they are published, use the HTML.
7. If EGDS has no component for a need, build it from EGDS tokens only, and tell me that it is not an EGDS component.

Rules
8. Meet WCAG 2.2 AA: a visible label on every field, errors linked with aria-describedby and listed in an error summary, targets at least 44px, the focus ring never removed, never colour alone.
9. Write plain language in every language the service supports. Show dates in the Ethiopian calendar first, amounts in birr, phone numbers as +251.
10. Do not use the national emblem, the flag or any agency logo, and do not present the site as an official government product unless the institution owns it.
11. For the institution's colours, use the theme generator at https://egds.yaltopia.com/en/themes/ and override only the tokens it gives.
