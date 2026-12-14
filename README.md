# Ethiopian Government Design System (EGDS)

An open-source design system for building **accessible, multilingual, fast** public digital services in Ethiopia. It provides design tokens, React components, and guidance that work with Ethiopic script, the Ethiopian calendar, and low-bandwidth mobile devices.

> **Status: early development (pre-1.0).** EGDS is a community-led project initiated by Yaltopia. It is **not** an official product of the Government of Ethiopia. Services that use it are responsible for their own official branding. See [GOVERNANCE.md](GOVERNANCE.md).

## Get started

The quickest way in is the **[setup guide](https://egds.yaltopia.com/en/get-started/)**. It has the steps by hand and a prompt to paste into an AI coding assistant. The component explorer opens on an [introduction and install screen](content/explorer/).

| Package                                                              | Description                                                                                            |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| [`@egds/tokens`](packages/tokens)                                    | Colour, Ethiopic-first typography, spacing and breakpoints as CSS variables and JS/TS                  |
| [`@egds/react`](packages/react)                                      | Every stable React component: Button (with icons), SkipLink, Alert, Typography, Ethiopian date picker  |
| [`@egds/react-*`](packages/components)                               | The same components, one npm package each: `@egds/react-button`, `@egds/react-ethiopian-date-picker` … |
| [`@egds/ethiopian-calendar`](packages/components/ethiopian-calendar) | Ethiopian ↔ Gregorian date conversion, no React and no dependencies                                    |

```sh
pnpm add @egds/tokens @egds/react            # everything
pnpm add @egds/tokens @egds/react-button     # or one component
```

```tsx
import '@egds/tokens/tokens.css';
import '@egds/react-button/styles.css';
import { Button } from '@egds/react-button';

<Button iconEnd={<ArrowIcon />}>ቀጥል</Button>;
```

The packages are not on npm yet. Until the first release, copy the HTML and CSS from the explorer.

## Website

**<https://egds.yaltopia.com>** is a static site in six languages: Amharic, Afaan Oromoo, Tigrinya, Somali, Afar and English. It lives in [`site/`](site) and is deployed to Cloudflare Pages from `main` (see [docs/hosting.md](docs/hosting.md)).

- **Component explorer:** `/<lang>/components/` covers 54 components, 5 stable and the rest drafts open for comment. Each has a live preview, HTML and React code, every state, the **usage policy**, and its **weight and speed**: gzipped size and download time on 2G, 3G and 4G. Previews switch between the six languages and Arabic, which is shown right to left. The explorer is generated from [`scripts/site/registry.mjs`](scripts/site/registry.mjs): add a component there and run `pnpm site:build`. CI fails if the pages are stale, a component has no usage policy, or a component is over its 14 KB budget.
- **Site search:** press <kbd>Ctrl</kbd> <kbd>K</kbd> (<kbd>⌘</kbd> <kbd>K</kbd> on a Mac) on any page. It searches components, guides, pages and sections, and treats different spellings of the same Ethiopic sound as one (ሀ/ሐ/ኀ). The index is built with the site.
- **Theme generator:** turn an institution's colour into tokens that pass WCAG 2.2 AA. Includes colours from six federal ministries' websites.
- **Whitepapers:** studies of Ethiopian systems, written in Markdown in [`content/whitepapers/`](content/whitepapers).
- **Local preview:** run `pnpm site:dev`.

## Contributing

Contributions are welcome from developers, designers, translators, accessibility testers and civil servants.

- **Start here:** the [contribute page](https://egds.yaltopia.com/en/contribute/) explains the ways to help and walks you through your first pull request in 5 steps.
- **Starter issues:** [good first issues](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3A%22good+first+issue%22) and [help wanted](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3A%22help+wanted%22). Native speakers are especially needed for [language reviews](https://github.com/Yaltopia/EGDS/issues?q=is%3Aopen+label%3Atranslation).
- **No setup:** [open in GitHub Codespaces](https://codespaces.new/Yaltopia/EGDS?quickstart=1).
- **Rules:** [CONTRIBUTING.md](CONTRIBUTING.md). Questions go in [Discussions](https://github.com/Yaltopia/EGDS/discussions).

## Changelog

Every notable change is recorded in [CHANGELOG.md](CHANGELOG.md). The same file is also published at <https://egds.yaltopia.com/en/changelog/>. Each package also gets its own changelog from Changesets when it is released.

## Laravel, PHP and other server templates

EGDS components are plain HTML and CSS. Copy a component's HTML from the explorer into a Laravel Blade view, a WordPress or Drupal theme, a Django or Rails template, or a static page, and load `tokens.css` and `styles.css`. No port or package is needed: escape the text you put in, as your template engine already does. A separate PHP package is not planned ([RFC 0001](docs/rfcs/0001-php-port.md), withdrawn).

## What makes it different

- **WCAG 2.2 AA, enforced in CI.** Every colour pairing is contrast-tested, every component is axe-tested, and the lint rules include `jsx-a11y` strict.
- **Ethiopic-first.** Typography is tuned for Ge'ez script, and every component is tested with Amharic text. The Ethiopian calendar comes first in the date picker and the date input. Ethiopian time is planned ([docs/localisation.md](docs/localisation.md)).
- **Multilingual by design.** Components contain no hard-coded strings and are built for Amharic, Afaan Oromoo, Tigrinya, Somali, Afar and English. They use logical CSS properties, so they also mirror for right-to-left Arabic.
- **Built for 2G, 3G and 4G.** Each component has a 14 KB gzipped budget, checked in CI, and its download time on each network is shown in the explorer. Components work without JavaScript wherever possible, and fonts load only for the scripts a page uses. It is designed for low-end Android phones.
- **Open and vendor-neutral.** Code is MIT-licensed and documentation is CC BY 4.0. Contributions use a DCO with no CLA, and governance is public.

## Contribution rules

Read **[CONTRIBUTING.md](CONTRIBUTING.md)**, which sets out the project's contribution rules. In short:

- sign off every commit (`git commit -s`) under the [DCO](DCO);
- use Conventional Commits;
- meet WCAG 2.2 AA;
- use only permissively licensed dependencies;
- add no national emblem or agency logos;
- use no real personal data;
- write an RFC before proposing a new component.

```sh
corepack enable
pnpm install
pnpm check   # format, lint, SPDX headers, types, tests, build, dependency licences
```

## Project documents

[Code of Conduct](CODE_OF_CONDUCT.md) · [Governance](GOVERNANCE.md) · [Maintainers](MAINTAINERS.md) · [Roadmap](ROADMAP.md) · [Security](SECURITY.md) · [Support](SUPPORT.md) · [Principles](docs/principles.md) · [Accessibility](docs/accessibility.md) · [Localisation](docs/localisation.md) · [Brand and emblem policy](docs/brand-policy.md) · [ADRs](docs/adr/) · [RFCs](docs/rfcs/)

## Licence

- Code: [MIT](LICENSE)
- Documentation and design assets: [CC BY 4.0](LICENSES/CC-BY-4.0.txt)

See [NOTICE](NOTICE) for third-party material.
