English | [简体中文](README.zh-CN.md)

# ⚡ WATTBILL — Electricity Bill Dissection Deck

**Try it**: <https://xiangjianan.github.io/daily-tools/wattbill-20261213/>

One page that answers the monthly household mystery *"why is the power bill this high?"* — by dissecting your tiered electricity pricing bill into per-tier charges, and by settling every appliance's share of the bill.

## The problem

Residential electricity in China is billed in **tiers**: the first block of kWh is cheap, and every kWh above the threshold costs noticeably more. Most people see only a single number on the bill and have no feel for (a) how much of it is "first-tier cheap power" vs. "top-tier expensive power", (b) how close they are to jumping into the next, pricier tier, or (c) which appliance is actually pushing them over. Rate tables also differ by province and settlement cycle (monthly vs. yearly), which makes generic calculators feel untrustworthy.

## What it does

- **Bill dissection** — pick a preset (Beijing monthly tiers / Shanghai yearly-folded / Guangdong summer reference) or enter your own tier boundaries and prices, then set this month's kWh with a slider (or a precise number). A stacked bar splits the bill per tier: kWh × unit price = amount, with each tier's share of the total.
- **Tier-jump warning (the killer feature)** — a live banner tells you which tier you're in and exactly how many kWh remain before the next, more expensive tier, and how much *more* each kWh up there costs — so you know whether it's worth shifting big-appliance usage.
- **Reverse mode** — enter what the bill *said* (e.g. ¥160.26) and the tool walks the tier ladder backwards to estimate the kWh that produced it.
- **Appliance accounting** — one tap adds common appliances (inverter AC, oil heater, water heater, always-on fridge as kWh/day, router, induction cooktop…). Power × hours/day → kWh/month, costed against your tier table, with a "power thieves" leaderboard showing each device's kWh, estimated cost, and share bar. Editable name / watts / hours (or kWh/day), deletable rows.
- **Copy cards** — one tap copies a plain-text bill dissection card or an appliance split card for the family group chat.

## Honest boundaries

Presets are references only — tier prices, thresholds and settlement cycles vary by province and change with policy; the custom mode is there precisely so you can match your own bill. Time-of-use pricing and other surcharges are out of scope and disclaimed in the UI.

## Tech notes

- Single-file HTML5 + vanilla JS + CSS, zero build, zero CDN, zero network calls after load — all math runs in your browser, nothing is uploaded.
- Tier ladder math: cumulative per-segment pricing with a reverse walk (money → kWh) over the same segments.
- 10 in-page `#selftest` assertions (run `selftest()` in the console): tier-boundary totals, reverse-mode round-trips, appliance kWh math, invalid-tier rejection, zero-kWh edge.
- Headless-browser tested: bill math at tier boundaries, reverse mode, money/kWh input errors, invalid custom tiers warning, appliance add/edit/delete/re-rank, copy fallback toast, and a 375px overflow scan — zero console errors.

## License

MIT
