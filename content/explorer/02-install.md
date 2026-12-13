# Install

Pick the way that fits your project. All of them use the same design tokens and the same CSS, so a page looks the same whichever you choose.

Short of time? The [setup guide](https://egds.yaltopia.com/en/get-started/) has a prompt to paste into an AI coding assistant that sets all of this up for you.

## 1. HTML and CSS, in any website

Works with plain HTML and with server templates such as Laravel Blade, Django and Rails. Download the three stylesheets into your project (do not link to this site from production) and load them in this order:

```html
<link rel="stylesheet" href="/css/egds/tokens.css" />
<link rel="stylesheet" href="/css/egds/styles.css" />
<link rel="stylesheet" href="/css/egds/egds-drafts.css" />
```

- `tokens.css`: colours, type, space and radius as CSS variables.
- `styles.css`: the stable components.
- `egds-drafts.css`: the draft components. Leave it out if you use only stable ones.

Then copy a component's **HTML** tab into your page and replace the sample text.

## 2. React, every component

```sh
pnpm add @egds/tokens @egds/react
```

```tsx
import '@egds/tokens/tokens.css';
import '@egds/react/styles.css';
import { Button, Alert } from '@egds/react';
```

## 3. React, one package per component

Install only the components a service uses. Each package ships its own `styles.css`.

```sh
pnpm add @egds/tokens @egds/react-button @egds/react-ethiopian-date-picker
```

```tsx
import '@egds/tokens/tokens.css';
import '@egds/react-button/styles.css';
import { Button } from '@egds/react-button';
```

| Package                             | Gives you                                       |
| ----------------------------------- | ----------------------------------------------- |
| `@egds/react-button`                | `Button`, with an icon before or after the text |
| `@egds/react-skip-link`             | `SkipLink`                                      |
| `@egds/react-alert`                 | `Alert`                                         |
| `@egds/react-typography`            | `Heading`, `Text`, `Link`, `List`               |
| `@egds/react-ethiopian-date-picker` | `EthiopianDatePicker`                           |
| `@egds/ethiopian-calendar`          | Date conversion, no React and no dependencies   |

The npm packages are not published yet. Until the first release, use the HTML (option 1).

## 4. Fonts and language

Self-host Noto Sans Ethiopic for Ge'ez script and Noto Sans Arabic for Arabic; the font files and their licences are in [`site/fonts/`](site/fonts/). Set the page language on `<html>`: `lang="am"`, `lang="om"`, and `lang="ar" dir="rtl"` for Arabic. The components use logical CSS properties, so they mirror for right-to-left text without extra code.

## 5. Your institution's colour

Make a theme with the [theme generator](https://egds.yaltopia.com/en/themes/): it checks contrast and gives you a few CSS variables to load after `tokens.css`.

## Before you publish

Test with a keyboard only and with a screen reader, run an automated check such as axe, and read every page in each language with a native speaker. The [design guide](https://egds.yaltopia.com/en/design-guide/) has the rest.
