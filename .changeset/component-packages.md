---
'@egds/react': minor
'@egds/react-button': minor
'@egds/react-skip-link': minor
'@egds/react-alert': minor
'@egds/react-typography': minor
'@egds/react-ethiopian-date-picker': minor
'@egds/ethiopian-calendar': minor
---

One npm package per component. Install only what a service uses, for example `pnpm add @egds/react-button`, then `import { Button } from '@egds/react-button'` and `import '@egds/react-button/styles.css'`. `@egds/ethiopian-calendar` converts dates with no React and no dependencies. Each package is built from the `@egds/react` source, so the two never differ; `@egds/react` stays the all-in-one package.
