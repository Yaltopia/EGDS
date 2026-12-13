<!-- PR title must follow Conventional Commits, e.g. `feat(react): add DateInput with Ethiopian calendar` -->

## What and why

<!-- Link the issue or accepted RFC: Closes #123 / RFC docs/rfcs/0007-... -->

## How it was tested

<!-- Commands run, browsers, assistive technology used. -->

## Contribution checklist (required — see CONTRIBUTING.md)

- [ ] Every commit is signed off (`git commit -s`) under the [DCO](../DCO)
- [ ] I have the right to contribute this work under MIT (code) / CC BY 4.0 (docs)
- [ ] No national emblem, ministry logos, real personal data or credentials are included
- [ ] New source files carry an `SPDX-License-Identifier` header
- [ ] `pnpm check` passes locally
- [ ] A changeset is added (`pnpm changeset`) if a published package changed
- [ ] This PR does one thing, is linked to an issue, and is up to date with `main`
- [ ] No new dependency, or the reason, size and licence are given above (Rule 5)
- [ ] No breaking change, or it has an accepted RFC, `!` in the title and a migration note (Rule 15)

### Components (required for new or changed components)

- [ ] The [definition of done](../docs/contributing/definition-of-done.md) is met, or the items that don't apply are explained above
- [ ] Every state is built and shown in the explorer (hover, focus, active, disabled, error, loading as they apply)
- [ ] Colours from tokens and logical properties only (`pnpm check:css`), and within the size budget (`pnpm check:size`)
- [ ] Tested in the [supported browsers](../docs/browser-support.md) — which: \_\_\_

### Accessibility (required for UI changes)

- [ ] Keyboard-only: everything is reachable, operable and has a visible focus state
- [ ] Screen reader tested (NVDA, VoiceOver or TalkBack) — which: \_\_\_
- [ ] axe-core test added and passing; no new contrast pairs below WCAG 2.2 AA
- [ ] Works at 200% zoom and 320px width

### Localisation (required for UI changes)

- [ ] Tested with Ethiopic (Ge'ez) script text, e.g. Amharic or Tigrinya
- [ ] Tested with long Latin-script text, e.g. Afaan Oromoo or Somali
- [ ] No hard-coded user-facing strings in components
- [ ] Changed text in any language has, or has asked for, a review by a native-speaker reviewer who did not write it
- [ ] Untranslated text is shown in English and marked `lang="en"`, not as a draft presented as final
