// SPDX-License-Identifier: MIT
/**
 * Files for AI coding assistants, written to the site root by build-components.mjs:
 *  - llms.txt        a short index (https://llmstxt.org): what EGDS is and where everything is
 *  - llms-full.txt   every component's HTML, React use and usage policy, in English, in one file
 *  - egds-rules.md   the setup prompt as a rules file to keep in a project (AGENTS.md, CLAUDE.md, …)
 */
import { AI_RULES, SITE } from './pages-setup.mjs';

const POLICY = [
  ['use', 'Use it when'],
  ['dont', 'Do not use it when'],
  ['rules', 'Rules'],
  ['a11y', 'Accessibility'],
  ['content', 'Content and language'],
];

export function llmsIndex(components, groups) {
  const byGroup = groups
    .map((g) => [g, components.filter((c) => c.group === g)])
    .filter(([, cs]) => cs.length);
  return `# Ethiopian Government Design System (EGDS)

> Open-source design system for accessible, multilingual Ethiopian public digital services: design tokens, HTML and CSS components, React packages, and a usage policy for every component. Works in Amharic, Afaan Oromoo, Tigrinya, Somali, Afar and English, with the Ethiopian calendar.

Read ${SITE}/llms-full.txt for the HTML and rules of every component in one file. Keep the rules in ${SITE}/egds-rules.md in the project (as AGENTS.md or CLAUDE.md) so they apply in every session.

## Start
- [Get started](${SITE}/en/get-started/): set up EGDS in HTML, server templates or React, with a prompt for AI assistants
- [Rules file for AI assistants](${SITE}/egds-rules.md)
- [Design guide](${SITE}/en/design-guide/): colour, type, layout, language, speed and trust
- [Theme generator](${SITE}/en/themes/): an institution's colour as tokens that pass WCAG 2.2 AA

## Files
- [tokens.css](${SITE}/vendor/egds/tokens.css): design tokens, load first
- [styles.css](${SITE}/vendor/egds/styles.css): stable components
- [egds-drafts.css](${SITE}/egds-drafts.css): draft components

${byGroup
  .map(([g, cs]) => `## ${g}\n${cs.map((c) => `- [${c.name}](${SITE}/en/components/#c-${c.id}) (${c.status}): ${c.summary.replace(/\s+/g, ' ')}`).join('\n')}`)
  .join('\n\n')}
`;
}

export function llmsFull(components, groups, render) {
  const ordered = groups.flatMap((g) => components.filter((c) => c.group === g));
  const section = (c) => {
    const { html, react } = render(c);
    const policy = POLICY.filter(([k]) => c.policy[k]?.length)
      .map(([k, label]) => `${label}:\n${c.policy[k].map((r) => `- ${r}`).join('\n')}`)
      .join('\n\n');
    return `## ${c.name}

Group: ${c.group}. Status: ${c.status}${c.status === 'draft' ? ' (load egds-drafts.css)' : ''}. ${SITE}/en/components/#c-${c.id}

${c.summary.replace(/\s+/g, ' ')}

HTML (keep the classes, ARIA attributes and structure; change only the text):

\`\`\`html
${html}
\`\`\`
${react ? `\nReact:\n\n\`\`\`tsx\n${react}\n\`\`\`\n` : ''}
${policy}${c.credit ? `\n\nCredit: ${c.credit}` : ''}`;
  };
  return `# EGDS components: HTML, React and usage policy

Generated from the component registry. Sample text is English; translate it. ${SITE}/llms.txt is the index.

${AI_RULES}

${ordered.map(section).join('\n\n---\n\n')}
`;
}

export const rulesFile = () => `# EGDS rules for AI coding assistants

Save this file in your project as AGENTS.md (Codex, Copilot, Cursor, Gemini and most assistants), CLAUDE.md (Claude Code), .github/copilot-instructions.md or .cursor/rules/egds.mdc. The assistant then follows EGDS in every session.

${AI_RULES}
`;
