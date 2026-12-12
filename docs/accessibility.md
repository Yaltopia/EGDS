# Accessibility standard

EGDS targets **WCAG 2.2 level AA** for every component and pattern.

## What is automated

| Check                                                             | Where                                   |
| ----------------------------------------------------------------- | --------------------------------------- |
| Colour contrast of every semantic token pair (4.5:1 text, 3:1 UI) | `packages/tokens/test/contrast.test.ts` |
| Minimum touch target 44px                                         | tokens test + `--egds-touch-target-min` |
| axe-core WCAG A/AA rules on every component                       | `packages/react/test/*.test.tsx`        |
| JSX accessibility lint (strict)                                   | `eslint-plugin-jsx-a11y`                |

## What must be checked by people

Automated tools find only about a third of issues. Every UI change also needs:

- **Keyboard:** Tab, Shift+Tab, Enter, Space and the arrow keys behave as expected. Focus is always visible and never trapped.
- **Screen reader:** at least one of NVDA + Firefox/Chrome, JAWS, VoiceOver (macOS/iOS) or TalkBack (Android). TalkBack matters most in Ethiopia's Android-heavy market. Check how Amharic text is announced.
- **Zoom and reflow:** 200% text zoom, and 320 CSS px width without horizontal scrolling.
- **Reduced motion and forced colours** (Windows High Contrast).

## Focus style

The shared focus style uses a yellow fill (`--egds-color-focus`, flag yellow) with a dark bar underneath. It is visible on light, dark and green backgrounds. Do not override it.

## Known limits

- Support for Amharic text-to-speech varies across screen readers and platforms. Record findings in issues labelled `accessibility` + `i18n`.
