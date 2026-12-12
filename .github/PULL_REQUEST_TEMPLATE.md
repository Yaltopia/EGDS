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

### Accessibility (required for UI changes)

- [ ] Keyboard-only: everything is reachable, operable and has a visible focus state
- [ ] Screen reader tested (NVDA, VoiceOver or TalkBack) — which: \_\_\_
- [ ] axe-core test added and passing; no new contrast pairs below WCAG 2.2 AA
- [ ] Works at 200% zoom and 320px width

### Localisation (required for UI changes)

- [ ] Tested with Ethiopic (Ge'ez) script text, e.g. Amharic or Tigrinya
- [ ] Tested with long Latin-script text, e.g. Afaan Oromoo or Somali
- [ ] No hard-coded user-facing strings in components
