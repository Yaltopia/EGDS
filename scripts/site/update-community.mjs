// SPDX-License-Identifier: MIT
/**
 * Writes site/community.json: GitHub stars, open issues, good first issues, help wanted and contributors.
 * The site reads it from its own origin, so no visitor's browser ever calls GitHub (see the privacy page).
 * Run before each deploy. On a network or rate-limit error it keeps the previous file and exits 0.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '../../site/community.json');
const REPO = process.env.EGDS_REPO ?? 'Yaltopia/EGDS';
const headers = { accept: 'application/vnd.github+json', 'user-agent': 'egds-site-build' };
if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function get(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`GitHub API ${res.status} for ${path}`);
  return res.json();
}
const count = async (q) => (await get(`/search/issues?per_page=1&q=${encodeURIComponent(`repo:${REPO} is:issue is:open ${q}`)}`)).total_count;

try {
  const repo = await get(`/repos/${REPO}`);
  const people = await get(`/repos/${REPO}/contributors?per_page=100`);
  const data = {
    stars: repo.stargazers_count,
    openIssues: await count(''),
    goodFirstIssues: await count('label:"good first issue"'),
    helpWanted: await count('label:"help wanted"'),
    contributors: people.filter((p) => p.type !== 'Bot' && !p.login.endsWith('[bot]')).length,
    updated: new Date().toISOString().slice(0, 10),
  };
  writeFileSync(FILE, `${JSON.stringify(data)}\n`);
  console.log(`✔ ${REPO}: ${JSON.stringify(data)} → site/community.json`);
} catch (e) {
  console.warn(`⚠ Community numbers not updated (${e.message}); ${existsSync(FILE) ? `keeping ${readFileSync(FILE, 'utf8').trim()}` : 'no file yet'}.`);
}
