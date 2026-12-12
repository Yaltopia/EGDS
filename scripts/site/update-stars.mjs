// SPDX-License-Identifier: MIT
/**
 * Writes site/stars.json with the repository's GitHub star count, so the site can show it without
 * any visitor's browser calling GitHub (the privacy page promises same-origin requests only).
 * Run before each deploy. On a network or rate-limit error it keeps the previous file and exits 0.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '../../site/stars.json');
const REPO = process.env.EGDS_REPO ?? 'Yaltopia/EGDS';
const headers = { accept: 'application/vnd.github+json', 'user-agent': 'egds-site-build' };
if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

try {
  const res = await fetch(`https://api.github.com/repos/${REPO}`, { headers, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const { stargazers_count: stars, html_url: url } = await res.json();
  writeFileSync(FILE, `${JSON.stringify({ stars, url, updated: new Date().toISOString().slice(0, 10) })}\n`);
  console.log(`✔ ${REPO}: ${stars} stars → site/stars.json`);
} catch (e) {
  console.warn(`⚠ Star count not updated (${e.message}); ${existsSync(FILE) ? `keeping ${readFileSync(FILE, 'utf8').trim()}` : 'no file yet'}.`);
}
