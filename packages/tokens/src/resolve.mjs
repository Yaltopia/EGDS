// SPDX-License-Identifier: MIT
/**
 * Flattens tokens.json into `{ "color-text": "#1B1F24", ... }`, resolving
 * `{palette.x}` references against `color.palette`.
 */
export function flattenTokens(tokens) {
  const out = {};
  const palette = tokens.color.palette;
  const resolve = (value) =>
    typeof value === 'string'
      ? value.replace(/\{palette\.([\w-]+)\}/g, (_, key) => {
          if (!(key in palette)) throw new Error(`Unknown palette reference: ${key}`);
          return palette[key];
        })
      : String(value);
  const walk = (node, path) => {
    for (const [key, value] of Object.entries(node)) {
      if (key.startsWith('$')) continue;
      // `semantic` and `palette` are grouping levels; keep the names short.
      const segment = key === 'semantic' ? [] : [key];
      if (value && typeof value === 'object') walk(value, [...path, ...segment]);
      else out[[...path, ...segment].join('-')] = resolve(value);
    }
  };
  walk(tokens, []);
  return out;
}
