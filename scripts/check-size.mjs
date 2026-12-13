// SPDX-License-Identifier: MIT
/**
 * Size budget for the published packages (CONTRIBUTING.md Rule 14, docs/browser-support.md).
 * A service page has 200 KB for its first load on 3G. The design system may use only a small
 * part of that, so the built CSS and JavaScript are measured gzipped and must stay under budget.
 * Run after `pnpm build`.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const KB = 1024;
const BUDGETS = [
  {
    name: 'CSS (tokens.css + styles.css)',
    limit: 15 * KB,
    files: ['packages/tokens/dist/tokens.css', 'packages/react/dist/styles.css'],
  },
  {
    name: 'JavaScript (@egds/tokens + all of @egds/react)',
    limit: 40 * KB,
    files: ['packages/tokens/dist/index.js', ...listJs('packages/react/dist')],
  },
];

function listJs(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const path = join(dir, f);
    if (statSync(path).isDirectory()) return listJs(path);
    return f.endsWith('.js') ? [path] : [];
  });
}

const problems = [];
for (const budget of BUDGETS) {
  const missing = budget.files.filter((f) => !existsSync(f));
  if (missing.length || budget.files.length === 0) {
    problems.push(
      `${budget.name}: build output missing (${missing.join(', ') || 'no files'}). Run pnpm build first.`,
    );
    continue;
  }
  const size = gzipSync(Buffer.concat(budget.files.map((f) => readFileSync(f))), {
    level: 9,
  }).length;
  const line = `${budget.name}: ${(size / KB).toFixed(1)} KB gzipped, budget ${budget.limit / KB} KB`;
  if (size > budget.limit) problems.push(line);
  else console.log(`  ${line}`);
}

if (problems.length) {
  console.error(`✖ Size budget exceeded:\n  ${problems.join('\n  ')}`);
  console.error(
    '\nSee docs/browser-support.md. Raising a budget needs maintainer approval in the PR.',
  );
  process.exit(1);
}
console.log('✔ Published packages are within their size budgets.');
