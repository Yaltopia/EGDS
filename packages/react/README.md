# @egds/react

Accessible React components for the Ethiopian Government Design System.

```sh
pnpm add @egds/react @egds/tokens
```

```tsx
import '@egds/tokens/tokens.css';
import '@egds/react/styles.css';
import { Button, SkipLink, Alert } from '@egds/react';
```

## Button icons

A button can show an icon before its label, after it, or on its own:

```tsx
<Button iconStart={<SearchIcon />}>ፈልግ</Button>
<Button iconEnd={<ArrowIcon className="egds-button__icon--mirror" />}>ቀጥል</Button>
<Button variant="secondary" iconStart={<CloseIcon />} hideLabel>ዝጋ</Button>
```

- **Hidden from screen readers.** Icons are decorative (`aria-hidden`). The label always names the button, even when `hideLabel` shows only the icon.
- **Size and colour.** An icon is 1.25em and uses the text colour (`currentColor`).
- **Writing direction.** Icons follow the writing direction: in Arabic, `iconStart` sits on the right. Add `egds-button__icon--mirror` to an arrow so it points the right way.
- **Loading.** While `loading` is set, the spinner takes the start icon's place.

## Install one component

Each component is also its own npm package. Install only the ones a service uses:

```sh
pnpm add @egds/tokens @egds/react-button @egds/react-alert
```

```tsx
import '@egds/tokens/tokens.css';
import '@egds/react-button/styles.css';
import '@egds/react-alert/styles.css';
import { Button } from '@egds/react-button';
import { Alert } from '@egds/react-alert';
```

| Package                             | Exports                                                 |
| ----------------------------------- | ------------------------------------------------------- |
| `@egds/react-button`                | `Button`                                                |
| `@egds/react-skip-link`             | `SkipLink`                                              |
| `@egds/react-alert`                 | `Alert`                                                 |
| `@egds/react-typography`            | `Heading`, `Text`, `Link`, `List`                       |
| `@egds/react-ethiopian-date-picker` | `EthiopianDatePicker`, `AMHARIC_LABELS`                 |
| `@egds/ethiopian-calendar`          | `toGregorian`, `toEthiopian`, `daysInEthiopianMonth`, … |

Every React package has a `styles.css`; `@egds/ethiopian-calendar` has no React and no dependencies. The packages are built from the source in this folder (`packages/components/` holds only their `package.json`, made by `scripts/component-packages.mjs`), so a component is the same whichever package it comes from. Add a component, then run `node scripts/component-packages.mjs`; `pnpm check:packages` fails when a package is missing.

## Or import one component from @egds/react

Every component has its own entry point and its own stylesheet, so a service that needs only a button and an alert ships only those. The package has no side effects apart from its CSS, so bundlers also drop unused components from the main entry.

```tsx
import '@egds/tokens/tokens.css';
import '@egds/react/css/button.css';
import '@egds/react/css/alert.css';
import { Button } from '@egds/react/button';
import { Alert } from '@egds/react/alert';
```

| Import                              | Stylesheet                                  | Exports                                                 |
| ----------------------------------- | ------------------------------------------- | ------------------------------------------------------- |
| `@egds/react/button`                | `@egds/react/css/button.css`                | `Button`                                                |
| `@egds/react/skip-link`             | `@egds/react/css/skip-link.css`             | `SkipLink`                                              |
| `@egds/react/alert`                 | `@egds/react/css/alert.css`                 | `Alert`                                                 |
| `@egds/react/typography`            | `@egds/react/css/typography.css`            | `Heading`, `Text`, `Link`, `List`                       |
| `@egds/react/ethiopian-date-picker` | `@egds/react/css/ethiopian-date-picker.css` | `EthiopianDatePicker`, `AMHARIC_LABELS`                 |
| `@egds/react/ethiopian-calendar`    | none                                        | `toGregorian`, `toEthiopian`, `daysInEthiopianMonth`, … |

Each component stylesheet carries everything that component needs (the date picker's includes the field styles), so loading two that share a part repeats a few identical rules and changes nothing. `@egds/react/css/field.css` styles plain labels, hints and inputs for your own fields.

Without a bundler, the same files work from a CDN that serves npm packages, or copied into a server template such as Laravel Blade.

Every component ships with keyboard and axe-core accessibility tests and is verified with Ethiopic (Ge'ez script) content. Licensed MIT.
