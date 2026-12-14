// SPDX-License-Identifier: MIT
/**
 * GET /community.json, live: GitHub stars, open issues, good first issues, help wanted and contributors.
 *
 * A Cloudflare Pages Function. It runs on Cloudflare's servers, not in the visitor's browser, so the
 * visitor still only talks to egds.yaltopia.com (privacy page and CSP unchanged). Each answer is cached
 * at the edge for 15 minutes, so the numbers follow GitHub without a redeploy and GitHub's rate limits
 * are never reached. If GitHub fails, each number falls back to the static site/community.json that
 * scripts/site/update-community.mjs writes at deploy time. A GITHUB_TOKEN variable, if the project
 * owner sets one, raises GitHub's limits; none is needed.
 */
const TTL = 900; // seconds at the edge
const REPO = 'Yaltopia/EGDS';

export async function onRequestGet({ request, env, waitUntil }) {
  const cache = caches.default;
  const key = new Request(new URL('/community.json', request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;

  const repo = env.EGDS_REPO || REPO;
  const headers = { accept: 'application/vnd.github+json', 'user-agent': 'egds-site' };
  if (env.GITHUB_TOKEN) headers.authorization = `Bearer ${env.GITHUB_TOKEN}`;
  const gh = (path) =>
    fetch(`https://api.github.com${path}`, { headers }).then((r) =>
      r.ok ? r.json() : Promise.reject(r.status),
    );
  const count = (q) =>
    gh(
      `/search/issues?per_page=1&q=${encodeURIComponent(`repo:${repo} is:issue is:open ${q}`)}`,
    ).then((d) => d.total_count);

  // the deploy-time file: the fallback for any number GitHub does not give
  let data = {};
  try {
    const r = await env.ASSETS.fetch(new Request(new URL('/community.json', request.url)));
    if (r.ok) data = await r.json();
  } catch {
    // no deploy-time file: GitHub's numbers only
  }

  const [stars, openIssues, goodFirstIssues, helpWanted, contributors] = await Promise.allSettled([
    gh(`/repos/${repo}`).then((d) => d.stargazers_count),
    count(''),
    count('label:"good first issue"'),
    count('label:"help wanted"'),
    gh(`/repos/${repo}/contributors?per_page=100`).then(
      (p) => p.filter((x) => x.type !== 'Bot' && !x.login.endsWith('[bot]')).length,
    ),
  ]);
  const live = { stars, openIssues, goodFirstIssues, helpWanted, contributors };
  let fresh = false;
  for (const [k, v] of Object.entries(live)) {
    if (v.status === 'fulfilled' && typeof v.value === 'number') {
      data[k] = v.value;
      fresh = true;
    }
  }
  if (fresh) data.updated = new Date().toISOString();

  const res = new Response(`${JSON.stringify(data)}\n`, {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      // browsers keep it 5 minutes; the edge copy is the one that matters
      'cache-control': `public, max-age=300, s-maxage=${fresh ? TTL : 60}`,
      'x-content-type-options': 'nosniff',
    },
  });
  waitUntil(cache.put(key, res.clone()));
  return res;
}
