// SPDX-License-Identifier: MIT
/** Conventional Commits are required on every commit and pull request title. */
export default {
  extends: ['@commitlint/config-conventional'],
  // Dependabot writes "chore(deps): Bump x from 1 to 2"; its capital B is not ours to change.
  ignores: [(message) => /^chore\((deps|ci)\): Bump /.test(message)],
  rules: {
    'scope-enum': [
      1,
      'always',
      ['tokens', 'react', 'docs', 'ci', 'deps', 'governance', 'a11y', 'i18n', 'release', 'repo'],
    ],
    'trailer-exists': [2, 'always', 'Signed-off-by:'],
  },
};
