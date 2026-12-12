# Ethiopian Government Design System (EGDS)

An open-source design system for building **accessible, multilingual, fast** public digital services in Ethiopia. It provides design tokens, React components, and guidance that work with Ethiopic script, the Ethiopian calendar, and low-bandwidth mobile devices.

> **Status: early development (pre-1.0).** EGDS is a community-led project initiated by Yaltopia. It is **not** an official product of the Government of Ethiopia. Services that use it are responsible for their own official branding. See [GOVERNANCE.md](GOVERNANCE.md).

## Packages

| Package                           | Description                                                                              |
| --------------------------------- | ---------------------------------------------------------------------------------------- |
| [`@egds/tokens`](packages/tokens) | Colour, Ethiopic-first typography, spacing, and breakpoints as CSS variables and JS/TS   |
| [`@egds/react`](packages/react)   | Accessible React components: Button, SkipLink, Alert (more on the [roadmap](ROADMAP.md)) |

```sh
pnpm add @egds/tokens @egds/react
```

```tsx
import '@egds/tokens/tokens.css';
import '@egds/react/styles.css';
import { Button } from '@egds/react';

<Button>ቀጥል</Button>;
```

## Website

**<https://egds.yaltopia.com>**: a static site in six languages (Amharic, Afaan Oromoo, Tigrinya, Somali, Afar, English), in [`site/`](site). It is deployed to Cloudflare Pages from `main` (see [docs/hosting.md](docs/hosting.md)).

- **Component explorer:** `/<lang>/components/` gives a live preview, HTML and React code, a preview-language switch and the **usage policy** for every component. It is generated from [`scripts/site/registry.mjs`](scripts/site/registry.mjs). Add a component there and run `pnpm site:build`. CI fails if the pages are stale or a component has no usage policy.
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
- **Ethiopic-first.** Typography is tuned for Ge'ez script, and every component is tested with Amharic text. Planned work includes Ethiopian calendar date inputs and Ethiopian-time support ([docs/localisation.md](docs/localisation.md)).
- **Multilingual by design.** Components contain no hard-coded strings and are built for Amharic, Afaan Oromoo, Tigrinya, Somali, Afar, and English.
- **Built for real conditions.** It keeps dependencies small, aims to work without JavaScript where possible, and is designed for low-end Android phones.
- **Open and vendor-neutral.** Code is MIT-licensed and documentation is CC BY 4.0. Contributions use a DCO with no CLA, and governance is public.

## Contributing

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
