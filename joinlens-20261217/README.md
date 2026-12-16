English | [简体中文](README.zh-CN.md)

# JOINLENS · SQL JOIN Microscope

Paste two small real tables, and **see exactly where every row goes under each JOIN type** — who matched, who got dropped, who got NULL-filled. The row-count ledger settles the eternal "why does my JOIN return this many rows?" mystery on the spot.

**Live demo**: <https://xiangjianan.github.io/daily-tools/joinlens-20261217/>

## The problem it solves

Every SQL learner meets JOIN types through abstract two-circle Venn diagrams — and every practitioner meets them again through the dreaded row-count surprise: "I joined two tables and got 10× the rows I expected." Static diagrams can't explain *your* data, and SQL clients won't show you *why* a row vanished or got duplicated. JOINLENS puts your own rows under the microscope.

## How to use

1. **Paste two tables** into the left/right editors — first line is column names, comma-separated. A sample user/order pair is preloaded.
2. **Pick the join keys** — the selects auto-guess the matching columns (same-name first, then id-like names).
3. **Tap a JOIN type** (INNER / LEFT / RIGHT / FULL / CROSS) — or tap a cell in the row-count ledger — and the result table re-renders with per-row source badges: green *matched*, amber *left-only → NULL-filled*, blue *right-only → NULL-filled*.
4. **Read the ledger** — live counts for all five types at once, plus a **duplicate-key alarm** that spells out the cartesian math ("key '1': 1 × 2 = 2 rows") whenever repeated key values threaten a row explosion.
5. **Copy the SQL** (a real, quoted-identifier statement reflecting your current choices) or **copy the result as CSV**.
6. Bonus: `#type=left` in the URL opens a specific view directly — shareable links.

## Edge cases handled

- Empty input, ragged rows (wrong column count), empty header cells — all get per-line plain-language errors ("Row 3 has 2 columns but the header has 3…").
- Identical column names across tables are auto-prefixed (`a.用户ID` / `b.用户ID`) so the result never lies about provenance.
- Big results are capped at 200 rendered rows with an honest "showing first 200" note; tables parse up to 500 rows.
- Keys that match nothing in an INNER JOIN get a nudge: "check for stray spaces, full/half-width chars, type mismatches."

## Technical notes

- Single `index.html`, vanilla JS + CSS, zero dependencies, zero network calls — everything is computed in your browser.
- Hash-index join implementation with per-key match lists; RIGHT/FULL unmatched rows detected against left-key membership.
- 15 in-page `#selftest` assertions (parsing, all five join counts, left/right-only detection, duplicate-key math, SQL generation, CSV export, column-collision naming) — auto-run on load, result exposed on `<body data-selftest>`.
- Verified with headless Chromium: default INNER view, `#type=full` and `#type=cross` hash views, malformed-input error rendering, 375px overflow-free.

## License

MIT — same as the repo.
