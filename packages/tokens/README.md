# @egds/tokens

Design tokens for the Ethiopian Government Design System: colour, Ethiopic-first typography, spacing, radius, breakpoints.

```sh
pnpm add @egds/tokens
```

```css
@import '@egds/tokens/tokens.css';

.notice {
  color: var(--egds-color-text);
  padding: var(--egds-space-4);
}
```

```ts
import { tokens, cssVar } from '@egds/tokens';
tokens['color-action-primary']; // '#056B26'
cssVar('space-4'); // 'var(--egds-space-4)'
```

Every semantic colour pairing is tested against WCAG 2.2 AA in `test/contrast.test.ts`. Licensed MIT.
