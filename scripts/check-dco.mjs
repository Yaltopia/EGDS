// SPDX-License-Identifier: MIT
/**
 * Enforces the Developer Certificate of Origin (see /DCO).
 *
 *   node scripts/check-dco.mjs --file .git/COMMIT_EDITMSG   # commit-msg hook
 *   node scripts/check-dco.mjs --range origin/main..HEAD     # CI, every commit in a PR
 *
 * Each commit must carry `Signed-off-by: Name <email>` matching its author (use `git commit -s`).
 * GitHub's own automation (Dependabot, GitHub Actions) cannot sign the DCO; its commits are exempt.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

/** GitHub's own bots, by their fixed no-reply author address. Their commits are exempt (CONTRIBUTING rule 2.6). */
export const BOTS = new Set([
  '49699333+dependabot[bot]@users.noreply.github.com',
  '41898282+github-actions[bot]@users.noreply.github.com',
]);

const SIGNOFF = /^Signed-off-by: .+ <[^<>@\s]+@[^<>\s]+>$/m;
const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args[i + 1];
};
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim();

const fail = (msg) => {
  console.error(`\n✖ DCO check failed: ${msg}\n`);
  console.error(
    '  Sign off your commits with `git commit -s` (amend: `git commit --amend -s --no-edit`,',
  );
  console.error(
    '  several: `git rebase --signoff origin/main`). See CONTRIBUTING.md#developer-certificate-of-origin.\n',
  );
  process.exit(1);
};

const file = flag('--file');
const range = flag('--range');

if (file) {
  const message = readFileSync(file, 'utf8');
  if (!SIGNOFF.test(message)) fail('commit message has no valid Signed-off-by trailer.');
} else if (range) {
  const shas = git('rev-list', '--no-merges', range).split('\n').filter(Boolean);
  const bad = [];
  let bots = 0;
  for (const sha of shas) {
    const body = git('show', '-s', '--format=%B', sha);
    const authorEmail = git('show', '-s', '--format=%ae', sha).toLowerCase();
    if (BOTS.has(authorEmail)) {
      bots++;
      continue;
    }
    const signers = [...body.matchAll(/^Signed-off-by: .+ <(.+)>$/gm)].map((m) =>
      m[1].toLowerCase(),
    );
    if (!signers.includes(authorEmail))
      bad.push(`${sha.slice(0, 10)} (${git('show', '-s', '--format=%s', sha)})`);
  }
  if (bad.length)
    fail(`commits missing a sign-off matching the author:\n    ${bad.join('\n    ')}`);
  console.log(
    `✔ DCO: ${shas.length - bots} commit(s) signed off${bots ? `; ${bots} by GitHub bots, exempt` : ''}.`,
  );
} else {
  fail('pass --file <commit-msg-file> or --range <base..head>.');
}
