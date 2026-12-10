# Deploy to automation.dashstack.tech (GitHub Pages + Cloudflare)

The site is already set up for this address: `astro.config.mjs` has the site URL, `public/CNAME` has the domain, and `.github/workflows/deploy.yml` builds and publishes on every push to `main`. The code is committed in this folder's git repository.

## 1. Log in to GitHub on this Mac

```bash
gh auth login --hostname github.com --git-protocol https --web
```

1. "Authenticate Git with your GitHub credentials?": press **Enter** (Yes).
2. Copy the one-time code it shows (like `ABCD-1234`), press **Enter** to open the browser.
3. In the browser, paste the code and click **Authorize**. Use the account that owns www.dashstack.tech.
4. Back in the terminal, wait for **"✓ Logged in as YOUR-USERNAME"**.

Check:

```bash
gh auth status
```

## 2. Create the repository and push

Run inside the `website` folder:

```bash
cd /Users/ravi/reel/website
```

```bash
gh repo create dashstack-automation --public --source . --push
```

This creates `github.com/YOUR-USERNAME/dashstack-automation` and uploads the site. (Public is needed for free GitHub Pages.)

## 3. Turn on GitHub Pages

```bash
gh api -X POST repos/{owner}/dashstack-automation/pages -f build_type=workflow
```

Or in the browser: repository → **Settings** → **Pages** → **Source: GitHub Actions**.

Then start the first deploy (or just wait, pushing already started it):

```bash
gh workflow run deploy.yml
```

Watch it: repository → **Actions** tab. It takes about 1–2 minutes and should end with a green tick.

## 4. Add the DNS record in Cloudflare

Cloudflare dashboard → **dashstack.tech** → **DNS** → **Records** → **Add record**:

| Field | Value |
|---|---|
| Type | `CNAME` |
| Name | `automation` |
| Target | `YOUR-USERNAME.github.io` |
| Proxy status | **DNS only** (grey cloud) |
| TTL | Auto |

Save.

## 5. Set the custom domain on GitHub

Repository → **Settings** → **Pages** → **Custom domain**: `automation.dashstack.tech` → **Save**.

Wait until the DNS check shows a green tick (a few minutes), then tick **Enforce HTTPS**. The certificate can take up to an hour the first time.

## 6. Check

Open https://automation.dashstack.tech, then `/hi/` and `/gu/`.

## HTTPS (how it is set up now)

The `automation` record is **Proxied** (orange cloud), so Cloudflare serves HTTPS with its own certificate, the same as `www`. Keep it that way.

- Do **not** tick "Enforce HTTPS" in GitHub Pages settings while the record is proxied, or the site can loop on redirects.
- Cloudflare **SSL/TLS → Edge Certificates → Always Use HTTPS** should be on, so `http://` visitors are sent to `https://`.
- If you ever see "too many redirects", set **SSL/TLS → Overview** to **Full**.

## Updating the site later

Edit, then:

```bash
git add -A && git commit -m "Update site" && git push
```

GitHub rebuilds and publishes automatically.
