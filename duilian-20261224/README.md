English | [简体中文](README.zh-CN.md)

# DUILIAN · Spring-Couplet Judge

Decide which line is the upper couplet — and which side of the door it goes on — in 30 seconds, before the family argument starts.

**Try it**: <https://xiangjianan.github.io/daily-tools/duilian-20261224/>

## The problem

Every Spring Festival, millions of households paste couplets (对联) on their door — and immediately disagree: which line is the 上联 (upper couplet)? Which side is "right"? Most people only know the rule of thumb 仄起平收 (the upper line ends on an oblique tone, the lower on a level tone) but can't apply it, because modern Mandarin speakers no longer carry Middle-Chinese tone categories in their heads. Scholarly tools check entire regulated poems against the Pingshui rhyme book; nobody built a friendly judge for the two strips of paper in your hand.

## What it does

- Paste the two lines in **either order** (plus an optional horizontal scroll, 横批); the judge labels them neutrally as 联一/联二 and **rules which one is the upper couplet** by the 仄起平收 test. If both tails are level or both oblique, it honestly says "undecidable by tones" instead of guessing.
- Every character gets a **tone tile**: teal = level (平), amber = oblique (仄), grey = neutral tone (counted as level), dashed = outside the 3,755-character GB2312 level-1 dataset and therefore unjudged. Even positions (② ④ ⑥…) get markers; mismatches get a red ring.
- **Five checks** with plain-language verdicts: equal length / oblique-open-level-close / evens-alternate (二四六分明) / no same-position repeats / no triple-tone tails (三平尾·三仄尾). Famous couplets are not spared: 书山有路勤为径/学海无涯苦作舟 gets its 6th-position 为/作 clash flagged.
- A CSS door scene demonstrates the verdict: facing the door, **upper couplet on the right, lower on the left**, horizontal scroll above, 福 diamond on the door — with a note that traditional horizontal scrolls read right-to-left and modern ones left-to-right.
- **Copyable report** for the family group chat; print stylesheet hides controls and keeps just the door.
- Four preset chips: a classic pair, a "spot the flaw in a famous couplet" pair, a deliberately reversed pair, and a triple-tone-tail demo.

## Honest scope

Tone classes come from the **most common modern-Mandarin reading** of each of 3,755 GB2312 level-1 characters (data: [mozillazg/pinyin-data](https://github.com/mozillazg/pinyin-data), MIT, ~20 KB inlined, no network). The tool follows **新韵 (Mandarin four tones)** and does **not** audit historical entering-tone (入声) characters — 白/竹/菊/石/独 are level here, and the honesty card says so. Polyphonic characters (1,182 in the dataset, e.g. 得/长/一/相) are judged by their most common reading, and every polyphone appearing in your lines is called out in the checklist and report. **Word-class parallelism (对仗) is not judged** — that needs a lexicon; this tool owns rhythm and door-side logistics only. Punctuation and non-Han characters are stripped and reported; length mismatches get a line-counted error, never a crash.

## Tech

Single `index.html`, zero dependencies, zero build, works offline from a double-click. Vanilla JS + CSS only; `writing-mode: vertical-rl` renders the strips, the door scene is pure CSS. Self-test: 23 in-page `#selftest` assertions (tone lookups, verdict logic, swap detection, same-position repeats, triple tails, punctuation stripping, unknown characters, report content) plus headless-Chromium walkthroughs of the classic pair, the reversed pair, the length-mismatch error, and a 375 px overflow probe — all green. All processing is local; nothing leaves the browser.

URL parameters `?a=…&b=…&h=…` prefill the lines (used by the headless tests and handy for sharing a specific pair).

## License

MIT
