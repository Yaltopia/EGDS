// SPDX-License-Identifier: MIT
/**
 * Every source file must declare its licence with an SPDX identifier in its first lines,
 * so files stay correctly licensed when copied out of the repository.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const EXTENSIONS = /\.(ts|tsx|js|mjs|cjs|css)$/;
const IGNORED = /(^|\/)(dist|node_modules|coverage)\/|^site\//; // site/ ships vendored, separately licensed assets (see NOTICE)
const ALLOWED = new Set(['MIT', 'CC-BY-4.0']);

function listFiles() {
  if (existsSync('.git')) {
    try {
      return execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
        encoding: 'utf8',
      }).split('\n');
    } catch {
      /* fall through */
    }
  }
  return execFileSync('find', ['.', '-type', 'f', '-not', '-path', '*/node_modules/*'], {
    encoding: 'utf8',
  })
    .split('\n')
    .map((f) => f.replace(/^\.\//, ''));
}

const files = listFiles().filter(
  (f) => f && EXTENSIONS.test(f) && !IGNORED.test(f) && existsSync(f),
);
const problems = [];
for (const f of files) {
  const head = readFileSync(f, 'utf8').split('\n').slice(0, 5).join('\n');
  const match = head.match(/SPDX-License-Identifier:\s*([\w.-]+)/);
  if (!match) problems.push(`${f}: missing "SPDX-License-Identifier: MIT" header`);
  else if (!ALLOWED.has(match[1])) problems.push(`${f}: licence ${match[1]} is not allowed`);
}

if (problems.length) {
  console.error(`✖ Licence header check failed:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`✔ SPDX headers present in ${files.length} source file(s).`);
