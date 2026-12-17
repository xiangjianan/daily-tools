English | [简体中文](README.zh-CN.md)

# DISHLINE · Backward Dinner Planner

Cooking several dishes for one dinner is a scheduling problem, yet every recipe assumes it's the only thing on the stove. DISHLINE flips the usual timer around: you set the **dinner time**, and it works **backwards** to tell you exactly when each dish should hit the heat — so the braised pork, the rice, the wings and the stir-fry all land on the table at the same moment.

## What problem does it solve?

The classic dinner-time chaos: you start the stew, forget the rice, and the vegetables are ready twenty minutes before anything else. Timers count *forward*; a real dinner needs *backward* planning from a fixed deadline. On top of that, burners are scarce — with two burners and one oven, something has to wait, and most people do that arithmetic in their heads, badly. DISHLINE makes the whole plan visible in one glance, entirely in your browser.

## How to use

1. Set the **dinner time** and the number of **stove burners** you have.
2. Add dishes — type a name, minutes and a machine (stove / oven / rice cooker / no-fire), or tap the preset chips (rice 45′, braised pork 90′, stir-fried greens 5′, roast wings 35′…).
3. Read the **timeline**: every colored bar is a dish, positioned so it *finishes exactly at dinner time*; when a machine is busy, the dish is automatically scheduled earlier. A red **"now" line** shows the current moment — any bar starting to the right of it is your next move.
4. Follow the **start list** (clock time per dish, countdown relative to now) or tap **copy** to export it as plain text.

## How the scheduling works

- **Longest-first, per-machine lanes**: dishes are sorted by duration (longest first) and packed backwards from the dinner deadline into per-machine "lanes" — N burner lanes, one oven lane, one rice-cooker lane, unlimited no-fire lane. Each dish ends exactly when the next one in its lane begins, and the first dish of every lane lands exactly at dinner time.
- **No idle gaps by accident**: with one burner and three 30/20/10-minute dishes, the plan starts exactly 60 minutes ahead — the lanes stay gapless.
- All computation is local; nothing leaves the browser. No accounts, no backend, no uploads.

## Edge cases handled

- Empty state invites you to load a demo home-style menu with one tap.
- Non-numeric / zero / negative / >600-minute durations get plain-language inline errors.
- Duplicate preset chips are politely rejected; the dish list is capped at 24.
- Times past midnight render correctly (absolute-minute arithmetic with wrap).
- Past-dinner detection switches every list row to "already passed" instead of lying with negative countdowns.

## Technical notes

Single-file HTML5 + vanilla JS + CSS, zero build, zero dependencies, works offline by double-clicking the file. Rendering is plain DOM with percentage-positioned bars; the scheduler is ~30 lines of deterministic lane packing. Verified with 9 in-page `#selftest` assertions plus 16 headless-Chromium walkthrough assertions (demo fill, bar geometry within tracks, exact clock anchors like 17:30 for a 90-minute dish before a 19:00 dinner, axis ticks, error paths, and 375 px overflow-free layout).

## License

MIT
