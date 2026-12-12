// SPDX-License-Identifier: MIT
/** Conventional Commits are required on every commit and pull request title. */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      1,
      'always',
      ['tokens', 'react', 'docs', 'ci', 'deps', 'governance', 'a11y', 'i18n', 'release', 'repo'],
    ],
    'trailer-exists': [2, 'always', 'Signed-off-by:'],
  },
};
