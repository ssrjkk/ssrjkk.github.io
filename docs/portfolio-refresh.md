# Portfolio refresh process

The catalogue in `bot/projects.json` is the common inventory of public project sites, documentation, bot links and saved previews. Private project source and account data are not published.

The [portfolio audit workflow](../.github/workflows/portfolio-audit.yml) captures desktop (1440 × 900) and mobile (390 × 844) JPEGs of public pages in Chromium and checks catalogue links. It uploads the images and a JSON report with timestamps, final URLs, HTTP results and per-page failures. A Telegram URL returning HTTP 200 does not establish that a bot answers commands; an HTTP 403/429 is an access limitation, not proof a resource is gone.

Review the candidate images visually for loading states, wrong content and confidential information before replacing saved previews. Replace only verified shots in the profile repository, update the immutable screenshot URLs in the hub and bot catalogue together, rebuild the bot bundle, run its checks and deploy using securely configured Cloudflare credentials. Do not put credentials in source or workflow files. Failed captures are not substituted with illustrations or error pages.

The production bot smoke is independent of source CI. No changes to client sites are made by this audit, and it uses no signed-in account.

## Latest reviewed capture

22 desktop and 22 mobile screenshots captured on 2026-12-16 UTC; all 97 catalogue URLs returned HTTP success. Both sets were inspected as contact sheets. [Machine-readable audit report](../assets/preview-report.json) and [profile image gallery](https://github.com/ssrjkk/ssrjkk/tree/155e4276f1b451d397d5b82c999a5b5d2b83eb9d/assets/shots). These are public-page previews, not proof of authenticated features or live Telegram command delivery.
