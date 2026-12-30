# How to deploy to production

## Goal

Publish the site to `https://crowsystems.com.mx`. Builds are static and baked
into a Docker image served by Caddy behind a Cloudflare Tunnel (see the
[architecture explanation](../explanation/site-hosting-architecture.md)).

The image is built on the local workstation, pushed to a private registry,
and pulled on the production host by tag — **no checkout or build on the
deploy host**.

## Prerequisites

- Local checkout of this repo with `mise`, Docker, and SSH access to the deploy host.
- `.env.deploy` in the repo root (gitignored; template keys in `.env.example`):
  `REGISTRY_HOST`, `REGISTRY_IMAGE`, `DEPLOY_HOST`, `DEPLOY_DIR`, `DEPLOY_SERVICE`.
  Docker auth for `REGISTRY_HOST` must be configured locally and on the deploy host.
- On the deploy host: `docker-compose.yml` using
  `image: ${REGISTRY_HOST}/${REGISTRY_IMAGE:-crowsys-www}:${DEPLOY_TAG:-latest}`,
  plus `.env.prod`, `.env` (with `REGISTRY_HOST` and `REGISTRY_IMAGE` for compose
  interpolation), `.cloudflare/`, and the existing `www` network. Tunnel and
  credentials are never touched by a deploy.
- `.env.prod` on the deploy host is the **single source of truth** for both build
  args (`SITE_URL`, `PUBLIC_UMAMI_BASE`, `UMAMI_WEBSITE_ID`,
  `UMAMI_RECORDER_WEBSITE_ID`) and runtime environment. `deploy:image` fetches it
  over SSH into a temporary file that is removed on exit.

## Steps

1. **Build, push, flip and verify** from the local checkout:
   ```bash
   mise run deploy                    # tag defaults to short HEAD SHA
   mise run deploy --tag <sha>        # explicit immutable tag
   ```
   This runs `deploy:image` (build + push `<tag>` and `latest`) followed by
   `deploy:remote` (SSH pull + recreate only `DEPLOY_SERVICE` + verification).

2. **Verify loop**: every `deploy:remote` checks, with a 10s timeout each:
   - `SITE_URL` returns 200 and declares `rel="canonical" href="<SITE_URL>/"`;
   - `robots.txt` and `sitemap.xml` return 200;
   - analytics script derived from `PUBLIC_UMAMI_BASE` (`/script.js` when empty
     or `/`, `<base>/script.js` for a path prefix) returns 200 using a tag
     cache-buster to bypass edge cache;
   - `docker compose ps` reports the service as `running`.

   Every gate prints `PASS` or `FAIL`. A failing gate exits non-zero, names the
   failing check, and prints the exact rollback command:
   ```bash
   mise run deploy:remote --tag <previous-tag>
   ```
   Re-run the cycle after any fix; each iteration records the deployed tag and
   gate results so the next session starts from observed state.

3. **Individual phases** (useful when diagnosing a failed gate):
   ```bash
   mise run deploy:image --tag <sha>   # publish only
   mise run deploy:remote --tag <sha>  # flip + verify only
   ```

4. **Verify the sitemap** if canonical-affecting config changed (`SITE_URL`, routes):
   ```bash
   cut -d'>' -f2 dist/sitemap.xml | grep -o 'https://[^<]*' | head
   ```
   Every URL must match the configured `SITE_URL`.

## After deploying

- If you changed canonical-affecting config, submit the sitemap in Google Search
  Console and use URL Inspection → *Request indexing* on the homepage.
- Keep the redirect bridge (`scripts/generate-redirects.mjs`) up to date with the
  route list in `dist/sitemap.xml` — re-publishing it is `git push` to `main`.
- Never point GitHub Pages at the real site build; the bridge must stay
  redirect-only, or the duplicate-host conflict returns.
