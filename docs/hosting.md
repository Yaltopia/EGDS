# Hosting the website on egds.yaltopia.com (Cloudflare Pages)

The site in `site/` is static, so Cloudflare Pages serves it as-is. `site/_headers` sets the security headers and `site/_redirects` sets the redirects. Every push to `main` that touches the site is deployed by `.github/workflows/website.yml`.

## One-time setup

You need access to the Cloudflare account that holds the `yaltopia.com` zone.

### 1. Create an API token

In Cloudflare, go to **My Profile → API Tokens → Create Token → Create Custom Token**, and give it these permissions:

| Scope                                 | Permission             |
| ------------------------------------- | ---------------------- |
| Account › Cloudflare Pages            | Edit                   |
| Zone › DNS (zone `yaltopia.com` only) | Edit — only for step 4 |

Copy the token. Also copy the **Account ID**, which is on the right of the account's Overview page, and the **Zone ID** of `yaltopia.com`.

### 2. Create the Pages project and make the first deploy

```sh
export CLOUDFLARE_API_TOKEN=…   # from step 1
export CLOUDFLARE_ACCOUNT_ID=…

npx wrangler pages project create egds --production-branch main
npx wrangler pages deploy site --project-name egds --branch main
```

The site is now live at `https://egds.pages.dev`.

### 3. Attach the custom domain

```sh
curl -sX POST "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/pages/projects/egds/domains" \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" -H "Content-Type: application/json" \
  --data '{"name":"egds.yaltopia.com"}'
```

Alternatively, in the dashboard go to **Workers & Pages → egds → Custom domains → Set up a custom domain** and enter `egds.yaltopia.com`. If the zone is in the same account, this also creates the DNS record, so you can skip step 4.

### 4. Point DNS at Pages (API route only)

```sh
export CLOUDFLARE_ZONE_ID=…     # yaltopia.com
curl -sX POST "https://api.cloudflare.com/client/v4/zones/$CLOUDFLARE_ZONE_ID/dns_records" \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" -H "Content-Type: application/json" \
  --data '{"type":"CNAME","name":"egds","content":"egds.pages.dev","proxied":true}'
```

Cloudflare issues the TLS certificate automatically. This usually takes a few minutes.

### 5. Let GitHub deploy on every push

```sh
gh secret set CLOUDFLARE_API_TOKEN  -R Yaltopia/EGDS   # paste the token
gh secret set CLOUDFLARE_ACCOUNT_ID -R Yaltopia/EGDS
```

Then go to **Settings → Environments → production** and add yourself as a required reviewer if you want to approve each deploy.

## Check it

```sh
curl -sI https://egds.yaltopia.com/en/ | grep -iE 'HTTP/|content-security-policy|strict-transport'
```

## GitHub star count

The site shows the repository's star count from `site/community.json`. The deploy workflow refreshes that file before each deploy. When deploying by hand, run this first:

```sh
node scripts/site/update-community.mjs
```

## Local preview

```sh
pnpm site:build   # regenerate the component explorer from scripts/site/registry.mjs
pnpm site:dev     # serve site/ on http://localhost:3000
```
