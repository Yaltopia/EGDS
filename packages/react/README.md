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

## Install only what you use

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
