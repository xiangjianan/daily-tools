English | [简体中文](README.zh-CN.md)

# HANZIGRID · 田字格字帖生成器

Paste a list of Chinese characters, get a print-ready A4 copybook (practice worksheet) instantly — with Tian-character grid guides, light-gray tracing characters, and alternating trace/write modes. Everything is generated locally in your browser.

## The problem

Every week, Chinese school teachers and parents hand out practice copybooks for the week's new characters. Ready-made worksheet sites are full of ads, require sign-ups, watermark exports, or upload your text to a server — and they rarely offer the classic 田字格 (Tian grid) or 米字格 (Mi grid) layout with adjustable tracing depth. HANZIGRID does the whole job in one page: paste, tune, print.

## How to use

1. Paste your character list into the box (punctuation, spaces and newlines are all fine — non-Chinese characters are filtered and counted automatically, duplicates removed).
2. Pick a grid style — 田字格 (Tian), 米字格 (Mi), or plain squares.
3. Pick a practice mode:
   - **描写交替** (Trace & write) — each character gets 1 traced cell followed by N-1 blank cells to write freely.
   - **全描红** (All tracing) — every cell shows a light-gray model character.
   - **全空格** (Blank) — empty grids for dictation from memory.
4. Adjust cells-per-character (3–12) and tracing depth (8–42% ink), set a title and name line.
5. Hit **Print** for a pixel-exact A4 sheet (choose A4 portrait, margins "None"), or **Save PNG** to export each page as a 2× image.

## Technical notes

- Single-file HTML5 + vanilla JS + SVG, zero dependencies, zero build, works offline from `file://`.
- Page geometry is computed in 96-dpi pixels (794×1123 ≈ A4 at 100% scale); 13 × 17 cells per page, `@media print` CSS with `page-break-after` for clean multi-page printing.
- Traced model characters are rendered as SVG `<text>` with a Kai-style font stack and adjustable opacity — no outline data, no font embedding, no network.
- Deduplication, non-Han filtering, and the 300-character safety cap all run in a pure-function core (`CORE`), which ships with a built-in self-test: append `#selftest` to the URL to run it.
- Privacy-first: nothing leaves your browser — no analytics, no uploads, no fonts fetched.

## License

MIT (see repository root).
