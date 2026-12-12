# 2. pnpm monorepo with tokens as the single source of truth

- Status: Accepted
- Date: 2026-12-12

## Decision

- Use a pnpm workspace with independently versioned `@egds/*` packages, released with Changesets.
- `packages/tokens/src/tokens.json` is the single source of truth. It is built into CSS custom properties (`--egds-*`) and typed JS. Component CSS may use only these variables.
- React is the first framework target, because it is what most current Ethiopian govtech vendors use. The CSS is plain and class-based (`egds-*`), so a framework-agnostic HTML distribution can follow without a rewrite.
- Testing uses Vitest + Testing Library + axe-core. Linting uses ESLint with typescript-eslint strict and jsx-a11y strict.

## Consequences

Contributors need Node.js and pnpm. Non-React teams can use the tokens and CSS straight away.
