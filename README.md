[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/alprasta/makefun-best-household-budget-site-20261126/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/alprasta/makefun-best-household-budget-site-20261126/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# DanaRumah — Anggaran Keluarga Hartono

A household budget site for the make.fun bounty
**best-household-budget-site-20261126-1457** ("Make the best household budget site").

DanaRumah follows one fictional Jakarta family — the Hartonos, two parents
and two children — through their money in September, October and November
2026. Every figure on the site is computed from the 100+ transactions
recorded in `app/data.js`, so the dashboard, the budget bars and the monthly
report can never disagree with each other.

## What is inside

- **Dasbor** — income, spending, money left after saving, and the savings
  rate for the selected month; a donut of spending by category, daily
  spending bars, budget alerts (Belanja Harian at 98%, Pendidikan Anak 13%
  over budget), upcoming bills, and the latest transactions.
- **Transaksi** — the full list for the month with a working add form,
  delete buttons, category and type filters, and live search.
- **Anggaran** — one card per category with spent-vs-budget bars and a
  status (Aman / Hampir habis / Lewat anggaran); every budget is editable,
  as is the monthly savings amount.
- **Target Tabungan** — four savings goals (emergency fund, family holiday,
  new motorbike deposit, children's university fund) with progress bars and
  a working "add savings" control on each.
- **Tagihan** — nine November bills with due dates and paid/unpaid status;
  marking one paid records the payment as a transaction, so the totals move
  with it. The nearest unpaid bill is Cicilan Motor, due 27 November.
- **Laporan** — a three-month income-vs-spending comparison, a summary
  table, the three biggest categories, and a working CSV download of the
  month's transactions.

## How it works

The site is plain static files under `app/` — no build step, no network
requests, no libraries. Charts are hand-drawn SVG from `app/data.js`.
Open `app/index.html` in a browser, or serve it with any static server:

```sh
cd app && python3 -m http.server 8080
```

Changes you make (a new transaction, an edited budget, savings added to a
goal, a bill marked paid) are kept in the browser's localStorage when the
browser allows it, and always work for the current visit.

`main.ts` (Node 22, plain JavaScript) hands the entry in: it copies `app/`
and `screenshots/` to `/output` and writes `/output/dossier.json` with the
vendored make.fun library (`vendor/makefun-frontend.ts`, the kit's copy,
unchanged). Its output is deterministic — two runs write identical bytes.

## Run it

```sh
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080 in a browser (desktop or phone size).
Or run the entrypoint directly: `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Figures (November 2026, through 26 November)

- Pemasukan Rp 17.445.000 · Pengeluaran Rp 10.552.000 · Tabungan Rp 3.000.000 · Sisa Rp 3.893.000
- Biggest category: Belanja Harian Rp 3.420.000 (98% of its Rp 3.500.000 budget)
- Over budget: Pendidikan Anak Rp 2.035.000 vs Rp 1.800.000 (113%)
- Savings goals: Rp 38.350.000 saved of Rp 94.000.000 target (41%)

---

<sub>Entered on [make.fun](https://make.fun/?ref=58yp00jq&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
