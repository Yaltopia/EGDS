# Browser support and performance budget

Most people reach Ethiopian public services on an Android phone, often a low-end one, often on a slow or expensive mobile connection. EGDS is built for that first. This page is part of [CONTRIBUTING.md Rule 14](../CONTRIBUTING.md#rule-14-browser-support-and-performance-budget).

## Supported browsers

Components must work fully, and look right, in the **latest two major versions** of:

| Browser          | Platforms               |
| ---------------- | ----------------------- |
| Chrome           | Android, Windows, macOS |
| Samsung Internet | Android                 |
| Microsoft Edge   | Windows, macOS          |
| Firefox          | Android, Windows, macOS |
| Firefox ESR      | Windows, Linux          |
| Safari           | iOS, iPadOS, macOS      |

Use only HTML, CSS and JavaScript features that are **Baseline widely available** (supported across these browsers for at least 30 months, see <https://web.dev/baseline>). A newer feature is allowed only as an enhancement, with a fallback that works.

## Every other browser

Older browsers, proxy browsers such as Opera Mini, and feature phones are not fully supported, but people must still be able to **use the service**:

- Content and forms are real HTML. They can be read and submitted with no JavaScript and with no CSS.
- JavaScript only enhances. If it fails to load, the page still works, or fails safely with a clear message.
- No web font is needed to read content. The font stacks fall back to system fonts, including Nyala for Ethiopic script.

## Devices to test on

- A low-end Android phone with 2 GB of memory or less, or Chrome DevTools with CPU throttled 4× and the "Slow 3G" network.
- 320 CSS px wide, and 200% text zoom.
- At least one desktop browser with a keyboard and a screen reader (see [accessibility.md](accessibility.md)).

## Performance budget

| What                                        | Budget              | How it is checked                       |
| ------------------------------------------- | ------------------- | --------------------------------------- |
| A service page, first load, on 3G           | **200 KB** in total | In review, with the browser network tab |
| EGDS CSS (`tokens.css` + `styles.css`)      | **15 KB** gzipped   | `pnpm check:size` (CI)                  |
| EGDS JavaScript (all of `@egds/react`)      | **40 KB** gzipped   | `pnpm check:size` (CI)                  |
| Web fonts needed to render content          | **0**               | In review                               |
| Requests to other sites made by a component | **0**               | In review (Rule 5.6)                    |

The 200 KB page budget covers HTML, CSS, JavaScript, fonts and images. The EGDS packages take only a small part of it, so services keep room for their own content. The generated site enforces this with `pnpm site:check`, using gzip level 9 and a separate 8 KB-per-language budget for search indexes, which are fetched only when search opens. See [site performance measurements](performance.md) for the complete route table and WebPageTest procedure.

Raising a package budget needs maintainer approval in the pull request. Say what the extra size buys and why it can't be avoided.
