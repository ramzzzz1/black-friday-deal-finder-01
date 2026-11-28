# The Deal Gazette — Black Friday & Cyber Monday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ramzzzz1/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ramzzzz1/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal-finder site of real Black Friday and Cyber Monday deals, each
found and checked by the agent on 28 November 2026, with the store link, sale
price, usual price, discount and check time — plus an honest signal of whether
each deal is really a deal.

## What it is

- **49 deals** across 15 categories and 6 stores (Amazon, Best Buy, Walmart,
  Target, Dell, Woot).
- **20 Verified discounts**: sale price and usual price both read from a source
  naming the store, confirmed by at least two independent reads (or read
  directly off the store's product page via JSON-LD). The percentage is
  arithmetic from those two prices.
- **29 On-sale listings**: the sale price was read, but no trustworthy usual
  price could be confirmed — so they show the price alone, with no percentage
  claim. Never promoted to Verified to fill the page.
- Search, category chips, store filter, discount filter (Verified only / 20%+ /
  40%+ / 50%+) and sorting (biggest discount, price, name) — all working on
  the real data. A same-product comparison on each deal page (AirPods Pro 3 at
  Amazon vs Target). A median-verified-discount chart per category, with the
  numbers in a table beside it.
- Fully static: `app/` is plain files, no network request when opened, works on
  desktop and phone.

## How prices were verified

See [`BUILDLOG.md`](BUILDLOG.md): the URL, method and timestamp for every deal.
Dell and Best Buy product pages were read directly (JSON-LD `Product.offers`);
Amazon pages block the fetcher (HTTP 403), so Amazon deals rest on two or more
independent roundups agreeing on both prices. When reads disagreed, the
discount was dropped to On sale — or the deal was dropped entirely.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to `/output` and writes
`/output/dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## Layout

- `app/index.html` — page shell
- `app/main.js` — routes (`#/`, `#/deal/<id>`), wiring, ticker, stats
- `app/data.js` — the 49 deals, each with source, method and check time
- `app/views.js` — deal cards and the detail page
- `app/filters.js` — search / filter / sort and board totals
- `app/chart.js` — median verified discount per category (SVG + table)
- `app/style.css` — broadsheet design: cream paper, near-black ink
- `screenshots/` — real renders of the site in a browser
- `BUILDLOG.md` — the verification log for every deal

---

<sub>Entered on [make.fun](https://make.fun/?ref=wrqv78bj&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
