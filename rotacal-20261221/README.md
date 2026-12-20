# ROTACAL — Shift-Rotation Calendar Generator

English | [简体中文](README.zh-CN.md)

**ROTACAL** turns your shift rotation cycle (like `白白中中夜夜休休` — day, day, swing, swing, night, night, off, off) plus an anchor date into a color-coded month calendar, a "what about today" card, a consecutive-days-off scanner, and a downloadable `.ics` file your phone calendar can absorb — so the question "when is my next real day off?" finally has a one-screen answer.

## What problem does it solve

Hundreds of millions of people work rotating shifts — factory lines, hospitals, police, utilities, transit. Their rest days don't follow weekends, so three questions dominate their lives: *What shift am I on today? When is my next block of days off? Can my family see my month at a glance?* Generic calendar apps assume Monday–Friday; paper schedules pinned to the fridge can't follow you. ROTACAL models your actual rotation as a cycle string and answers all three instantly, on any device, with nothing sent anywhere.

## How to use

1. Paste your rotation cycle into the cycle field — only four characters are recognized: `白` (day), `中` (swing), `夜` (night), `休` (off), in rotation order, 2–31 days long. Or tap a preset: 四班三倒 (4-cycle), 两班对倒 (8-cycle), 上二休二, and more.
2. Set the anchor date — the day the first character of your cycle falls on. Shift math uses the day difference modulo cycle length, negative offsets included.
3. Edit the shift times (e.g. `23:00-07:30`) — ranges crossing midnight are detected automatically and labeled "next day".
4. Read the top card: today's shift with times and a suggested wake-up alarm (1 hour before), or today's next workday if you're off.
5. Browse the month grid — every day color-coded (blue day / amber swing / violet night / green off), today ringed; tap any day for its shift and countdown.
6. Check the consecutive-off scanner: every run of ≥2 off days in the next 90 days, with start dates and countdowns, plus a 30-day workday count and 90-day night-shift tally.
7. Export: download an `.ics` covering the next 180 days of shifts (floating local times, night shifts correctly span midnight) and open it on your phone to merge into the system calendar; copy the month as plain text for the family group chat; copy a share link that encodes your whole config in the URL hash — a coworker opens it and gets your exact setup; print a clean month sheet.

## Technical notes

- Single-file HTML + vanilla JS + CSS, zero dependencies, zero network calls. Configuration persists in `localStorage`; sharing encodes `{pattern, anchor, times}` as base64 JSON in the URL hash.
- Rotation math: `shift(date) = cycle[((date − anchor) mod L) + L] mod L` over local calendar days (`Math.round(diff/86400000)`), so DST-less local dates, leap years, and past anchors all behave.
- Time ranges parse flexibly (`08:00-16:30`, full-width colons, `至`/`~` accepted); a range whose end ≤ start is treated as crossing midnight for both the calendar detail and the `.ics` `DTEND` (next-day date).
- `.ics` uses floating local times (no `Z`, no VTIMEZONE needed) with stable UIDs, so re-importing doesn't duplicate events.
- Honest edge handling: unknown characters in the cycle get a per-position error ("第 3 个字「X」不认识"); out-of-range cycle lengths and impossible times are rejected while keeping the last valid state; invalid time formats keep their previous values rather than silently corrupting the schedule.
- 17 built-in self-test assertions run in-page on load (cycle validation, time parsing incl. midnight-crossing, rotation math incl. negative offsets and full-cycle wraps, consecutive-off detection, `.ics` structure with next-day DTEND and CRLF endings); verified headless in Chromium with zero console errors and zero horizontal overflow at 375 px.

## License

MIT
