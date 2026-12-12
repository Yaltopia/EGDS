// SPDX-License-Identifier: MIT
/**
 * Opens one GitHub issue per component for a framework port, plus a tracking issue that links them,
 * from the component registry. Skips components that already have an open issue with the same title.
 *
 *   node scripts/issues/create-port-issues.mjs                 dry run: print what would be created
 *   node scripts/issues/create-port-issues.mjs --create        create them (needs `gh auth login`)
 *   node scripts/issues/create-port-issues.mjs --target php    the port (default php)
 */
import { execFileSync } from 'node:child_process';
import { components } from '../site/registry.mjs';

const args = process.argv.slice(2);
const CREATE = args.includes('--create');
const target =
  (args.includes('--target') ? args[args.indexOf('--target') + 1] : 'php')?.toLowerCase() ?? 'php';
const REPO = process.env.EGDS_REPO ?? 'Yaltopia/EGDS';
const TARGETS = {
  php: { name: 'PHP', pkg: '`egds/php`', rfc: 'docs/rfcs/0001-php-port.md', label: 'php-port' },
};
const T = TARGETS[target];
if (!T) {
  console.error(`Unknown target "${target}". Known: ${Object.keys(TARGETS).join(', ')}`);
  process.exit(1);
}

const gh = (...a) => execFileSync('gh', ['-R', REPO, ...a], { encoding: 'utf8' }).trim();
const explorer = (id) => `https://egds.yaltopia.com/en/components/#c-${id}`;

const body = (
  c,
) => `Port **${c.name}** to ${T.name} as part of ${T.pkg}. See [${T.rfc}](../blob/main/${T.rfc}).

- Reference markup, preview and usage policy: ${explorer(c.id)}
- Status of the reference: **${c.status}**${c.status === 'draft' ? ' (the port follows the RFC for this component; markup may still change)' : ''}
${c.source ? `- Source of truth: \`${c.source}\`` : '- Source of truth: `scripts/site/registry.mjs`'}

## Definition of done

- [ ] \`${c.name.replace(/[^A-Za-z]/g, '')}::render()\` returns markup identical to the reference HTML (PHPUnit snapshot test)
- [ ] Every text argument is escaped; tested with \`<script>\` and quote-breaking input
- [ ] No hard-coded user-facing strings; tested with Ethiopic (አማርኛ) and Latin (Afaan Oromoo) text
- [ ] axe-core passes on the rendered output; keyboard behaviour matches the reference
- [ ] Docs page links to the usage policy
- [ ] Changeset added

## Usage policy to respect

${c.policy.rules.map((r) => `- ${r}`).join('\n')}
`;

const issues = components.map((c) => ({
  title: `${T.name} port: ${c.name}`,
  body: body(c),
  labels: [T.label, 'port', c.status === 'draft' ? 'blocked-by-rfc' : 'ready'],
}));

if (!CREATE) {
  for (const i of issues) console.log(`• ${i.title}  [${i.labels.join(', ')}]`);
  console.log(
    `\nDry run: ${issues.length} component issues + 1 tracking issue for ${REPO}. Re-run with --create (after \`gh auth login\`).`,
  );
  process.exit(0);
}

for (const [name, color, description] of [
  [T.label, '777bb4', `Port to ${T.name}`],
  ['port', 'c5def5', 'Port of a component to another stack'],
  ['blocked-by-rfc', 'fbca04', 'Waiting for the component RFC'],
  ['ready', '0e8a16', 'Ready to be picked up'],
])
  gh('label', 'create', name, '--color', color, '--description', description, '--force');

const existing = new Set(
  JSON.parse(gh('issue', 'list', '--state', 'open', '--limit', '500', '--json', 'title')).map(
    (i) => i.title,
  ),
);
const links = [];
for (const i of issues) {
  if (existing.has(i.title)) {
    console.log(`skip (exists): ${i.title}`);
    continue;
  }
  const url = gh(
    'issue',
    'create',
    '--title',
    i.title,
    '--body',
    i.body,
    ...i.labels.flatMap((l) => ['--label', l]),
  );
  links.push(`- [ ] ${url}`);
  console.log(`created: ${url}`);
}
const tracking = `${T.name} port of EGDS components`;
if (!existing.has(tracking) && links.length) {
  const url = gh(
    'issue',
    'create',
    '--title',
    tracking,
    '--label',
    T.label,
    '--body',
    `Tracking issue for ${T.pkg}. Design: [${T.rfc}](../blob/main/${T.rfc}).\n\n${links.join('\n')}\n`,
  );
  console.log(`created tracking issue: ${url}`);
}
