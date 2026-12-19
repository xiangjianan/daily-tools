# PACEBAND — Pace Band Maker for Runners

English | [简体中文](README.zh-CN.md)

**PACEBAND** turns a target finish time into a printable, cut-and-tape pace band you wear on your wrist on race day — every kilometre's target elapsed time, in order, at a glance.

## What problem does it solve

Runners chase a goal time during marathons and halves, but a watch only tells you *elapsed* time — not whether you're on track at km 23. Paper pace bands (sold at race expos) solve this; but the ones you buy are generic (even splits only), and you still have to squint at the expo schedule. PACEBAND generates your own, exactly tuned to your goal and your pacing philosophy, at home, for free.

## How to use

1. Pick a race distance (full 42.195 km / half 21.0975 km / 10 km / custom up to 300 km).
2. Set your target finish time — or type a goal pace (`5:41`) and the finish time computes backwards.
3. Choose a split strategy with one slider: even (50%), positive split (front-loaded 48%), or negative split (back-loaded 52%). The card explains the front/back paces and the exact time gap.
4. Optionally set a start clock time — each cell gains a wall-clock arrival time so your support crew knows when to expect you at any point (handles crossing midnight).
5. Print (the layout is pre-formatted as two real-size strips, 186 mm × 24 mm each — cut along the dashed borders and tape them into a ~39 cm loop), or copy the text table to your running group.

The band itself: gradient-colored cells (fresh blue → finish-line amber), highlighted every 5 km, the 30–35 km "wall zone" flagged for marathons, and a gold finish cell.

## Technical notes

- Single-file HTML + vanilla JS + CSS, zero dependencies, zero network calls — all math runs locally.
- Pacing math: two-segment linear interpolation over distance — the front half (D/2) is covered at one constant pace taking `total × r`, the back half at another taking `total × (1−r)`; `r = 50%` collapses to perfectly even splits.
- Honest edge handling: paces faster than the marathon world record trigger a "did you drop a digit?" warning; very slow paces are accepted cheerfully; empty/negative inputs get plain-language errors; wall-clock labels wrap past midnight with a "next day" tag.
- 25 built-in self-test assertions run in-page via the `#selftest` URL hash; verified headless in Chromium at 375 px and 1280 px with zero horizontal overflow.

## License

MIT
