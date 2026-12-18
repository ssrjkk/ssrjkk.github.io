# Portfolio refresh process

The catalogue in `bot/projects.json` is the common inventory of public project sites, documentation, bot links and saved previews. Private project source and account data are not published.

The [portfolio audit workflow](../.github/workflows/portfolio-audit.yml) captures desktop (1440 × 900) and mobile (390 × 844) JPEGs of public pages in Chromium and checks catalogue links. It uploads the images and a JSON report with timestamps, final URLs, HTTP results and per-page failures. A Telegram URL returning HTTP 200 does not establish that a bot answers commands; an HTTP 403/429 is an access limitation, not proof a resource is gone.

Review the candidate images visually for loading states, wrong content and confidential information before replacing saved previews. Replace only verified shots in the profile repository, update the immutable screenshot URLs in the hub and bot catalogue together, rebuild the bot bundle, run its checks and deploy using securely configured Cloudflare credentials. Do not put credentials in source or workflow files. Failed captures are not substituted with illustrations or error pages.

The production bot smoke is independent of source CI. No changes to client sites are made by this audit, and it uses no signed-in account.

## Latest reviewed capture

On 2026-12-18 UTC, Chrome captured all 23 public project pages at desktop and mobile sizes. All 46 previews were visually reviewed. The report records 105 public links checked separately from the images. Tippy now opens the interactive GitHub Pages demo. Its Cloudflare landing page loads, but the API returned HTTP 503.

[Audit report](../assets/preview-report.json) · [Desktop and mobile gallery](https://github.com/ssrjkk/ssrjkk/blob/c9fecb95bf045e85766ad28cfa94654d9bfacf48/PREVIEWS.md)

These checks cover public pages. They do not verify authenticated features, payments or Telegram command delivery. Tippy displayed a demo notice during this capture.
