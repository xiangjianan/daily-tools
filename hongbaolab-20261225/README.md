English | [简体中文](README.zh-CN.md)

# 🧧 HONGBAO LAB — Red Packet Lab

**One-liner:** Fire off a lucky-money red packet and tap envelopes open in your own grab order, then run a 2,000-round Monte Carlo lab that charts "luckiest-grab probability" and volatility bands by position — turning the eternal group-chat superstition about *when to tap* into actual math you can see.

## The problem

Every Chinese New Year (and every group chat), the same debate: does grabbing first pay better, or should you wait for the last slot? Folk wisdom says everything from "first is luckiest" to "the last grab takes the leftover scraps." Nobody brings data. The double-mean algorithm that powers most lucky packets is actually a lovely little probability machine — expectation identical for every position, volatility growing toward the end — but it stays invisible.

## How it works

- **① Live round** — enter amount (cent precision) and grabber count (1–100), hit send, and a wall of red envelopes appears. Tap them one by one; your tap order *is* your grab position. The crown 👑 stamps the luckiest grab, the rain cloud 🌧️ the saddest; stats show best / worst / mean / range. Or hit **open all**.
- **② Simulation lab** — one button runs 2,000 simulated rounds on the same amount/count and draws two SVG charts: per-position luckiest-grab probability (with the 1/n fairness baseline dashed in) and per-position mean ± standard deviation whiskers. Findings are generated from the actual numbers, myth-busting included: expectation is flat, volatility climbs toward the back — "grab early for stability, tap last for the gamble."
- **Shareable** — results copy as a text card for group chats; `?a=88.88&n=12` URL params drop straight into a live round.
- **Honest by design** — the algorithm note says outright that WeChat's real implementation is not public; this simulates the widely-documented double-mean method (integer cents, each grab uniform in `[1¢, 2×mean−1¢]`, last grab takes the remainder). WeChat's real caps (¥200 / 100 people) are quoted as reference while the tool allows up to ¥9,999 for experimentation.

## Edge cases handled

Empty input, non-numeric input, negative amounts, fewer cents than grabbers ("each person needs at least ¥0.01"), 101+ people, and oversized amounts all get friendly inline rejections; 1-person packets verify exactly; every round conserves the total to the cent (asserted in-page).

## Tech notes

Single-file HTML + vanilla JS + CSS, zero dependencies, zero network requests — everything (splitting, simulation, charts as hand-built SVG, clipboard) runs locally in the browser. Touch and mouse both supported, responsive down to 375 px (overflow verified by the clone-container test). 21 in-page `#selftest` assertions + headless-Chromium walkthrough (URL direct-fill, chart geometry, 375 px overflow scan) all green.

## License

MIT
