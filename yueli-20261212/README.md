English | [简体中文](README.zh-CN.md)

# YUELI · Lunar-Gregorian Decode Deck (Issue #90)

One-page tool that converts dates between the Gregorian and Chinese lunisolar calendars — in both directions — entirely in your browser.

## What problem does it solve?

Every winter, the same friction returns: your parents' birthdays, memorial days and traditional festivals are all *lunar* dates, while every digital calendar you own speaks *solar*. Existing converters either bury the feature in a bloated "almanac" app full of ads and fortune-telling, or require you to squint at a dense table.

YUELI answers the two questions people actually ask:

1. **"What's the lunar date of <a solar day>?"** — pick a date, get the lunar month/day, the ganzhi (stem-branch) year, the zodiac animal, the day's ganzhi, the solar term if today is one, and which traditional festival falls on it.
2. **"When is <a lunar day> on the solar calendar?"** — pick lunar year / month / day and get the exact Gregorian date, including leap months (only offered in years that actually have one) and honest handling of short months (a 29-day *làyuè* has no "day 30" — the option simply isn't offered).

## How to use

- **Solar → Lunar**: pick a date (defaults to today) or hit "today" / "next Spring Festival".
- **Lunar → Solar**: pick lunar year, month (leap months marked), day, hit convert.
- **The year strip**: a horizontal bar visualizes the selected lunar year — each month's width is proportional to its real day count (29 or 30), leap months are highlighted in amber with festival dots on top. Click any month to jump into reverse conversion.
- **Copy card**: one click produces a memo card ("Solar 2026-12-12 Sat · Lunar 丙午-horse year 冬月初四 · day ganzhi 庚申 · 34 days to Laba Festival") ready to paste into the family group chat.

## Highlights

- **Bisexual conversion with leap-month awareness** — leap months appear in the picker only when the year truly has one; selecting a leap month before its regular twin is impossible to confuse.
- **The month-width strip** makes the shape of a lunar year visible at a glance: you can *see* that 2026 has no leap month, that 腊月 is a 29-day short month, and where festivals land.
- **Honest boundaries**: out-of-range dates (before 1900-01-31 / after 2100-12-31), empty input, and non-existent lunar days all get friendly one-line errors instead of silent wrong answers.
- **Dual-verified data**: the classic lunisolar table (1900–2100) was cross-checked against two independent implementations on 1,954 sampled dates — 100% agreement across 1901–2050; far-edge decades (1933/2057/2097) carry a known ±1-day discrepancy between historic tables and are disclaimed in the UI.
- Ganzhi/zodiac use the *lunar new year* boundary (what most people mean for birthdays); the UI notes that *bazi* practitioners split at 立春 instead.

## Technical notes

- Single `index.html`, zero build, zero external requests — tables for 201 years of month/leap data plus the 24 solar terms are inlined (~8 KB) from the open-source [solarlunar](https://github.com/wmzy/solarlunar) (MIT) data lineage; the conversion walk (offset → lunar year → month accounting for leap months) is a faithful port of the same algorithm.
- Pure DOM + inline SVG; the year strip is generated SVG with per-month click targets. Clipboard uses `navigator.clipboard` with an `execCommand` fallback for non-HTTPS contexts.
- 18 self-test assertions run under `#selftest` (anchored on historical Spring Festivals 2024–2026, Mid-Autumn 2025/2026, Dragon Boat 2026, leap months 2020/2023/2025/2028, round-trips, and a "no day-30 in a short month" negative case).
- All computation is local; nothing is uploaded. Works fully offline.

## License

MIT
