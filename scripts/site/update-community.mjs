// SPDX-License-Identifier: MIT
/**
 * Writes site/community.json: GitHub stars, open issues, good first issues, help wanted and contributors,
 * with each contributor's login and commit count for the wall on the home pages. Their avatars are saved to
 * site/community/avatars/, so the site reads everything from its own origin and no visitor's browser ever
 * calls GitHub (see the privacy page). build-components.mjs then writes the wall into the home pages.
 * Run before each deploy. On a network or rate-limit error it keeps the previous file and exits 0.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { get as httpsGet } from 'node:https';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '../../site/community.json');
const AVATARS = join(dirname(FILE), 'community/avatars');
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
/** An avatar, 96px, from GitHub's avatar host, as bytes and a file extension. */
function avatar(url) {
  const u = new URL(url);
  u.searchParams.set('s', '96');
  return new Promise((resolve, reject) => {
    const req = httpsGet({ host: u.host, path: u.pathname + u.search, headers: { 'user-agent': headers['user-agent'] }, family: 4, timeout: 15000 }, (res) => {
      if (res.statusCode !== 200) return reject(new Error(`avatar ${res.statusCode}`));
      const type = res.headers['content-type'] ?? '';
      const ext = type.includes('png') ? 'png' : type.includes('jpeg') ? 'jpg' : type.includes('webp') ? 'webp' : type.includes('gif') ? 'gif' : null;
      if (!ext) return reject(new Error(`avatar type ${type}`));
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({ bytes: Buffer.concat(chunks), ext }));
    });
    req.on('timeout', () => req.destroy(new Error('avatar timed out')));
    req.on('error', reject);
  });
}

const count = async (q) => (await get(`/search/issues?per_page=1&q=${encodeURIComponent(`repo:${REPO} is:issue is:open ${q}`)}`)).total_count;

try {
  const repo = await get(`/repos/${REPO}`);
  const people = (await get(`/repos/${REPO}/contributors?per_page=100`)).filter((p) => p.type !== 'Bot' && !p.login.endsWith('[bot]'));
  mkdirSync(AVATARS, { recursive: true });
  const wall = [];
  for (const p of people) {
    const login = p.login.replace(/[^A-Za-z0-9-]/g, '');
    let file = null;
    try {
      const { bytes, ext } = await avatar(p.avatar_url);
      file = `${login}.${ext}`;
      writeFileSync(join(AVATARS, file), bytes);
    } catch {
      /* no picture: the wall shows their initial */
    }
    wall.push({ login, n: p.contributions, ...(file ? { avatar: `community/avatars/${file}` } : {}) });
  }
  // drop the pictures of people no longer listed
  const keep = new Set(wall.map((p) => p.avatar?.split('/').pop()).filter(Boolean));
  for (const f of readdirSync(AVATARS)) if (!keep.has(f)) rmSync(join(AVATARS, f));
  const data = {
    stars: repo.stargazers_count,
    openIssues: await count(''),
    goodFirstIssues: await count('label:"good first issue"'),
    helpWanted: await count('label:"help wanted"'),
    contributors: people.length,
    people: wall,
    updated: new Date().toISOString().slice(0, 10),
  };
  writeFileSync(FILE, `${JSON.stringify(data)}\n`);
  console.log(`✔ ${REPO}: ${JSON.stringify({ ...data, people: data.people.length })} → site/community.json`);
} catch (e) {
  console.warn(`⚠ Community numbers not updated (${e.message}); ${existsSync(FILE) ? `keeping ${readFileSync(FILE, 'utf8').trim()}` : 'no file yet'}.`);
}
