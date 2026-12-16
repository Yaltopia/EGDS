# Site performance measurements

This document records the repeatable performance checks for `egds.yaltopia.com`.

## Page budget

`pnpm site:check` measures every generated `index.html` with gzip level 9. The
first-load total is HTML plus linked CSS, JavaScript, fonts selected by the
page's visible text and `unicode-range`, and local image/SVG assets. A page
must remain at or below the single `PAGE_BUDGET` constant: 200 KB (204,800
bytes). Search indexes are fetched only when search opens and have a separate
8 KB gzipped-per-language budget.

`font-display: optional` faces are deliberately excluded from the blocking
first-load calculation: the browser may keep its system fallback instead of
waiting for a webfont on a slow connection. This improves the slow-network
trade-off at the cost of occasional fallback rendering. WebPageTest must
still be used to verify the actual request waterfall and visual result.

The component explorer starts with its navigation and lightweight placeholders;
the preview HTML, preview CSS and explorer behavior are fetched when a
component is opened. This keeps the initial explorer shell below the same
budget without maintaining 54 copies of its full preview in the initial page.

## WebPageTest procedure

For each URL below, run WebPageTest with these settings and record the result:

- Test location: the selected location nearest Ethiopia; record the location name in the result.
- Browser: Chrome, mobile viewport 390 × 844.
- Connection profile: custom 2G, 280 Kbps downstream, 800 ms RTT; then custom 3G, 1.6 Mbps downstream, 300 ms RTT.
- Test count: 5 runs; use the median run.
- First view: clear the browser cache and disable repeat-view caching for the first-load result.
- Capture: document `First Load`, `Largest Contentful Paint`, and `Total Bytes`; leave CPU at the selected mobile default and do not apply Save-Data.

The repository cannot run WebPageTest against the live site in this change.
The cells below therefore say `to be measured`; the local total is the
honest generated-build gzip result and is not a substitute for network timing.

| Page                                          | 2G first load  | 2G LCP         | 2G total | 3G first load  | 3G LCP         | 3G total |
| --------------------------------------------- | -------------- | -------------- | -------: | -------------- | -------------- | -------: |
| `/`                                           | to be measured | to be measured | 174.3 KB | to be measured | to be measured | 174.3 KB |
| `/aa/`                                        | to be measured | to be measured | 174.7 KB | to be measured | to be measured | 174.7 KB |
| `/aa/accessibility-proposal/`                 | to be measured | to be measured | 145.4 KB | to be measured | to be measured | 145.4 KB |
| `/aa/attribution/`                            | to be measured | to be measured | 145.0 KB | to be measured | to be measured | 145.0 KB |
| `/aa/changelog/`                              | to be measured | to be measured | 151.6 KB | to be measured | to be measured | 151.6 KB |
| `/aa/code-of-conduct/`                        | to be measured | to be measured | 145.0 KB | to be measured | to be measured | 145.0 KB |
| `/aa/components/`                             | to be measured | to be measured |  48.3 KB | to be measured | to be measured |  48.3 KB |
| `/aa/contribute/`                             | to be measured | to be measured | 144.9 KB | to be measured | to be measured | 144.9 KB |
| `/aa/contributing/`                           | to be measured | to be measured | 152.3 KB | to be measured | to be measured | 152.3 KB |
| `/aa/design-guide/`                           | to be measured | to be measured | 144.7 KB | to be measured | to be measured | 144.7 KB |
| `/aa/get-started/`                            | to be measured | to be measured | 159.9 KB | to be measured | to be measured | 159.9 KB |
| `/aa/governance/`                             | to be measured | to be measured | 145.1 KB | to be measured | to be measured | 145.1 KB |
| `/aa/privacy/`                                | to be measured | to be measured | 142.9 KB | to be measured | to be measured | 142.9 KB |
| `/aa/security/`                               | to be measured | to be measured | 143.6 KB | to be measured | to be measured | 143.6 KB |
| `/aa/terms/`                                  | to be measured | to be measured | 143.0 KB | to be measured | to be measured | 143.0 KB |
| `/aa/themes/`                                 | to be measured | to be measured | 168.7 KB | to be measured | to be measured | 168.7 KB |
| `/aa/translations/`                           | to be measured | to be measured | 145.2 KB | to be measured | to be measured | 145.2 KB |
| `/aa/whitepapers/`                            | to be measured | to be measured | 143.1 KB | to be measured | to be measured | 143.1 KB |
| `/aa/whitepapers/ethiopic-script-on-the-web/` | to be measured | to be measured | 145.3 KB | to be measured | to be measured | 145.3 KB |
| `/am/`                                        | to be measured | to be measured | 175.6 KB | to be measured | to be measured | 175.6 KB |
| `/am/accessibility-proposal/`                 | to be measured | to be measured | 145.8 KB | to be measured | to be measured | 145.8 KB |
| `/am/attribution/`                            | to be measured | to be measured | 145.5 KB | to be measured | to be measured | 145.5 KB |
| `/am/changelog/`                              | to be measured | to be measured | 152.1 KB | to be measured | to be measured | 152.1 KB |
| `/am/code-of-conduct/`                        | to be measured | to be measured | 145.4 KB | to be measured | to be measured | 145.4 KB |
| `/am/components/`                             | to be measured | to be measured |  48.7 KB | to be measured | to be measured |  48.7 KB |
| `/am/contribute/`                             | to be measured | to be measured | 145.2 KB | to be measured | to be measured | 145.2 KB |
| `/am/contributing/`                           | to be measured | to be measured | 152.8 KB | to be measured | to be measured | 152.8 KB |
| `/am/design-guide/`                           | to be measured | to be measured | 145.1 KB | to be measured | to be measured | 145.1 KB |
| `/am/get-started/`                            | to be measured | to be measured | 160.2 KB | to be measured | to be measured | 160.2 KB |
| `/am/governance/`                             | to be measured | to be measured | 145.5 KB | to be measured | to be measured | 145.5 KB |
| `/am/privacy/`                                | to be measured | to be measured | 143.3 KB | to be measured | to be measured | 143.3 KB |
| `/am/security/`                               | to be measured | to be measured | 144.0 KB | to be measured | to be measured | 144.0 KB |
| `/am/terms/`                                  | to be measured | to be measured | 143.4 KB | to be measured | to be measured | 143.4 KB |
| `/am/themes/`                                 | to be measured | to be measured | 169.1 KB | to be measured | to be measured | 169.1 KB |
| `/am/translations/`                           | to be measured | to be measured | 145.6 KB | to be measured | to be measured | 145.6 KB |
| `/am/whitepapers/`                            | to be measured | to be measured | 143.5 KB | to be measured | to be measured | 143.5 KB |
| `/am/whitepapers/ethiopic-script-on-the-web/` | to be measured | to be measured | 145.6 KB | to be measured | to be measured | 145.6 KB |
| `/en/`                                        | to be measured | to be measured | 174.7 KB | to be measured | to be measured | 174.7 KB |
| `/en/accessibility-proposal/`                 | to be measured | to be measured | 145.4 KB | to be measured | to be measured | 145.4 KB |
| `/en/attribution/`                            | to be measured | to be measured | 145.0 KB | to be measured | to be measured | 145.0 KB |
| `/en/changelog/`                              | to be measured | to be measured | 151.6 KB | to be measured | to be measured | 151.6 KB |
| `/en/code-of-conduct/`                        | to be measured | to be measured | 145.0 KB | to be measured | to be measured | 145.0 KB |
| `/en/components/`                             | to be measured | to be measured |  48.1 KB | to be measured | to be measured |  48.1 KB |
| `/en/contribute/`                             | to be measured | to be measured | 144.9 KB | to be measured | to be measured | 144.9 KB |
| `/en/contributing/`                           | to be measured | to be measured | 152.3 KB | to be measured | to be measured | 152.3 KB |
| `/en/design-guide/`                           | to be measured | to be measured | 144.7 KB | to be measured | to be measured | 144.7 KB |
| `/en/get-started/`                            | to be measured | to be measured | 159.9 KB | to be measured | to be measured | 159.9 KB |
| `/en/governance/`                             | to be measured | to be measured | 145.1 KB | to be measured | to be measured | 145.1 KB |
| `/en/privacy/`                                | to be measured | to be measured | 142.9 KB | to be measured | to be measured | 142.9 KB |
| `/en/security/`                               | to be measured | to be measured | 143.6 KB | to be measured | to be measured | 143.6 KB |
| `/en/terms/`                                  | to be measured | to be measured | 143.0 KB | to be measured | to be measured | 143.0 KB |
| `/en/themes/`                                 | to be measured | to be measured | 168.7 KB | to be measured | to be measured | 168.7 KB |
| `/en/translations/`                           | to be measured | to be measured | 145.2 KB | to be measured | to be measured | 145.2 KB |
| `/en/whitepapers/`                            | to be measured | to be measured | 143.1 KB | to be measured | to be measured | 143.1 KB |
| `/en/whitepapers/ethiopic-script-on-the-web/` | to be measured | to be measured | 145.3 KB | to be measured | to be measured | 145.3 KB |
| `/om/`                                        | to be measured | to be measured | 175.0 KB | to be measured | to be measured | 175.0 KB |
| `/om/accessibility-proposal/`                 | to be measured | to be measured | 145.6 KB | to be measured | to be measured | 145.6 KB |
| `/om/attribution/`                            | to be measured | to be measured | 145.2 KB | to be measured | to be measured | 145.2 KB |
| `/om/changelog/`                              | to be measured | to be measured | 151.8 KB | to be measured | to be measured | 151.8 KB |
| `/om/code-of-conduct/`                        | to be measured | to be measured | 145.1 KB | to be measured | to be measured | 145.1 KB |
| `/om/components/`                             | to be measured | to be measured |  48.4 KB | to be measured | to be measured |  48.4 KB |
| `/om/contribute/`                             | to be measured | to be measured | 145.0 KB | to be measured | to be measured | 145.0 KB |
| `/om/contributing/`                           | to be measured | to be measured | 152.5 KB | to be measured | to be measured | 152.5 KB |
| `/om/design-guide/`                           | to be measured | to be measured | 144.8 KB | to be measured | to be measured | 144.8 KB |
| `/om/get-started/`                            | to be measured | to be measured | 160.0 KB | to be measured | to be measured | 160.0 KB |
| `/om/governance/`                             | to be measured | to be measured | 145.2 KB | to be measured | to be measured | 145.2 KB |
| `/om/privacy/`                                | to be measured | to be measured | 143.1 KB | to be measured | to be measured | 143.1 KB |
| `/om/security/`                               | to be measured | to be measured | 143.7 KB | to be measured | to be measured | 143.7 KB |
| `/om/terms/`                                  | to be measured | to be measured | 143.2 KB | to be measured | to be measured | 143.2 KB |
| `/om/themes/`                                 | to be measured | to be measured | 168.8 KB | to be measured | to be measured | 168.8 KB |
| `/om/translations/`                           | to be measured | to be measured | 145.4 KB | to be measured | to be measured | 145.4 KB |
| `/om/whitepapers/`                            | to be measured | to be measured | 143.2 KB | to be measured | to be measured | 143.2 KB |
| `/om/whitepapers/ethiopic-script-on-the-web/` | to be measured | to be measured | 145.4 KB | to be measured | to be measured | 145.4 KB |
| `/so/`                                        | to be measured | to be measured | 175.0 KB | to be measured | to be measured | 175.0 KB |
| `/so/accessibility-proposal/`                 | to be measured | to be measured | 145.5 KB | to be measured | to be measured | 145.5 KB |
| `/so/attribution/`                            | to be measured | to be measured | 145.2 KB | to be measured | to be measured | 145.2 KB |
| `/so/changelog/`                              | to be measured | to be measured | 151.8 KB | to be measured | to be measured | 151.8 KB |
| `/so/code-of-conduct/`                        | to be measured | to be measured | 145.1 KB | to be measured | to be measured | 145.1 KB |
| `/so/components/`                             | to be measured | to be measured |  48.4 KB | to be measured | to be measured |  48.4 KB |
| `/so/contribute/`                             | to be measured | to be measured | 145.0 KB | to be measured | to be measured | 145.0 KB |
| `/so/contributing/`                           | to be measured | to be measured | 152.4 KB | to be measured | to be measured | 152.4 KB |
| `/so/design-guide/`                           | to be measured | to be measured | 144.8 KB | to be measured | to be measured | 144.8 KB |
| `/so/get-started/`                            | to be measured | to be measured | 160.0 KB | to be measured | to be measured | 160.0 KB |
| `/so/governance/`                             | to be measured | to be measured | 145.2 KB | to be measured | to be measured | 145.2 KB |
| `/so/privacy/`                                | to be measured | to be measured | 143.1 KB | to be measured | to be measured | 143.1 KB |
| `/so/security/`                               | to be measured | to be measured | 143.7 KB | to be measured | to be measured | 143.7 KB |
| `/so/terms/`                                  | to be measured | to be measured | 143.1 KB | to be measured | to be measured | 143.1 KB |
| `/so/themes/`                                 | to be measured | to be measured | 168.8 KB | to be measured | to be measured | 168.8 KB |
| `/so/translations/`                           | to be measured | to be measured | 145.3 KB | to be measured | to be measured | 145.3 KB |
| `/so/whitepapers/`                            | to be measured | to be measured | 143.2 KB | to be measured | to be measured | 143.2 KB |
| `/so/whitepapers/ethiopic-script-on-the-web/` | to be measured | to be measured | 145.4 KB | to be measured | to be measured | 145.4 KB |
| `/ti/`                                        | to be measured | to be measured | 175.2 KB | to be measured | to be measured | 175.2 KB |
| `/ti/accessibility-proposal/`                 | to be measured | to be measured | 145.7 KB | to be measured | to be measured | 145.7 KB |
| `/ti/attribution/`                            | to be measured | to be measured | 145.4 KB | to be measured | to be measured | 145.4 KB |
| `/ti/changelog/`                              | to be measured | to be measured | 151.9 KB | to be measured | to be measured | 151.9 KB |
| `/ti/code-of-conduct/`                        | to be measured | to be measured | 145.3 KB | to be measured | to be measured | 145.3 KB |
| `/ti/components/`                             | to be measured | to be measured |  48.5 KB | to be measured | to be measured |  48.5 KB |
| `/ti/contribute/`                             | to be measured | to be measured | 145.1 KB | to be measured | to be measured | 145.1 KB |
| `/ti/contributing/`                           | to be measured | to be measured | 152.6 KB | to be measured | to be measured | 152.6 KB |
| `/ti/design-guide/`                           | to be measured | to be measured | 144.9 KB | to be measured | to be measured | 144.9 KB |
| `/ti/get-started/`                            | to be measured | to be measured | 160.1 KB | to be measured | to be measured | 160.1 KB |
| `/ti/governance/`                             | to be measured | to be measured | 145.4 KB | to be measured | to be measured | 145.4 KB |
| `/ti/privacy/`                                | to be measured | to be measured | 143.2 KB | to be measured | to be measured | 143.2 KB |
| `/ti/security/`                               | to be measured | to be measured | 143.9 KB | to be measured | to be measured | 143.9 KB |
| `/ti/terms/`                                  | to be measured | to be measured | 143.3 KB | to be measured | to be measured | 143.3 KB |
| `/ti/themes/`                                 | to be measured | to be measured | 169.0 KB | to be measured | to be measured | 169.0 KB |
| `/ti/translations/`                           | to be measured | to be measured | 145.5 KB | to be measured | to be measured | 145.5 KB |
| `/ti/whitepapers/`                            | to be measured | to be measured | 143.4 KB | to be measured | to be measured | 143.4 KB |
| `/ti/whitepapers/ethiopic-script-on-the-web/` | to be measured | to be measured | 145.5 KB | to be measured | to be measured | 145.5 KB |

## Service-worker decision

No service worker is included in this change. It could make repeat visits
faster on slow networks by serving immutable static assets from a local cache,
but it adds cache-versioning and invalidation rules, stale-content risk, an
offline failure mode to support, and another maintenance surface for a small
documentation site. The recommendation is to defer it until the WebPageTest
repeat-view data and real-device testing show a meaningful repeat-visit
problem; if adopted later, use versioned assets and an explicit update policy.

## Manual follow-ups

- Run the WebPageTest matrix above against the deployed site and replace every
  `to be measured` timing cell.
- Repeat on a real low-end Android phone on an Ethiopian mobile network with
  Save-Data enabled, recording the device, network, browser, and waterfall.
- Review actual font requests and visual fallback behavior for each language
  during those runs, especially after opening explorer previews.
