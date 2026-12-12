// SPDX-License-Identifier: MIT
import axe from 'axe-core';
import { expect } from 'vitest';

/** Fails the test if axe-core reports any WCAG 2.x A/AA violation. */
export async function expectNoA11yViolations(container: Element): Promise<void> {
  const results = await axe.run(container, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    rules: { 'color-contrast': { enabled: false } }, // jsdom cannot compute styles; tokens test covers contrast
  });
  const summary = results.violations.map((v) => `${v.id}: ${v.help}`);
  expect(summary).toEqual([]);
}
