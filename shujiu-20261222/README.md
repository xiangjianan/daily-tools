# SHUJIU — Ninety-Nines Countdown & Color-It-Yourself Winter Chart

English | [简体中文](README.zh-CN.md)

**SHUJIU** turns the Chinese folk tradition of 数九 (counting nine periods of nine days from the winter solstice, "shu jiu") into a live answer plus a printable, color-it-yourself wall chart: open it and it tells you which Nine and which day you're on, how long until spring ("出九"), recites the right line of the Nine-Nines rhyme, and renders the traditional 消寒图 (cold-dispelling chart) — nine plum blossoms with 81 petals, or 81 bronze coins — with every stroke up to today already inked and today's stroke dashed out for you to trace. Print it, fill one petal a day, and spring arrives when the last one is done.

## What problem does it solve

Between the winter solstice and early spring there are ~80 days with no holidays to anchor on — the coldest, greyest stretch of the year. Folk tradition solved the morale problem centuries ago with 数九: divide the cold into nine nine-day periods, track them with the rhyme (一九二九不出手，三九四九冰上走…), and fill in a 消寒图 one stroke per day. Modern calendars don't answer "今天几九了？", and paper 消寒图 templates are hard to find and come blank with no sense of progress. SHUJIU answers the countdown question instantly for any winter from 2020–2040, and generates the chart — pre-inked to today or blank for printing — locally in your browser.

## How to use

1. Open the page: the big card reads out today's status — e.g. "一九 · 第 1 天" with the solstice moment (Beijing time), a countdown chip to 出九 (day 81), the 出九 date, and when the coldest stretch (三九) begins. An 81-cell progress strip marks one cell per day.
2. Read the Nine-Nines rhyme below — the line governing the current Nine is highlighted; switch between the northern standard version and the Sichuan version.
3. Pick a chart style: 梅花版 (nine plum blossoms × nine petals) or 铜钱版 (81 bronze coins). Past days are inked, today's stroke is dashed — that's the one to draw today.
4. Use the winter selector to revisit any winter 2020–2040: past winters show fully inked charts, future ones show a blank chart ready for printing.
5. Export: 🖨️ print (clean A4 sheet with title, status, chart and rhyme — hide-all-controls print stylesheet), ⬇️ download a 2× PNG, or 📋 copy a today-card for the family group chat.

## Technical notes

- Single-file HTML + vanilla JS + CSS, zero dependencies, zero network calls, all computation local.
- Winter solstice moments are computed in-page: Meeus low-order apparent solar longitude (eq. 25.x) iterated to λ = 270°, converted to Beijing time (UTC+8); date-level self-test anchors 2020–2026 match the published calendar, and 2027–2040 all land on Dec 21–23.
- Season state machine over calendar days (epoch-day arithmetic): 入九前 (countdown to solstice, auto-selected framing when the next solstice is ≤45 days out) → 数九中 (day 1–81, nine = ⌈day/9⌉, day-of-nine = (day−1) mod 9 + 1) → 已出九 (days since 出九 + countdown to next winter); January–March dates correctly belong to the previous winter.
- Charts are generated as attribute-styled inline SVG (no CSS classes inside the SVG) so `XMLSerializer` output loads cleanly into a canvas for the 2× PNG export; print uses a dedicated `@media print` stylesheet.
- Honest edges: the rhyme is folklore with regional variants (two attested versions included, not a weather forecast); the 写九 stroke-a-character variant is described rather than faked (needs real stroke-order data); solstice accuracy is minute-level for the modern era, and the in-page `#selftest` suite (23 assertions) covers solstice anchors, season math (midnight-crossing winters, leap-year Februaries, 出九 boundaries, pre-winter framing), rhyme lookup and chart geometry.
- Verified headless in Chromium: zero console errors, zero horizontal overflow at 390 px, dash-marked "today" petal/coin = 1, past winters render fully inked (81/81), PNG-serialization smoke test green.

## License

MIT
