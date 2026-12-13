// SPDX-License-Identifier: MIT
/**
 * Component CSS rules (CONTRIBUTING.md Rule 13):
 *  - colours come from design tokens (`var(--egds-*)`), never raw values such as #fff or rgb();
 *  - layout uses logical properties (`margin-inline-start`), never physical ones (`margin-left`).
 * Hairline sizes in px (borders, focus offsets) are allowed. Everything else should be a token.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOTS = ['packages/react/src'];
const walk = (d) =>
  readdirSync(d).flatMap((f) =>
    statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)],
  );

const RAW_COLOUR = [
  [/#[0-9a-f]{3,8}\b/i, 'a hex colour'],
  [/\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix)\(/i, 'a colour function'],
  [
    /\b(white|black|red|green|blue|yellow|orange|purple|pink|brown|gr[ae]y|silver|navy|maroon|teal|olive|lime|aqua|fuchsia|gold)\b/i,
    'a named colour',
  ],
];
const SIDE = '(top|right|bottom|left)';
const PHYSICAL_PROPERTY = new RegExp(
  `^(${SIDE}|(margin|padding|border|scroll-margin|scroll-padding)-${SIDE}(-(width|style|color))?|border-${SIDE}-${SIDE}-radius|(min-|max-)?(width|height))$`,
);
const PHYSICAL_VALUE = /^(float|clear|text-align|resize)$/;

const problems = [];
let count = 0;
for (const file of ROOTS.flatMap(walk).filter((f) => f.endsWith('.css'))) {
  count++;
  // Blank out comments but keep offsets, so line numbers stay right.
  let css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, (c) =>
    c.replace(/[^\n]/g, ' '),
  );
  const lineAt = (index) => css.slice(0, index).split('\n').length;
  // Read the innermost blocks first, then blank them out so outer blocks (@media) become readable.
  for (let found = true; found;) {
    found = false;
    css = css.replace(/\{([^{}]*)\}/g, (block, body, offset) => {
      found = true;
      let at = offset + 1;
      for (const part of body.split(';')) {
        const decl = part.match(/^(\s*)(--)?([a-z-]+)\s*:([\s\S]+)$/i);
        if (decl) {
          const [, lead, custom, prop, rawValue] = decl;
          const where = `${file}:${lineAt(at + lead.length)}`;
          const value = rawValue.replace(/var\(--[\w-]+/g, 'var(');
          for (const [re, what] of RAW_COLOUR) {
            if (re.test(value))
              problems.push(`${where}: ${custom ?? ''}${prop} uses ${what}. Use a colour token.`);
          }
          if (!custom && PHYSICAL_PROPERTY.test(prop)) {
            problems.push(`${where}: ${prop} is a physical property. Use its logical form.`);
          }
          if (!custom && PHYSICAL_VALUE.test(prop) && /\b(left|right)\b/.test(value)) {
            problems.push(`${where}: ${prop}:${rawValue.trim()} is physical. Use start or end.`);
          }
        }
        at += part.length + 1;
      }
      return block.replace(/[^\n]/g, ' ');
    });
  }
}

if (problems.length) {
  console.error(`✖ Component CSS check failed:\n  ${problems.join('\n  ')}`);
  console.error('\nSee CONTRIBUTING.md Rule 13 (design tokens and CSS).');
  process.exit(1);
}
console.log(`✔ ${count} component stylesheet(s) use tokens and logical properties only.`);
