// SPDX-License-Identifier: MIT
/**
 * Writes site/community.json: GitHub stars, open issues, good first issues, help wanted and contributors.
 * The site reads it from its own origin, so no visitor's browser ever calls GitHub (see the privacy page).
 * Run before each deploy. On a network or rate-limit error it keeps the previous file and exits 0.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { get as httpsGet } from 'node:https';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '../../site/community.json');
const REPO = process.env.EGDS_REPO ?? 'Yaltopia/EGDS';
const headers = { accept: 'application/vnd.github+json', 'user-agent': 'egds-site-build' };
if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

// node:https over IPv4 first, not fetch: on some machines (WSL among them) IPv6 DNS fails and
// fetch times out, while an IPv4 request to GitHub works. Any other failure retries on either family.
const get = (path) => request(path, 4).catch(() => request(path, 0));

function request(path, family) {
  return new Promise((resolve, reject) => {
    const req = httpsGet({ host: 'api.github.com', path, headers, family, timeout: 15000 }, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        if (res.statusCode !== 200) return reject(new Error(`GitHub API ${res.statusCode} for ${path}`));
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          reject(e);
        }
      });
    });
    req.on('timeout', () => req.destroy(new Error(`timed out for ${path}`)));
    req.on('error', reject);
  });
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
