// SPDX-License-Identifier: MIT
/**
 * The checkable part of docs/contributing/definition-of-done.md: every component folder has
 * its own `describe('Name', …)` block that runs axe-core and renders Ethiopic text.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const PKG = join(__dirname, '..');
const blocks = new Map<string, string>();
for (const file of readdirSync(join(PKG, 'test')).filter((f) => f.endsWith('.test.tsx'))) {
  const source = readFileSync(join(PKG, 'test', file), 'utf8');
  for (const block of source.split(/^(?=describe\()/m)) {
    const name = /^describe\('([^']+)'/.exec(block)?.[1];
    if (name) blocks.set(name, (blocks.get(name) ?? '') + block);
  }
}

describe('definition of done', () => {
  for (const dir of readdirSync(join(PKG, 'src/components'))) {
    it(`${dir} has tests with axe-core and Ethiopic text`, () => {
      const block = blocks.get(dir);
      expect(
        block,
        `add describe('${dir}', …) to a test file in packages/react/test`,
      ).toBeDefined();
      expect(block, `${dir}: call expectNoA11yViolations`).toContain('expectNoA11yViolations');
      expect(block, `${dir}: render some Ethiopic text, for example Amharic`).toMatch(/[ሀ-፿]/);
    });
  }
});
