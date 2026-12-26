English | [简体中文](README.zh-CN.md)

# MIDNIGHTWAVE — The Global New Year Relay Map

New Year's Eve is not a single instant. It sweeps across Earth's 38 time zones over roughly **26 hours** — from Kiritimati (UTC+14), which fires the starting gun, all the way to uninhabited Baker Island (UTC−12), which brings up the rear.

MIDNIGHTWAVE turns that relay into a live, one-screen visualization: which time zones have already crossed into the new year, who holds the baton right now, who gets it next, and how long until **your** midnight.

## What problem does it solve?

World clocks tell you the hour in other cities, but nothing shows the *sequence* of New Year arrivals. Around December 31 the same questions come up everywhere: "Which country celebrates first?", "Where is it already next year?", "How long until midnight here?" — and answering them means mentally juggling a dozen offsets. MIDNIGHTWAVE answers all of them at a glance, with a baton-relay metaphor that makes the sweep feel like a race it is.

## How to use it

- Open the page — zero input, zero network. The header shows live progress (e.g. `12 / 36 time zones have entered 2027`), a countdown to the **next baton** (city, offset, its midnight in *your* local time), and your own New Year countdown.
- The 36 lanes are listed from UTC+14 down to UTC−12. Each lane lights up gold the moment it crosses; the current baton lane gets a glow ring, and your own time zone lane is outlined.
- **Time travel**: drag the slider (or click anywhere on the mini-map) to simulate any moment of the ~26-hour sweep — perfect for planning when to message friends abroad, or just watching the wave. `Back to now` snaps back to live.
- **Copy the relay report**: one click produces a shareable status card for your New Year group chat.

## Highlights

- Fractional time zones are first-class citizens: Nepal (+5:45), India (+5:30), Myanmar (+6:30), Afghanistan (+4:30), Chatham Islands (+13:45), Marquesas (−9:30), Newfoundland (−3:30), Adelaide's summer +10:30…
- DST handled honestly via the browser's own IANA database (`Intl`): Sydney celebrates at UTC−11 summer offset, Auckland at +13, Phoenix never moves.
- UTC−12 has no permanent residents — shown as the honest "last baton" with a note, not faked as a city.
- Everything computes locally in your browser. No network requests, no data leaves the device.

## Technical notes

- Single-file HTML + vanilla JS + CSS, no build, no dependencies, no CDN.
- Each zone's midnight is found by binary search over `Intl.DateTimeFormat().formatToParts()` using a **monotone predicate** (local date ≥ Jan 1) — searching for "local date == Jan 1" directly is a non-monotonic island predicate and binary search can jump straight over the true region (a real bug caught during development).
- Offsets are derived at the New Year instant itself, so DST transitions and half/quarter-hour zones need no special cases.
- Self-test: 20 assertions (first/last baton identity, Sydney/Kathmandu/Pago Pago midnight instants, fractional offset labels, relay span 20–28 h, lane ordering invariants, next-baton semantics) — all green in Node and headless Chromium.

## License

MIT
