# @egds/react-skip-link

Skip link: the first link on every page, to jump past the header.

One component of the [Ethiopian Government Design System](https://egds.yaltopia.com) (EGDS), on its own.
Want every component? Install [`@egds/react`](../../react/README.md) instead.

```sh
pnpm add @egds/react-skip-link @egds/tokens
```

```tsx
import '@egds/tokens/tokens.css';
import '@egds/react-skip-link/styles.css';
import { SkipLink } from '@egds/react-skip-link';
```

The source is in `packages/react/src/components/SkipLink/SkipLink.tsx`; this package is built from it, so the two never differ.
Licence: MIT. Not an official government product.
