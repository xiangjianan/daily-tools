English | [简体中文](README.zh-CN.md)

# REGLENS — Regex ER (正则急诊室)

Paste a regex, get an instant three-part diagnosis: a railroad diagram, a plain-language translation, and a defect scan — including a **live catastrophic-backtracking detonation test**. 100% local, zero upload.

**Play**: <https://xiangjianan.github.io/daily-tools/reglens-20261229/>

## What problem does it solve

Every developer has met this moment: a regex from Stack Overflow (or AI) that "seems to work", but nobody can say what it actually matches, why it hangs on long strings, or which `.` silently matches more than intended. Existing visualizers draw you a picture and stop there. REGLENS goes further and acts like an ER triage desk:

1. **Railroad diagram (SVG)** — branches draw as forks, quantifiers as loop arcs, groups framed with dashed boxes (capturing / non-capturing / named / lookahead / lookbehind each labeled). Hover any node and the corresponding fragment of your regex lights up in the mirror above, and vice versa — the picture and the source stay linked.
2. **Plain-language translation** — every construct gets a one-line Chinese explanation (`\d{2,4}` → "the block above repeats 2 to 4 times (greedy)"), so non-regex-fluent teammates can review it too.
3. **Defect scan** — the differentiator:
   - **Catastrophic backtracking detector**: nested quantifiers like `(a+)+$` are flagged as ReDoS bombs, and a **detonation button** proves it live — it re-tests the regex against growing strings (`a×8, 11, 14, …` plus a non-matching tail), printing real per-length timings until the exponential blow-up shows itself (typically ~100 ms at n=23, ~800 ms at n=26). A user-triggered, time-budgeted test, so the page never hangs itself.
   - Unescaped bare `.` (matches "any character" when you meant a literal dot — the classic broken-IP-address trap),
   - overall-nullable patterns (`a*`-style) that misbehave in global replace,
   - many anchors with no `m` flag (multi-line intent mismatch),
   - `u`-flag notes for `\u{…}` escapes.
   - Syntax errors are reported from the real engine, translated into friendly hints (unclosed `(`, reversed `{3,1}` ranges, stray `)`, unterminated `[…]`).
4. **Live blood test** — paste real text; matches highlight instantly with a count and timing, and the first match's capture groups render as a table (name, content, position via `hasIndices`).

Six preset chips load one tap each: the backtrack bomb `^(a+)+$`, CN mobile numbers, `HH:MM` times, the forgotten-dot IPv4, a simple email, and named-group dates — each with fitting sample text.

## How to use

1. Open the page, paste (or type) a regex; flags g/i/m/s/u are checkboxes.
2. Read the verdict banner, the diagram, the translation, and the defect cards.
3. If a 💣 backtrack-risk card appears, tap **实测引爆** to watch the timings explode.
4. Paste real text into the sample box; matches highlight live with a group table.
5. **📋 复制诊断报告** copies everything (regex, translation, findings, test result) as chat-ready text.
6. `#selftest` in the URL runs the 20-assertion in-page test suite.

## Technical notes

- Single-file HTML + vanilla JS + CSS, zero dependencies, zero build, works offline from a double-click.
- Hand-written recursive-descent regex parser builds a position-annotated AST (literals, classes with ranges/negation/escapes, quantifiers incl. `{n,m}` + lazy, alternation, capturing/non-capturing/named groups, lookarounds as labeled opaque nodes, anchors, backreferences, `\x`/`\u`/`\u{…}`); syntax errors are raised with position context and translated to hints, then cross-checked against the real `RegExp` engine for semantic rejections.
- Railroad rendering is a recursive SVG layout (no measuring DOM): sequence = inline chain, alternation = stacked branches with merge wires, quantifier = dashed loop arc + label, optional pass = lower arc; node widths estimated per character class (CJK-aware).
- The detonation test grows input length stepwise (8→26), each run under a ~400 ms budget, and stops honestly: "exploded" when doubling kicks in, "didn't hang at these lengths (still a real risk)" otherwise.
- Match highlighting uses the engine with `g`+`d` flags; zero-length matches are skipped with `lastIndex` bumping so no input can infinite-loop the preview; display caps at 2,000 hits.
- Verified: `node --check` on the extracted JS; 20 in-page `#selftest` assertions; a 14-step playwright walkthrough (default render, broken regex banner, empty input, bomb preset + live detonation to completion, bare-dot info, named-group table, hover cross-linking, report build, 375px viewport overflow-free, zero console errors).

## License

MIT
