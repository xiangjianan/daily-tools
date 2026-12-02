English | [简体中文](README.zh-CN.md)

# 🧧 BONUSTRAP — Year-End Bonus Cliff Navigator

One-shot web tool that answers the question every Chinese office worker asks in December: **should my year-end bonus be taxed separately or merged into my annual comprehensive income?** — and shows exactly where the infamous "earn ¥1 more, take home ¥1,000 less" tax cliffs are.

**Online:** https://xiangjianan.github.io/daily-tools/bonustrap-20261203/

## The problem

China's "annual one-time bonus" preferential taxation (extended through end of 2027) applies monthly tax brackets to the *whole* bonus amount. That makes the take-home curve non-monotonic: at each bracket boundary (¥36,000 / ¥144,000 / ¥300,000 / ¥420,000 / ¥660,000 / ¥960,000), a slightly larger bonus suddenly taxes the entire sum at a higher rate, and net pay *drops*. Most calculators show you a single tax number; almost none show you the cliffs or warn you when your HR's proposed number lands inside a trap zone.

## What it does

- **Two-strategy showdown** — enter your bonus, pre-bonus annual salary, personal social-insurance and special additional deductions; Plan A (separate taxation) and Plan B (merged into comprehensive income) are compared live, winner highlighted, gap quantified.
- **Cliff chart** — SVG plot of take-home pay vs. bonus for both strategies, with the six trap zones shaded red and a draggable marker: drag anywhere on the chart (mouse or touch) to move your bonus and watch net pay fall off a cliff.
- **Trap zone table** — the six mathematically-derived blind ranges with "how much you lose by over-earning", current position highlighted.
- **Split lab** — the killer feature: the separate-taxation break is usable only once a year, so you can split the bonus. A slider plus a boundary-aware optimizer finds the best split (part separate, part merged) and quantifies the gain over any single strategy.
- **Copy verdict card** — one click exports a plain-text conclusion for pasting into your group chat with HR.

## Edge cases handled

- Empty / zero / negative bonus → friendly prompt, no NaN leaks
- Comprehensive taxable income below zero (deduction headroom) → detects it and explains why merging can be effectively tax-free
- Bonus > ¥1M → chart x-axis auto-scales; slider pins with numeric input still authoritative
- Merged-strategy cliffs (the annual table has its own regressions) detected separately from the classic monthly-table traps
- All arithmetic in plain floats but displayed rounded; policy caveats disclosed inline

## Tech

Single `index.html`, vanilla JS + hand-rolled SVG (no chart lib), zero dependencies, zero network calls — every number is computed locally in your browser. Policy parameters (annual/monthly bracket tables, quick-deduction constants) are small data tables at the top of the script. A built-in `#selftest` asserts the textbook tax values (¥36,000 → ¥1,080; ¥36,001 → ¥3,390.10) on load.

## Usage

Open the page, fill in up to four numbers (only the bonus is mandatory for a first look), read the verdict, drag the chart to explore, hit copy. Works offline; mobile-friendly.

## License

MIT — part of the [daily-tools](https://github.com/xiangjianan/daily-tools) series.

*Disclaimer: estimation for reference only, not tax advice.*
