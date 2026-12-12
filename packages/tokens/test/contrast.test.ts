// SPDX-License-Identifier: MIT
/**
 * Accessibility gate: every foreground/background pairing the system ships
 * must meet WCAG 2.2 AA. A pull request that breaks one of these fails CI.
 */
import { describe, expect, it } from 'vitest';
import tokens from '../src/tokens.json' with { type: 'json' };
import { flattenTokens } from '../src/resolve.mjs';

const flat = flattenTokens(tokens);

function token(name: string): string {
  const value = flat[name];
  if (value === undefined) throw new Error(`Unknown token: ${name}`);
  return value;
}

function luminance(hex: string): number {
  const channels = (hex.replace('#', '').match(/../g) ?? [])
    .map((c) => parseInt(c, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const [r, g, b] = channels as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const TEXT = 4.5; // WCAG 1.4.3 normal text
const NON_TEXT = 3; // WCAG 1.4.11 UI components and focus indicators

const pairs: Array<[fg: string, bg: string, min: number]> = [
  ['color-text', 'color-surface', TEXT],
  ['color-text', 'color-surface-muted', TEXT],
  ['color-text-secondary', 'color-surface', TEXT],
  ['color-text-secondary', 'color-surface-muted', TEXT],
  ['color-link', 'color-surface', TEXT],
  ['color-link-hover', 'color-surface', TEXT],
  ['color-link-visited', 'color-surface', TEXT],
  ['color-action-primary-text', 'color-action-primary', TEXT],
  ['color-action-primary-text', 'color-action-primary-hover', TEXT],
  ['color-action-secondary-text', 'color-action-secondary', TEXT],
  ['color-action-secondary-text', 'color-action-secondary-hover', TEXT],
  ['color-danger-text', 'color-danger-hover', TEXT],
  ['color-disabled-text', 'color-disabled', TEXT],
  ['color-disabled-text', 'color-surface', TEXT],
  ['color-danger-text', 'color-danger', TEXT],
  ['color-danger', 'color-surface', TEXT],
  ['color-danger', 'color-danger-surface', TEXT],
  ['color-success', 'color-success-surface', TEXT],
  ['color-warning', 'color-warning-surface', TEXT],
  ['color-info', 'color-info-surface', TEXT],
  ['color-text', 'color-warning-surface', TEXT],
  ['color-focus-text', 'color-focus', TEXT],
  ['color-border', 'color-surface', NON_TEXT],
  ['color-focus-text', 'color-surface', NON_TEXT],
  ['color-focus-ring', 'color-surface', NON_TEXT],
  ['color-focus-ring', 'color-surface-muted', NON_TEXT],
  ['color-border-input', 'color-surface', NON_TEXT],
  ['color-border-input', 'color-surface-muted', NON_TEXT],
];

describe('WCAG 2.2 AA colour contrast', () => {
  it.each(pairs)('%s on %s meets %d:1', (fg, bg, min) => {
    const ratio = contrast(token(fg), token(bg));
    expect(ratio, `${fg} on ${bg} is ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(min);
  });
});

describe('token integrity', () => {
  it('resolves every palette reference', () => {
    for (const [name, value] of Object.entries(flat)) {
      expect(value, name).not.toMatch(/\{.*\}/);
    }
  });

  it('meets the 44px minimum touch target (WCAG 2.5.5)', () => {
    expect(parseFloat(token('touch-target-min')) * 16).toBeGreaterThanOrEqual(44);
  });
});
