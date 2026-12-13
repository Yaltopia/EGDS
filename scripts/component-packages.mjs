// SPDX-License-Identifier: MIT
/**
 * One npm package per component, so a service installs only what it uses:
 *   pnpm add @egds/react-button
 * Each package compiles its component from packages/react/src (one source, no copies) and ships the
 * component's own stylesheet. @egds/react stays the all-in-one package. Run this script after adding
 * a component; `--check` fails when a package folder is missing or out of date.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { format, resolveConfig } from 'prettier';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'packages/components');

/** slug, source file (from packages/react/src), stylesheet in css.mjs (or none), exports, summary. */
export const COMPONENT_PACKAGES = [
  {
    slug: 'react-button',
    src: 'components/Button/Button.tsx',
    css: 'button',
    names: 'Button',
    summary: 'Button: primary, secondary, warning and link-styled actions with a 44px target.',
  },
  {
    slug: 'react-skip-link',
    src: 'components/SkipLink/SkipLink.tsx',
    css: 'skip-link',
    names: 'SkipLink',
    summary: 'Skip link: the first link on every page, to jump past the header.',
  },
  {
    slug: 'react-alert',
    src: 'components/Alert/Alert.tsx',
    css: 'alert',
    names: 'Alert',
    summary:
      'Alert: information, success, warning and error messages, announced to screen readers.',
  },
  {
    slug: 'react-typography',
    src: 'components/Typography/Typography.tsx',
    css: 'typography',
    names: 'Heading, Text, Link, List',
    summary: 'Typography: headings, text, links and lists set for Ethiopic and Latin script.',
  },
  {
    slug: 'react-ethiopian-date-picker',
    src: 'components/EthiopianDatePicker/EthiopianDatePicker.tsx',
    css: 'ethiopian-date-picker',
    names: 'EthiopianDatePicker',
    summary:
      'Ethiopian date picker: the Ethiopian calendar first, with the Gregorian date beside it.',
  },
  {
    slug: 'ethiopian-calendar',
    src: 'lib/ethiopian-calendar.ts',
    css: null,
    names: 'toEthiopian, toGregorian',
    summary:
      'Ethiopian calendar: convert dates, count days, months and weekdays. No React, no dependencies.',
  },
];

const reactPkg = JSON.parse(readFileSync(join(ROOT, 'packages/react/package.json'), 'utf8'));

function files(p) {
  const name = `@egds/${p.slug}`;
  const entry = p.src.replace(/\.tsx?$/, '');
  const isReact = p.css !== null;
  const pkg = {
    name,
    version: '0.0.0',
    description: `${p.summary} Part of the Ethiopian Government Design System.`,
    license: 'MIT',
    type: 'module',
    sideEffects: isReact ? ['*.css'] : false,
    main: `./dist/${entry}.js`,
    types: `./dist/${entry}.d.ts`,
    exports: {
      '.': { types: `./dist/${entry}.d.ts`, default: `./dist/${entry}.js` },
      ...(isReact ? { './styles.css': './dist/styles.css' } : {}),
      './package.json': './package.json',
    },
    files: ['dist'],
    scripts: {
      build: `tsc -p tsconfig.build.json${isReact ? ` && node ../../react/scripts/css.mjs --only ${p.css} --out dist/styles.css` : ''}`,
    },
    ...(isReact
      ? {
          dependencies: { '@egds/tokens': 'workspace:^' },
          peerDependencies: reactPkg.peerDependencies,
        }
      : {}),
    repository: { ...reactPkg.repository, directory: `packages/components/${p.slug}` },
    publishConfig: reactPkg.publishConfig,
  };
  const tsconfig = {
    extends: '../../../tsconfig.base.json',
    compilerOptions: {
      outDir: 'dist',
      rootDir: '../../react/src',
      noEmit: false,
      sourceMap: false,
      declarationMap: false,
    },
    files: [`../../react/src/${p.src}`],
  };
  const readme = `# ${name}

${p.summary}

One component of the [Ethiopian Government Design System](https://egds.yaltopia.com) (EGDS), on its own.
Want every component? Install [\`@egds/react\`](../../react/README.md) instead.

\`\`\`sh
pnpm add ${name}${isReact ? ' @egds/tokens' : ''}
\`\`\`

\`\`\`${isReact ? 'tsx' : 'ts'}
${isReact ? `import '@egds/tokens/tokens.css';\nimport '${name}/styles.css';\n` : ''}import { ${p.names} } from '${name}';
\`\`\`

The source is in \`packages/react/src/${p.src}\`; this package is built from it, so the two never differ.
Licence: MIT. Not an official government product.
`;
  return {
    'package.json': JSON.stringify(pkg, null, 2) + '\n',
    'tsconfig.build.json': JSON.stringify(tsconfig, null, 2) + '\n',
    'README.md': readme,
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  const stale = [];
  for (const p of COMPONENT_PACKAGES) {
    const dir = join(OUT, p.slug);
    for (const [f, raw] of Object.entries(files(p))) {
      const path = join(dir, f);
      const body = await format(raw, { ...(await resolveConfig(path)), filepath: path });
      const now = existsSync(path) ? readFileSync(path, 'utf8') : null;
      if (now === body) continue;
      if (check) stale.push(`packages/components/${p.slug}/${f}`);
      else {
        mkdirSync(dir, { recursive: true });
        writeFileSync(path, body);
      }
    }
  }
  if (stale.length) {
    console.error(
      `✖ Component packages out of date. Run node scripts/component-packages.mjs:\n  ${stale.join('\n  ')}`,
    );
    process.exit(1);
  }
  console.log(
    `✔ ${COMPONENT_PACKAGES.length} component packages ${check ? 'up to date' : 'written'}.`,
  );
}
