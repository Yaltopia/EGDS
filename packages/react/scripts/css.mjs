// SPDX-License-Identifier: MIT
/**
 * The stylesheets of @egds/react. Sources are in src/css/, one file per part. The package ships
 * dist/styles.css (everything) and dist/css/<component>.css (one component and what it needs), so
 * a site can load only the components it uses. The website syncs styles() from here too.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PKG = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Every part, in cascade order. */
export const PARTS = ['base', 'button', 'skip-link', 'alert', 'typography', 'field', 'date-picker'];

/** Each component's stylesheet and the parts it is made of. Keys match the package's subpath exports. */
export const COMPONENT_CSS = {
  button: ['button'],
  'skip-link': ['skip-link'],
  alert: ['alert'],
  typography: ['base', 'typography'],
  field: ['field'],
  'ethiopian-date-picker': ['base', 'field', 'date-picker'],
};

const HEAD =
  '/* SPDX-License-Identifier: MIT */\n/* @egds/react. Load @egds/tokens/tokens.css first. Look: Radix and shadcn primitives with the plainness of public-service design: large type, 44px targets, a ring for focus. */\n';
const part = (name) =>
  readFileSync(join(PKG, 'src/css', `${name}.css`), 'utf8').replace(
    /^\/\* SPDX-License-Identifier: MIT \*\/\n/,
    '',
  );
const join_ = (names) => HEAD + names.map(part).join('\n');

/** The full stylesheet. */
export const styles = () => join_(PARTS);
/** One component's stylesheet. */
export const componentStyles = (name) => join_(COMPONENT_CSS[name]);

if (process.argv[1] === fileURLToPath(import.meta.url) && process.argv.includes('--only')) {
  // a component package: node css.mjs --only <name> --out dist/styles.css (relative to the cwd)
  const arg = (f) => process.argv[process.argv.indexOf(f) + 1];
  const out = join(process.cwd(), arg('--out'));
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, componentStyles(arg('--only')));
  console.log(`✔ ${arg('--out')} (${arg('--only')})`);
} else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync(join(PKG, 'dist/css'), { recursive: true });
  writeFileSync(join(PKG, 'dist/styles.css'), styles());
  for (const name of Object.keys(COMPONENT_CSS))
    writeFileSync(join(PKG, 'dist/css', `${name}.css`), componentStyles(name));
  console.log(`✔ dist/styles.css and ${Object.keys(COMPONENT_CSS).length} component stylesheets`);
}
