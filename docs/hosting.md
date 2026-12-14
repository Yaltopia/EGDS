# Host the EGDS website on Cloudflare Pages

This guide is for anyone who wants to run their own copy of the EGDS website: a fork, a translation mirror, or an institution's internal copy. You'll need a Cloudflare account, and a domain on Cloudflare if you want a custom address.

`site/` is a static site, so Cloudflare Pages serves it as it is: there's no build step on Cloudflare. Two files in `site/` configure Pages:

- `site/_headers` sets the security headers, including a strict Content-Security-Policy with no third-party origins. It also makes browsers revalidate CSS and JS on every load, because their URLs don't change between releases.
- `site/_redirects` sets the redirects.

Throughout this guide, replace these placeholders with your own values:

| Placeholder      | What it is                              | Example              |
| ---------------- | --------------------------------------- | -------------------- |
| `<project>`      | Name of the Cloudflare Pages project    | `egds-docs`          |
| `<domain>`       | Your custom address (optional)          | `design.example.org` |
| `<subdomain>`    | The part of `<domain>` before your zone | `design`             |
| `<owner>/<repo>` | Your GitHub repository                  | `your-org/EGDS`      |

## 1. Create an API token

In Cloudflare, go to **My Profile → API Tokens → Create Token → Create Custom Token**, and give it:

| Scope                                | Permission | Needed for                         |
| ------------------------------------ | ---------- | ---------------------------------- |
| Account › Cloudflare Pages           | Edit       | Creating the project and deploying |
| Zone › DNS (only your domain's zone) | Edit       | Step 4, only if you use the API    |

Then note your **Account ID**, shown on the right of the account's **Overview** page. If you use a custom domain, also note your domain's **Zone ID**.

Treat the token like a password. Keep it out of the repository, out of issues and out of chat. Use it in your own shell or as a GitHub secret.

## 2. Create the project and deploy once

From the repository root:

```sh
export CLOUDFLARE_API_TOKEN=…    # from step 1
export CLOUDFLARE_ACCOUNT_ID=…

npx wrangler pages project create <project> --production-branch main
node scripts/site/update-community.mjs     # optional: GitHub numbers for the contribute page
npx wrangler pages deploy site --project-name <project> --branch main
```

The site is now live at `https://<project>.pages.dev`.

> If Wrangler stops with "application detection … in the root of a workspace", add `--force` to the `project create` command. Recent Wrangler versions try to turn Pages projects into Workers projects and don't recognise this monorepo layout. You only need `--force` once: after the project exists, later deploys work normally.

## 3. Attach your domain (optional)

**Dashboard (easiest):** go to **Workers & Pages → `<project>` → Custom domains → Set up a custom domain** and enter `<domain>`. If the domain's zone is in the same Cloudflare account, this also creates the DNS record, so you can skip step 4.

**API:**

```sh
curl -sX POST "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/pages/projects/<project>/domains" \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" -H "Content-Type: application/json" \
  --data '{"name":"<domain>"}'
```

## 4. Point DNS at Pages

Skip this if the dashboard created the record in step 3. **Until this record exists, the domain doesn't resolve,** even though the domain shows as attached in Pages.

| Type  | Name          | Target                | Proxy            |
| ----- | ------------- | --------------------- | ---------------- |
| CNAME | `<subdomain>` | `<project>.pages.dev` | Proxied (orange) |

Add it under **your zone → DNS → Records → Add record**, or with the API:

```sh
export CLOUDFLARE_ZONE_ID=…      # your domain's zone
curl -sX POST "https://api.cloudflare.com/client/v4/zones/$CLOUDFLARE_ZONE_ID/dns_records" \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" -H "Content-Type: application/json" \
  --data '{"type":"CNAME","name":"<subdomain>","content":"<project>.pages.dev","proxied":true}'
```

If your DNS is hosted somewhere other than Cloudflare, create the same CNAME there, and finish the domain verification that the Pages dashboard shows. Cloudflare then issues the HTTPS certificate on its own, usually within a few minutes.

## 5. Deploy from GitHub on every push (optional)

`.github/workflows/website.yml` deploys `site/` whenever `main` changes. In your repository, set:

```sh
gh secret   set CLOUDFLARE_API_TOKEN     -R <owner>/<repo>    # paste the token
gh secret   set CLOUDFLARE_ACCOUNT_ID    -R <owner>/<repo>
gh variable set CLOUDFLARE_PAGES_PROJECT -R <owner>/<repo> --body <project>
gh variable set SITE_URL                 -R <owner>/<repo> --body https://<domain>   # optional
```

The deploy job stays off until `CLOUDFLARE_PAGES_PROJECT` is set, so a fork that doesn't deploy never fails. To approve each deploy yourself, go to **Settings → Environments → production → Required reviewers**.

## Check it

```sh
dig +short <domain>                                    # should print Cloudflare addresses
curl -sI https://<domain>/en/ | grep -iE 'HTTP/|content-security-policy|strict-transport'
```

| Symptom                                             | Cause and fix                                                                                                                                                                           |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Server not found" or `NXDOMAIN`                    | The CNAME from step 4 is missing                                                                                                                                                        |
| Certificate error in the first minutes              | The certificate is still being issued. Wait 5–15 minutes                                                                                                                                |
| `*.pages.dev` works but the domain shows 522 or 404 | The domain isn't attached to the project. Repeat step 3                                                                                                                                 |
| "Star" instead of numbers on the contribute page    | Deployed without the `functions/` folder (run `wrangler` from the repository root), and `site/community.json` is missing. Run `node scripts/site/update-community.mjs` before deploying |

## Search engines

Every page carries a canonical address, `hreflang` links to the same page in the other languages, social cards (with `site/brand/og-card.png`) and, on the home pages, structured data. The build also writes `site/robots.txt` and `site/sitemap.xml`. All of them use the address in `SITE` at the top of [`scripts/site/seo.mjs`](../scripts/site/seo.mjs): a fork that publishes on another domain changes it there and runs `pnpm site:build`.

After the first deploy, add the site to Google Search Console and Bing Webmaster Tools and submit `https://<domain>/sitemap.xml`.

## Community numbers

The header's star button, the contribute page and the GitHub links show stars, open issues and contributor counts. They update on their own:

- **Live:** `functions/community.json.js` is a Cloudflare Pages Function that answers `/community.json`. It asks GitHub on Cloudflare's servers and caches the answer at the edge for 15 minutes, so a new star shows within about 15 minutes without a redeploy. `wrangler pages deploy` picks up the `functions/` folder when it runs from the repository root, as the commands above do.
- **Fallback:** `scripts/site/update-community.mjs` writes `site/community.json` at deploy time. The function uses it for any number GitHub does not return, for example when GitHub rate-limits.
- **Privacy:** the visitor's browser only fetches `/community.json` from the site itself and never contacts GitHub, so the privacy page's promise and the Content Security Policy hold.
- **Forks and limits:** for a fork, set `EGDS_REPO=<owner>/<repo>`, both for the script and as a Pages environment variable for the function. A `GITHUB_TOKEN` Pages secret raises GitHub's rate limit, but none is needed. The function makes at most 5 GitHub requests every 15 minutes in each Cloudflare location, well within the free plan.

## Local preview

```sh
pnpm site:build   # regenerate the generated pages (explorer, docs, contribute hub)
pnpm site:dev     # serve site/ on http://localhost:3000
```
