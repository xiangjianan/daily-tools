# SLEEPLOOP · Sleep Cycle Planner

English | [简体中文](README.zh-CN.md)

A single-file browser tool that turns the classic "when should I go to bed?" question into a visual, phase-aware plan based on 90-minute sleep cycles.

## What it solves

Generic sleep calculators spit out a dry list of bedtimes. SLEEPLOOP goes one step further: it shows **which sleep phase your alarm will drag you out of**, so you can see *why* snoozing 10 minutes can make you groggy — the pointer may fall right back into deep sleep.

## Features

- **Two modes**
  - *Bedtime mode*: enter your target wake time, get bedtimes for 6/5/4/3 cycle options (9h / 7.5h / 6h / 4.5h).
  - *Sleep-now mode*: tap "sleep right now" and get the earliest decent wake times.
- **Adjustable sleep latency** (0–45 min) — the time it takes you to actually fall asleep.
- **Phase chart**: each cycle is drawn as deep → light → REM blocks; deep-sleep share shrinks and REM grows across the night (simplified public-health model). Drag the wake pointer along the timeline to probe any moment and get an instant verdict: *deep-sleep wake (groggy) / light-sleep wake (okay) / REM-end wake (refreshed)*.
- **Quality verdict per slot**, with a friendly note on sleep inertia and snooze traps.
- **One-tap copy** of the full schedule, and a shareable URL that preserves your settings (mode, time, latency).
- Dark, calm night palette; responsive layout; mouse + touch supported.

## How to use

1. Open `index.html` in any browser (double-click works; no server, no network needed).
2. Pick a mode, set your target wake time (or hit "sleep now"), tune the latency slider.
3. Click a cycle slot to lock it in, drag the orange pointer on the chart to explore wake moments.
4. Copy the schedule or the page link.

## Technical notes

- Pure HTML5 + CSS + vanilla JavaScript in **one file** (~600 lines). Zero dependencies, zero build, fully offline; all math runs locally in the browser (privacy-first).
- Time arithmetic is done in minutes mod 1440, so midnight rollover is handled.
- An inline `#selftest` block asserts 10 core invariants (parsing, formatting, cross-midnight math, phase boundaries, slot generation) on every load; failures surface in the console and the page title.
- The sleep model is a simplified consumer-grade approximation (single cycle ≈ 90 min), for schedule planning only — not medical advice.

## License

MIT
