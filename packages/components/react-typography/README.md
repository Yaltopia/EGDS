# @egds/react-typography

Typography: headings, text, links and lists set for Ethiopic and Latin script.

One component of the [Ethiopian Government Design System](https://egds.yaltopia.com) (EGDS), on its own.
Want every component? Install [`@egds/react`](../../react/README.md) instead.

```sh
pnpm add @egds/react-typography @egds/tokens
```

```tsx
import '@egds/tokens/tokens.css';
import '@egds/react-typography/styles.css';
import { Heading, Text, Link, List } from '@egds/react-typography';
```

The source is in `packages/react/src/components/Typography/Typography.tsx`; this package is built from it, so the two never differ.
Licence: MIT. Not an official government product.
