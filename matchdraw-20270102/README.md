English | [简体中文](README.zh-CN.md)

# MATCHDRAW · Tournament Bracket Draw Board

Paste a roster, draw a single-elimination bracket in one tap, click names to advance winners, then print or share it — everything happens locally in your browser.

## What problem does it solve

Organizing a class match, company tournament or community cup usually means either signing up for an online bracket service (accounts, ads, your roster on someone else's server) or hand-drawing an ASCII tree in a group chat. MATCHDRAW is the 30-second middle ground: paste names → get a properly seeded or randomly drawn bracket → record results by clicking → print the bracket for the wall or copy the text version for the group chat.

## How to use

1. Paste the roster into the textarea, one name per line. The first line is seed #1 in seeded mode.
2. Pick a draw mode: **Random draw** (Fisher–Yates shuffle) or **Seeded snake slots** (standard 1-8-5-4 cross placement, byes go to the highest seeds).
3. Hit **开始抽签 (Draw)**. The roster size is rounded up to the next power of two; the gap becomes byes, spread across *different* first-round matches (never two byes head-to-head), and bye matches auto-advance.
4. Click a name in any match to advance it to the next round. Click again to undo. Changing an earlier result automatically invalidates stale downstream picks.
5. The champion banner lights up only when both finalists exist. Then: **📋 copy** the text version, **🔗 share** a link that encodes the whole draw + results in the URL hash, or **🖨️ print** a clean A4 sheet (controls hidden by the print stylesheet).

Roster rules: 2–64 unique names; duplicates are dropped with a warning; empty lines and extra spaces are tolerated.

## Tech notes

- Single self-contained `index.html` — vanilla HTML/CSS/JS, no build step, no CDN, no network requests.
- The bracket is generated SVG (box per match, elbow connectors, per-round labels), horizontally scrollable inside its card on narrow screens; the layout uses `min-width: 0` on grid children to avoid the classic grid blowout.
- Core logic is pure and side-effect free (`nextPow2` / `seedSlots` / `buildDraw` / `recompute`): winners are *derived* each pass, so bye auto-advance, stale-pick invalidation and the champion guard (`championOf` waits for both finalists) fall out of one 20-line recursion.
- Sharing encodes `{names, mode, picked winners}` as base64url JSON in `#d=…`; garbage hashes fall back to the bundled demo roster instead of crashing.
- Verified with 28 in-page `#selftest` assertions (seed sequences, no double-bye matches, winner propagation, stale-pick clearing, champion guard, hash round-trip) plus a Playwright walkthrough: deterministic 7-click path to a champion, toggle-to-undo clears the banner, 1-name and duplicate-input rejection, 375 px viewport with zero horizontal overflow and zero console errors.

## License

MIT — part of the [daily-tools](https://github.com/xiangjianan/daily-tools) collection.
