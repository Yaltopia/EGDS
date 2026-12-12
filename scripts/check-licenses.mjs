// SPDX-License-Identifier: MIT
/**
 * Dependency licence gate. Every installed dependency (production and development) must use
 * an OSI-approved permissive licence. Copyleft or unknown licences block the merge so the
 * design system stays freely reusable by every government agency and vendor.
 *
 * To request an exception, open an issue with the "licence-exception" label; a maintainer
 * majority must approve it and add the package to EXCEPTIONS with a reason.
 */
import { execFileSync } from 'node:child_process';

const ALLOWED = new Set([
  'MIT',
  'MIT-0',
  'ISC',
  'BSD-2-Clause',
  'BSD-3-Clause',
  '0BSD',
  'Apache-2.0',
  'CC0-1.0',
  'CC-BY-4.0',
  'CC-BY-3.0',
  'Unlicense',
  'BlueOak-1.0.0',
  'Python-2.0',
  'OFL-1.1',
]);

/** package name -> reason. Keep this list short and justified. */
const EXCEPTIONS = {
  // axe-core is MPL-2.0 (weak, file-level copyleft). It is a test-only devDependency and
  // is never bundled into published packages, so consumers are unaffected.
  'axe-core': 'MPL-2.0, test-only devDependency, not redistributed',
  // lightningcss (+ platform binaries) is pulled in by Vite/Vitest for tests only.
  'lightningcss*': 'MPL-2.0, transitive test tooling, not redistributed',
};

const isExcepted = (name) =>
  Object.keys(EXCEPTIONS).some((key) =>
    key.endsWith('*') ? name.startsWith(key.slice(0, -1)) : name === key,
  );

/** Accept an SPDX expression if any OR branch (or every AND part) is allowed. */
function isAllowed(expr) {
  const clean = expr.replace(/[()]/g, '').trim();
  if (clean.includes(' OR ')) return clean.split(' OR ').some((p) => isAllowed(p));
  if (clean.includes(' AND ')) return clean.split(' AND ').every((p) => isAllowed(p));
  return ALLOWED.has(clean);
}

const report = JSON.parse(
  execFileSync('pnpm', ['licenses', 'list', '--json'], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  }),
);

const violations = [];
let count = 0;
for (const [license, pkgs] of Object.entries(report)) {
  for (const pkg of pkgs) {
    count++;
    if (isAllowed(license) || isExcepted(pkg.name)) continue;
    violations.push(`${pkg.name}@${pkg.versions?.join(',') ?? '?'} — ${license}`);
  }
}

if (violations.length) {
  console.error(
    `✖ ${violations.length} dependency licence(s) are not on the allowlist:\n  ${violations.join('\n  ')}`,
  );
  console.error(
    '\nSee CONTRIBUTING.md#dependencies for the policy and how to request an exception.',
  );
  process.exit(1);
}
console.log(`✔ ${count} dependencies use allowed licences.`);
