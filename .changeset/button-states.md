---
'@egds/react': minor
---

`Button` gets a full set of states:

- **Hover:** secondary and danger buttons now darken on hover, like primary.
- **Pressed:** a press state for every variant.
- **Disabled:** disabled buttons use the new disabled tokens instead of 50% opacity, so the label stays readable.
- **`loading`:** a new prop. While loading, the button stays focusable, sets `aria-busy` and `aria-disabled`, shows a spinner and ignores clicks.
- **`data-state`:** add `hover`, `focus` or `active` to show a state statically, for documentation and visual tests.
