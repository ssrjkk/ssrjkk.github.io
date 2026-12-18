# Portfolio refresh process

The catalogue in `bot/projects.json` is the common inventory of public project sites, documentation, bot links and saved previews. Private project source and account data are not published.

The [portfolio audit workflow](../.github/workflows/portfolio-audit.yml) captures desktop (1440 × 900) and mobile (390 × 844) JPEGs of public pages in Chromium and checks catalogue links. It uploads the images and a JSON report with timestamps, final URLs, HTTP results and per-page failures. A Telegram URL returning HTTP 200 does not establish that a bot answers commands; an HTTP 403/429 is an access limitation, not proof a resource is gone.

Review the candidate images visually for loading states, wrong content and confidential information before replacing saved previews. Replace only verified shots in the profile repository, update the immutable screenshot URLs in the hub and bot catalogue together, rebuild the bot bundle, run its checks and deploy using securely configured Cloudflare credentials. Do not put credentials in source or workflow files. Failed captures are not substituted with illustrations or error pages.

The production bot smoke is independent of source CI. No changes to client sites are made by this audit, and it uses no signed-in account.

## Latest reviewed capture

On 2026-12-18 UTC, the [portfolio audit](https://github.com/ssrjkk/ssrjkk.github.io/actions/runs/50228533158) captured 23 desktop and 23 mobile screenshots. All 101 catalogue links returned HTTP 200. Both sets were reviewed as contact sheets. Each project card links to its mobile screenshot.

[Audit report](../assets/preview-report.json) · [Desktop and mobile gallery](https://github.com/ssrjkk/ssrjkk/blob/db6d9527e633a0bf4ff6877c83e1f6b88330e2ee/PREVIEWS.md)

These checks cover public pages. They do not verify authenticated features, payments or Telegram command delivery. Tippy displayed a demo notice during this capture.
