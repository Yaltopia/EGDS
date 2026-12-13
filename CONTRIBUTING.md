# Contributing to the Ethiopian Government Design System

Thank you for helping build better public digital services for Ethiopia. This document is the **contribution law** of the project. Every contribution — code, design, documentation, translation, research — is accepted only under these rules. Many of them are enforced automatically by CI and cannot be bypassed; the rest are enforced in review.

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## New here? Start in 10 minutes

You don't have to read all 16 rules before your first contribution. Most of them are checked automatically, and reviewers will help you with the rest.

1. **Pick something small.** Issues labelled [`good first issue`](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3A%22good+first+issue%22) are scoped for newcomers. Issues labelled [`help wanted`](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3A%22help+wanted%22) are bigger. Comment on the issue to say you're taking it.
2. **Open a ready-made environment.** On the repository page, choose **Code → Codespaces → Create codespace on main**. The dev container installs everything and opens the site preview. Or set it up locally (see [Setup](#setup)).
3. **Make the change, then run `pnpm check`.**
4. **Commit with `git commit -s`.** The `-s` adds the sign-off line that Rule 2 requires.
5. **Open a pull request.** The template lists what reviewers look for. Draft pull requests are welcome if you want early feedback.

You don't write code? You can still:

- **Review a language:** see [docs/translations.md](docs/translations.md).
- **Test with a screen reader, a keyboard or a slow phone:** report what you find with the **Accessibility** issue form.
- **Send examples of real Ethiopian public-service pages:** what works and what doesn't.

Every merged contributor is credited on the website's attribution page.

---

## Part 1 — The rules

### Rule 1. Licensing of contributions

1.1 All **code** (`packages/`, `scripts/`, config) is licensed under the [MIT License](LICENSES/MIT.txt).
1.2 All **documentation, guidance and design assets** (`docs/`, `*.md`, design files) are licensed under [Creative Commons Attribution 4.0](LICENSES/CC-BY-4.0.txt).
1.3 You keep the copyright to your contribution. You license it to everyone under the licences above (inbound = outbound). There is **no CLA**.
1.4 You must not contribute anything you do not have the right to license this way: code copied from proprietary products, closed-source design kits, paid fonts or icons, or your employer's work without their permission.
1.5 Code or assets from other open-source projects may be included only if their licence is on the allowlist (Rule 5) and their copyright notice is preserved in the file and listed in [NOTICE](NOTICE).

### Rule 2. Developer Certificate of Origin (DCO) — _enforced by CI_

2.1 Every commit must be signed off, certifying the [Developer Certificate of Origin 1.1](DCO):

```
Signed-off-by: Your Name <you@example.com>
```

2.2 Use `git commit -s`. The sign-off email must match the commit author email.
2.3 Use your real name or a consistent, identifiable pseudonym. Anonymous contributions are not accepted.
2.4 Fix missing sign-offs with `git commit --amend -s --no-edit` or `git rebase --signoff origin/main`.
2.5 Pull requests with unsigned commits **cannot be merged** (`DCO` check).
2.6 Commits authored by GitHub's own automation (Dependabot and GitHub Actions) cannot certify the DCO and are exempt. Their pull requests still need the same reviews and checks.

### Rule 3. Commit and pull request format — _enforced by CI_

3.1 Commit messages and PR titles follow [Conventional Commits](https://www.conventionalcommits.org): `type(scope): summary`.
Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
Scopes: `tokens`, `react`, `docs`, `ci`, `deps`, `governance`, `a11y`, `i18n`, `release`, `repo`.
3.2 A breaking change uses `!` (`feat(react)!: …`) and a `BREAKING CHANGE:` footer, and requires an accepted RFC (Rule 8).
3.3 One logical change per pull request. PRs are **squash-merged**; the PR title becomes the commit on `main`.
3.4 Every PR that changes a published package includes a [changeset](.changeset/README.md) (`pnpm changeset`).
3.5 Keep PRs small. As a guide, under 400 changed lines, not counting generated site pages, lockfiles and tests. Split bigger work into a series of PRs that each leave `main` working.
3.6 Don't mix concerns. Formatting, refactoring, dependency updates and translations go in their own PRs, apart from features and fixes.
3.7 Your branch must be up to date with `main` before it can merge (_enforced by branch protection_). Update it with a merge or a rebase, then run `pnpm check` again.
3.8 Never force-push a branch that someone else is working on or reviewing. On your own branch, push new commits during review; the PR is squash-merged, so the history is tidied for you.
3.9 Name branches `type/short-description`, for example `feat/react-date-input` or `fix/tokens-link-contrast`.

### Rule 4. Quality gates — _enforced by CI_

A pull request is mergeable only when **all** of these pass:

| Gate                | Command               | What it enforces                                                                                            |
| ------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------- |
| Formatting          | `pnpm format:check`   | Prettier style                                                                                              |
| Lint                | `pnpm lint`           | TypeScript strict rules, `jsx-a11y` strict, React hooks                                                     |
| Licence headers     | `pnpm check:headers`  | `SPDX-License-Identifier` in every source file                                                              |
| Types               | `pnpm typecheck`      | `strict` TypeScript, no implicit `any`                                                                      |
| Tests               | `pnpm test`           | Unit tests, **WCAG 2.2 AA contrast** of every token pair, **axe-core** and Ethiopic text on every component |
| Build               | `pnpm build`          | Packages build cleanly                                                                                      |
| Component CSS       | `pnpm check:css`      | Colours from tokens only, logical properties only (Rule 13)                                                 |
| Size budget         | `pnpm check:size`     | Gzipped size of the packages (Rule 14)                                                                      |
| Dependency licences | `pnpm check:licenses` | Allowlist in Rule 5                                                                                         |
| Dependency review   | GitHub                | No known vulnerable (moderate+) or copyleft dependencies                                                    |
| CodeQL              | GitHub                | Static security analysis                                                                                    |
| DCO / PR title      | GitHub                | Rules 2 and 3                                                                                               |

Run everything locally with `pnpm check`. Git hooks (installed by `pnpm install`) check sign-off, commit format, formatting and headers before you push.

### Rule 5. Dependencies

5.1 Allowed licences: MIT, MIT-0, ISC, BSD-2-Clause, BSD-3-Clause, 0BSD, Apache-2.0, CC0-1.0, CC-BY-4.0, Unlicense, BlueOak-1.0.0, OFL-1.1 (fonts only).
5.2 **Forbidden** in any dependency: GPL, AGPL, LGPL, SSPL, BUSL, "Commons Clause", custom or missing licences. Government agencies and their vendors must be able to use the system without restriction.
5.3 Exceptions (e.g. weak copyleft for **test-only** tools that are never redistributed) need an issue labelled `licence-exception`, approval from a majority of maintainers, and an entry with its reason in [`scripts/check-licenses.mjs`](scripts/check-licenses.mjs).
5.4 Runtime dependencies of published packages must be kept to a minimum. Adding one needs maintainer approval in the PR. Explain why it can't be avoided, and give its size and maintenance status.
5.5 The lockfile is committed. CI installs with `--frozen-lockfile`.
5.6 Published packages must not make requests to other sites. No CDN-loaded scripts, styles or fonts, no analytics, no tracking and no telemetry. Government services must be able to decide what their pages load.
5.7 Published packages must stay within the size budget in [docs/browser-support.md](docs/browser-support.md) (_enforced by `pnpm check:size`_).
5.8 New development dependencies also need a reason in the PR. Prefer what Node.js and the existing tools already do. Dependabot updates follow the same review rules as any other PR.

### Rule 6. Accessibility is mandatory

6.1 Every component and pattern must meet **WCAG 2.2 level AA**. Accessibility barriers are bugs and are prioritised above new features.
6.2 Every component must have: full keyboard operation, a visible focus state using the shared focus tokens, correct semantics and ARIA (prefer native HTML), an axe-core test, and a 44×44px minimum target size.
6.3 New colour pairings must be added to `packages/tokens/test/contrast.test.ts`. Tokens that fail contrast cannot be merged.
6.4 UI changes need a manual test with at least one screen reader (NVDA, JAWS, VoiceOver or TalkBack), recorded in the PR.
6.5 Information must not be conveyed by colour alone. Motion must respect `prefers-reduced-motion`.

### Rule 7. Multilingual and local context

7.1 Components must render correctly in **Ethiopic (Ge'ez) script** (Amharic, Tigrinya, and others) and in Latin script (Afaan Oromoo, Somali, Afar, English). Test with both.
7.2 Components must not hard-code user-facing text. Every string is a prop with an English default that can be translated.
7.3 Use logical CSS properties (`inline-start`, not `left`) and design for text expansion of up to 40%.
7.4 Date components must support the **Ethiopian calendar** as well as the Gregorian calendar, as described in [docs/localisation.md](docs/localisation.md).
7.5 Design for low-bandwidth networks and low-end Android devices: no large runtime dependencies, no web fonts required to render content, and pages must work before JavaScript loads where possible.
7.6 Translations follow [docs/translations.md](docs/translations.md). A language reviewer must be a native or fluent speaker and must not be the person who wrote the text.
7.7 Draft or unreviewed text is never shown as final. Where a language has no reviewed text yet, show the English text marked `lang="en"`.
7.8 Use the same word for the same thing across the whole site and every component. To change an established term in a language, open a **Translation** issue first, because the change must be made everywhere at once.

### Rule 8. Significant changes need an RFC

The following need an **accepted RFC** in [`docs/rfcs/`](docs/rfcs/) before implementation PRs are reviewed:

- a new component or pattern;
- a breaking change to any published API, token name or class name;
- a change to governance, licensing or these contribution rules;
- adding a new package.

The process: copy `docs/rfcs/0000-template.md`, open a PR, then a **minimum 14-day** public comment period follows. Maintainers decide by lazy consensus. If there are objections, maintainers vote, as described in [GOVERNANCE.md](GOVERNANCE.md).

**Issue first.** Before you write an RFC, open an issue with the **Component or pattern proposal** form and wait for a maintainer to agree that the need is real. Before you write code for anything bigger than a small fix, agree on the approach in an issue. Pull requests for new components that have no accepted RFC are closed, however good the code is.

**No RFC needed** for: bug fixes; accessibility fixes; documentation and translation fixes; a new state or variant of an existing component that changes no existing API; new tokens that rename or remove nothing; and tooling changes that don't change these rules. These still need an issue if they are more than a small fix.

### Rule 9. National symbols, branding and data

9.1 Do **not** add the national emblem, coat of arms, ministry or agency logos, seals, or signatures. These are not ours to license. Services add their own official marks under their own authority.
9.2 Flag-inspired colours are allowed as design tokens. They must not be used to imply that the design system or any example is an official government service.
9.3 Examples, tests and screenshots must use **fictional data only**. Never include real names, Fayda/national ID numbers, phone numbers, TIN numbers, addresses or other personal data.
9.4 Never commit secrets, tokens or credentials, including in `.env` files, screenshots or test fixtures.
9.5 If a secret is committed by mistake, deleting it in a new commit is not enough: it stays in the history. Tell the maintainers privately through the [security form](https://github.com/Yaltopia/EGDS/security/advisories/new), and revoke or rotate the secret straight away.
9.6 Demo pages and screenshots carry a visible "Example — not a real service" banner, as described in [docs/brand-policy.md](docs/brand-policy.md).

### Rule 10. Review and merge

10.1 `main` is protected. No direct pushes, no force pushes, and no merging your own PR.
10.2 Every PR needs approval from **two maintainers who are not the author**. At least one of them must be an accessibility reviewer for changes to components or templates. A code owner for the affected paths must also approve ([CODEOWNERS](.github/CODEOWNERS)).
10.3 Changes to user-facing strings also need approval from a **native-speaker language reviewer** for each language changed. Machine translations are never merged without that review.
10.4 Changes to licensing, governance or these rules need a Steering Group vote, as described in [GOVERNANCE.md](GOVERNANCE.md).
10.5 All CI gates are required status checks. All review conversations must be resolved.
10.6 Reviewers respond within **5 working days**. Authors who don't respond for **30 days** may have their PR closed. They can reopen it at any time.
10.7 Only maintainers merge. When a PR is ready, the author doesn't merge it, even with the right permissions. Maintainers squash-merge it once every check passes and every approval is in.
10.8 To take an issue, comment on it. If there is no draft PR or update within **14 days**, the issue is free for someone else to take.
10.9 A reviewer's request for changes stands until that reviewer approves or a maintainer dismisses it with a written reason.

### Rule 11. Security

11.1 Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md). Never report them in public issues or PRs.
11.2 Components must not inject raw HTML (`dangerouslySetInnerHTML`) or build code from strings (`eval`, `new Function`) (_enforced by `pnpm lint`_). Render text and children instead.
11.3 Components must not read or store personal data on their own, for example in `localStorage` or cookies. The service decides what to keep.
11.4 Workflow changes in `.github/workflows/` need a maintainer review. Pin actions to a release, give each job the least permissions it needs, and never print a secret to the log.

### Rule 12. Definition of done

12.1 A new or changed component is done only when it meets the [definition of done](docs/contributing/definition-of-done.md): agreed in an issue and RFC; every state built; keyboard, axe-core and Ethiopic-text tests; tokens and logical properties only; manual screen-reader, zoom and 320px checks; a guidance page; an explorer entry with text for all six languages, or English marked `lang="en"`; and a changeset.
12.2 Each component folder needs a `describe('Name', …)` test block that runs axe-core and renders Ethiopic text (_enforced by `pnpm test`_).
12.3 If an item does not apply, say why in the PR.

### Rule 13. Design tokens and CSS — _enforced by CI_

13.1 `packages/tokens/src/tokens.json` is the single source of truth. Component CSS uses only `--egds-*` custom properties for colour (_enforced by `pnpm check:css`_), and should use them for spacing, type, radius, shadow and motion. Raw px values are only for hairlines, such as a 1px border.
13.2 Component CSS uses logical properties only: `margin-inline-start`, `inset-block-start`, `inline-size`, `text-align: start` (_enforced by `pnpm check:css`_).
13.3 A new colour token needs its contrast pairs in `packages/tokens/test/contrast.test.ts` (Rule 6.3).
13.4 Token names describe a purpose, not a value: `--egds-color-danger`, not `--egds-color-red`. Renaming or removing a token is a breaking change (Rule 15).
13.5 Classes use the `egds-` prefix and the `.egds-block__element--modifier` form. Don't style bare element selectors outside `base.css`.

### Rule 14. Browser support and performance budget

14.1 Components must work in the browsers listed in [docs/browser-support.md](docs/browser-support.md), including Chrome, Samsung Internet and Edge, and must use only Baseline widely available features unless there is a working fallback.
14.2 In every other browser, content and forms must still work as plain HTML.
14.3 A service page built with EGDS should load in **200 KB** or less on first load. The packages have their own gzipped budgets (_enforced by `pnpm check:size`_). Raising a budget needs maintainer approval.

### Rule 15. Breaking changes and deprecation

15.1 The packages follow Semantic Versioning, as described in [docs/release-process.md](docs/release-process.md).
15.2 A breaking change needs an accepted RFC, `!` in the PR title, a `BREAKING CHANGE:` footer, and a migration note in the changeset.
15.3 Nothing is removed without a deprecation first: a `@deprecated` tag naming the replacement, an announcement in the changeset, and at least one release (and 3 months) of warning.

### Rule 16. Consequences

Contributions that break these rules will not be merged. Repeated or deliberate violations, such as falsified sign-offs or knowingly submitting unlicensed material, are handled as Code of Conduct violations. Unlicensed material is removed from history where possible.

---

## Part 2 — How to contribute

### Setup

Requirements: Node.js ≥ 22.12 (see `.nvmrc`) and pnpm 9 (`corepack enable`).

```sh
git clone https://github.com/Yaltopia/EGDS.git
cd EGDS
pnpm install        # also installs git hooks
pnpm check          # run every gate
```

### Workflow

1. **Find or open an issue.** For anything bigger than a small fix, agree on the approach in the issue first. For new components, see Rule 8. Comment to take it (Rule 10.8).
2. **Fork and branch:** `feat/react-date-input`, `fix/tokens-link-contrast` (Rule 3.9).
3. **Make the change** with tests. Run `pnpm check`.
4. **Add a changeset** if a published package changed: `pnpm changeset`.
5. **Commit with sign-off:** `git commit -s -m "feat(react): add DateInput"`.
6. **Open a PR** and complete every checklist item in the template.
7. **Respond to review.** Push new commits rather than force-pushing during review.

### Repository layout

```
packages/tokens   Design tokens → CSS custom properties + JS/TS
packages/react    React components (+ styles.css)
docs/             Principles, accessibility, localisation, ADRs, RFCs
site/             Project website: static HTML in six languages
scripts/          Enforcement scripts (DCO, licence headers, dependency licences, CSS, size)
scripts/site/     Site build: component registry, explorer, Markdown pages, link check
.devcontainer/    Ready-made environment for GitHub Codespaces and VS Code
LICENSES/         Full licence texts
```

### Working on the website

The site in `site/` is static HTML, so you can preview it without building anything: run `pnpm site:dev` and open <http://localhost:3000>.

| To change                                                                          | Edit                                                                                                              |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| A component in the explorer (preview, code, usage policy)                          | `scripts/site/registry.mjs`, then `pnpm site:build`                                                               |
| A component's states, or a component added after the first sixteen                 | `scripts/site/registry-states.mjs`, then `pnpm site:build`                                                        |
| A component of the third batch (header, sign-in, date picker, map and others)      | `scripts/site/registry-extra.mjs`, then `pnpm site:build`                                                         |
| A whitepaper (a study of an Ethiopian system)                                      | a `.md` or `.mdx` file in `content/whitepapers/` ([guide](content/whitepapers/README.md)), then `pnpm site:build` |
| The nav, its mega menus or the footer, on every page                               | `scripts/site/chrome.mjs`, then `pnpm site:build`                                                                 |
| Contributing, governance, security, code of conduct, translations, changelog pages | The Markdown file (this file, `GOVERNANCE.md` and so on), then `pnpm site:build`                                  |
| A home page, in any language (not its nav or footer)                               | `site/<lang>/index.html`, then `pnpm site:build`                                                                  |
| Site styles and interactive cards                                                  | `site/egds.css`, `site/egds-site.js`, `site/components.css`                                                       |

Every page has an **Edit this page on GitHub** link that goes to the right file. CI fails if the generated pages are stale or if a link is broken.

### Adding a component (after the RFC is accepted)

Work through the [definition of done](docs/contributing/definition-of-done.md). These are the files you will touch:

```
packages/react/src/components/Name/Name.tsx   SPDX header, all strings as props
packages/react/src/css/name.css               .egds-name classes, tokens only — no raw colours
packages/react/scripts/css.mjs                add the part to PARTS and the component to COMPONENT_CSS
packages/react/src/index.ts                   export
packages/react/package.json                   a subpath export, "./name", for modular installs
packages/react/test/…test.tsx                 behaviour + keyboard + expectNoA11yViolations + Ethiopic text
docs/components/name.md                       when to use / when not to use / accessibility notes
scripts/site/registry.mjs                     explorer entry with preview, code and usage policy
```

### Non-code contributions

User research, service examples from Ethiopian agencies, translations, accessibility testing with real assistive-technology users, and design reviews are all valuable. Open an issue using the matching template.

Questions? See [SUPPORT.md](SUPPORT.md).
