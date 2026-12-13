# Definition of done for a component

A component or pattern is done when every item below is true. Reviewers use this list. If an item does not apply, say why in the pull request. This list is part of [CONTRIBUTING.md Rule 12](../../CONTRIBUTING.md#rule-12-definition-of-done).

Items marked _(checked)_ are checked by `pnpm check` and CI. The rest are checked in review.

## 1. Agreed before code

- [ ] There is an issue made with the **Component or pattern proposal** form.
- [ ] The RFC is accepted and merged in [`docs/rfcs/`](../rfcs/) (Rule 8).
- [ ] The pull request links the issue and the RFC.

## 2. Code

- [ ] The component lives in `packages/react/src/components/Name/` and is exported from `src/index.ts`.
- [ ] It has a subpath export (`"./name"`) in `packages/react/package.json`. _(checked: package exports test)_
- [ ] Every new source file has an `SPDX-License-Identifier` header. _(checked)_
- [ ] Every user-facing string is a prop with an English default. Nothing is hard-coded.
- [ ] It uses native HTML elements first, and ARIA only where HTML has no equivalent.
- [ ] It does not inject raw HTML and does not build code from strings. _(checked: lint)_
- [ ] It adds no runtime dependency, or a maintainer approved the dependency in the PR (Rule 5.4).

## 3. Styles

- [ ] Styles are in `packages/react/src/css/name.css`, with `.egds-name` classes, and are listed in `packages/react/scripts/css.mjs`. _(checked: package exports test)_
- [ ] Colours come from `--egds-*` tokens only. No hex, `rgb()` or named colours. _(checked: `pnpm check:css`)_
- [ ] Layout uses logical properties (`margin-inline-start`, `inset-block-start`), not `left`, `right`, `top`, `bottom`, `width` or `height`. _(checked: `pnpm check:css`)_
- [ ] Spacing, radius, type size and motion use tokens. Raw px values are only for hairlines, such as a 1px border or a 2px focus offset.
- [ ] It uses the shared focus style and does not override it.
- [ ] Motion stops under `prefers-reduced-motion`. It stays usable in forced colours (Windows High Contrast).
- [ ] It stays within the size budget. _(checked: `pnpm check:size`)_

## 4. States

Every state that applies is built, shown in the explorer and tested:

- [ ] default, hover, focus, active (pressed)
- [ ] disabled, using its own colours rather than opacity
- [ ] error or invalid, with a text message, not colour alone
- [ ] loading or busy, announced to screen readers
- [ ] empty, and with very long content
- [ ] `[data-state]` hooks so each state can be shown statically in documentation

## 5. Tests

- [ ] Behaviour tests in `packages/react/test/` with Testing Library, in a `describe('Name', …)` block named after the component folder. _(checked)_
- [ ] A keyboard test: Tab, Shift+Tab, Enter, Space, Escape and the arrow keys, as the pattern needs.
- [ ] `expectNoA11yViolations` (axe-core) on the default and the error state. _(checked: the block calls it)_
- [ ] A test that renders Ethiopic text, for example Amharic. _(checked)_
- [ ] New colour pairs are added to `packages/tokens/test/contrast.test.ts`. _(checked: `pnpm test`)_

## 6. Manual checks (recorded in the pull request)

- [ ] Keyboard only: everything can be reached and used, focus is always visible and never trapped.
- [ ] At least one screen reader: NVDA, JAWS, VoiceOver or TalkBack. Say which, and how Amharic text was announced.
- [ ] 320 CSS px wide with no horizontal scrolling, and 200% text zoom with nothing cut off.
- [ ] Ethiopic text (Amharic or Tigrinya) and long Latin text (Afaan Oromoo or Somali, 40% longer than English) both fit.
- [ ] Ethiopic text has no faux bold or italic, and Ethiopic punctuation is kept.
- [ ] Tested in the browsers in [docs/browser-support.md](../browser-support.md), including one low-end Android phone or an emulated one.
- [ ] Works, or fails safely, before JavaScript loads.

## 7. Documentation and site

- [ ] A guidance page `docs/components/name.md`: when to use, when not to use, how it works, accessibility notes, examples.
- [ ] An explorer entry in `scripts/site/registry*.mjs` with a preview, code, states and usage policy. `pnpm site:build` has been run. _(checked: `pnpm site:check`)_
- [ ] Sample text for all six languages (en, am, om, ti, so, aa). A language with no reviewed text shows the English text marked `lang="en"`. Draft text is never shown as final (Rule 7.7).
- [ ] Examples use fictional data and carry no emblem or agency logo (Rule 9).

## 8. Release

- [ ] A changeset describes the change for users (`pnpm changeset`). _(checked in CI)_
- [ ] A new component is a `minor` change. A breaking change follows Rule 15.
