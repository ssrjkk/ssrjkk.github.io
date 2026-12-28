# ssrjkk.github.io

[Desktop and mobile previews of all 23 sites](https://github.com/ssrjkk/ssrjkk/blob/main/PREVIEWS.md)

Reviewed on 21 December 2026 in Chrome at 1440 × 900 and 390 × 844. Wake and Agent Skills screenshots updated. Telegram links were checked for HTTP availability only.

Projects and services hub: [ssrjkk.github.io](https://ssrjkk.github.io/).

One static page, no build step. It lists public project pages with screenshots, documentation,
Telegram bots and channels, the services with prices, and contacts.

![Projects hub: hero, live projects and services](assets/hub.jpg)

## Sections

- **Selected work** — documented cases for Raven, Noema, the Verso–Corvid integration, Drafter, BotHive and Volley, with labeled demos and links to evidence.
- **Projects** — twenty-three cards, one per catalogue project: bothive, corte-deli, fruktovy, watix-demo, dn-s-Deli, raven, twinby-swipe-bot, wake, tippy-on-base, drafter, harvest, shroud, agent-skills, qualix, qa-arsenal, mobius, noema, volley, b2w-crypto-tg-bot, tt_bot, corvid_crm, verso, ssrjkk.github.io. Each card links the site, the documentation the catalogue record carries, the repository, the bot where one exists and the `?start=p_<name>` deep link into [@ssrjkk_bot](https://t.me/ssrjkk_bot)
  Search by product name or technology, or narrow the list by project type. The catalogue still works with JavaScript off.
- **Bots** — [@ssrjkk_bot](https://t.me/ssrjkk_bot), [@waketrade_bot](https://t.me/waketrade_bot), [@tippy_on_base_bot](https://t.me/tippy_on_base_bot), [@harvest_testnet_bot](https://t.me/harvest_testnet_bot)
- **Sites** — twenty-three site addresses, including this hub and the [Dikman’s Deli production site](https://dikmansdeli.ru/); availability requires a complete HTTP response, and Wake demo data is checked separately.
- **Services** — Telegram bots, stores with TG/MAX bots, Mini Apps, full-stack web apps and automation
- **About** — the author, how the projects are tested, and which engineering decisions the case studies demonstrate.
- **Contacts** — Telegram, GitHub, channels, email

## Portfolio evidence refresh

[Capture and link audit](docs/portfolio-refresh.md) — reproducible public desktop/mobile screenshots and a link report. Saved previews are replaced only after review.

## Live status

`status/worker.js` polls the twenty-seven services listed on the hub every 15 minutes on Cloudflare Cron
Triggers and keeps the last 60 checks per service in Workers KV. The page reads the worker directly, so
a status update no longer needs a commit or a Pages rebuild.

| Endpoint | What it does |
| --- | --- |
| `GET /` | current payload: `probe_method`, `generated_at`, per-service `ok`, `code`, `ms`, `uptime`, `history` |
| `GET /health` | `OK` while the last run is under 30 minutes old, then `STALE`, `NO DATA` or `BAD DATA` |
| `POST /refresh` | runs a probe now, needs the `x-status-key` header to match the `STATUS_KEY` secret |

A service counts as up only when the response is read to the end — `Content-Length` equal to the bytes
received, body under 2 MB — and answers 2xx or 3xx; the Wake demo dataset must contain eight valid simulated markets. History from an older probe method is dropped rather than averaged, so an uptime
percentage never mixes two different rules.

Polling used to be a GitHub Actions `cron: "*/15 * * * *"`. The free-plan scheduler delays runs: gaps
between probes measured up to 7 h 53 min, while the page promised a quarter of an hour. Cloudflare
executes the schedule itself, and the hub now marks data older than two intervals as stale instead of
passing it off as live.

```bash
cd status
npm test          # 36 tests, no dependencies, no network
npm run coverage  # 100% lines, 98.85% branches, 100% functions
npx wrangler deploy
```

`wrangler secret put STATUS_KEY` sets the refresh key; its value stays out of the repository. Three
drift gates keep the list honest: every page the hub links must be polled, every polled `github.io`
page must be linked from the hub, and no workflow may reference the retired Actions producer.

## Run locally

```bash
python -m http.server 8100
# http://127.0.0.1:8100/
```

## Deploy

Push to `main`. GitHub Pages serves the repository root; `.nojekyll` keeps the `assets/` directory as is.

## Author

SSRJKK — [GitHub](https://github.com/ssrjkk) · [Telegram](https://t.me/ssrjkk) · [Bot catalogue](https://t.me/ssrjkk_bot)

**Made by [ssrjkk](https://github.com/ssrjkk).**
