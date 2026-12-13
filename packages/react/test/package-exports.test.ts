// SPDX-License-Identifier: MIT
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { COMPONENT_CSS, PARTS, componentStyles, styles } from '../scripts/css.mjs';

const PKG = join(__dirname, '..');
const pkg = JSON.parse(readFileSync(join(PKG, 'package.json'), 'utf8')) as {
  exports: Record<string, string | { types: string; default: string }>;
};
const src = (dist: string) =>
  join(PKG, dist.replace('./dist/', 'src/').replace(/\.d\.ts$|\.js$/, '.tsx'));
const srcTs = (dist: string) => src(dist).replace(/\.tsx$/, '.ts');

describe('modular install', () => {
  it('gives every component folder its own subpath export', () => {
    const targets = Object.values(pkg.exports).flatMap((v) =>
      typeof v === 'string' ? [] : [v.default],
    );
    for (const dir of readdirSync(join(PKG, 'src/components')))
      expect(targets, `${dir} has no subpath export`).toContain(
        `./dist/components/${dir}/${dir}.js`,
      );
  });

  it('points every export at a source file that exists', () => {
    for (const [key, v] of Object.entries(pkg.exports)) {
      if (typeof v === 'string') continue;
      expect(existsSync(src(v.default)) || existsSync(srcTs(v.default)), key).toBe(true);
    }
  });

  it('builds a stylesheet for every component and uses every part', () => {
    for (const part of PARTS)
      expect(existsSync(join(PKG, 'src/css', `${part}.css`)), part).toBe(true);
    const used = new Set(Object.values(COMPONENT_CSS).flat());
    for (const part of PARTS)
      expect(used.has(part), `${part} is in no component stylesheet`).toBe(true);
    expect(componentStyles('ethiopian-date-picker')).toContain('.egds-field');
    expect(componentStyles('button')).not.toContain('.egds-alert');
    expect(styles()).toContain('.egds-alert');
  });
});

describe('one npm package per component', () => {
  it('has a package for every component folder', async () => {
    // @ts-expect-error: plain ESM script without types
    const { COMPONENT_PACKAGES } = (await import('../../../scripts/component-packages.mjs')) as {
      COMPONENT_PACKAGES: { slug: string; src: string; css: string | null }[];
    };
    const srcs = COMPONENT_PACKAGES.map((p) => p.src);
    for (const dir of readdirSync(join(PKG, 'src/components')))
      expect(srcs, `${dir} has no package of its own`).toContain(`components/${dir}/${dir}.tsx`);
    for (const p of COMPONENT_PACKAGES) {
      expect(existsSync(join(PKG, 'src', p.src)), p.src).toBe(true);
      if (p.css) expect(Object.keys(COMPONENT_CSS), p.slug).toContain(p.css);
      expect(existsSync(join(PKG, '../components', p.slug, 'package.json')), p.slug).toBe(true);
    }
  });
});
