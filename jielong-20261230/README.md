English | [简体中文](README.zh-CN.md)

# JIELONG TIDY · 接龙整理台

Turn a messy WeChat-group *jielong* (chain sign-up) message into a tidy roster with headcounts and quantity totals — instantly, entirely in your browser.

**Try it**: <https://xiangjianan.github.io/daily-tools/jielong-20261230/>

## The problem

Every group organizer knows this: someone posts a sign-up chain in the group chat (`#接龙`), forty people pile on with wildly inconsistent formatting — `1. 张三`, `2. 李四 ×2`, `+1`, `王五（帮赵六带一份）`, full-width numbers, stray timestamps, a closing reminder line — and then someone has to manually count who's in, how many portions that actually is, and whether 李四 signed twice. Copying the thread into notes and hand-tallying is the nightly ritual of every class mom, team lead and dinner organizer.

## How it works

1. **Paste the raw chain message** into the left box — parsing happens on every keystroke, nothing to click.
2. Read the **roster on the right**: numbered entries, quantity badges (`×2`), inline notes, duplicate names highlighted with quantities auto-merged.
3. Check the **stat chips** (people / total portions / duplicates / "+1" guests / merges) and the warning banners.
4. **Export**: copy the tidy roster, copy a chat-ready stats summary, or download a CSV (Excel-friendly UTF-8 BOM).

### What the parser understands

- Numbering variants: `1.` `1、` `1)` `1．` `10:` and full-width `４.`
- Quantity markers: `×2` / `x2` / `*2` / `2份` / trailing `+1` (means "plus one guest" → 2 portions)
- Bare `+1` / `＋１` lines → counted as "朋友" (a plus-one guest)
- Parenthesized or quoted notes: `（帮赵六带一份）`, `(不要香菜)` — even unclosed brackets are salvaged into notes, and a `2份` mentioned *inside* a note never pollutes the quantity
- Auto-skipped lines: `#接龙` headers, the announcement title (detected by lookahead — if numbered entries follow, an unnumbered lead line is a title, not a name), pure timestamps, separator lines, closing reminders (`温馨提示…`), info lines mentioning 截止/地点/费用
- **Duplicate handling**: same name appears twice → quantities merge and the row is flagged for human confirmation (same-name-different-person happens!)
- **Strict mode toggle**: pasting a whole chat transcript? Strict mode only accepts numbered/quantity-marked lines, so small talk is ignored

## Tech notes

- Single HTML file, zero dependencies, zero build, works from `file://` — open and go
- All parsing is plain-regex + small pure functions; results render synchronously on `input` events
- Nothing ever leaves the browser: group chats are exactly the kind of data you don't upload anywhere
- Responsive two-column layout (stacks under 760 px), dark theme, touch-friendly controls
- In-page self-test: open `index.html#selftest` to run 36 built-in assertions covering numbering variants, quantity semantics, note extraction, title/info-line skipping, duplicate merging, empty input, and strict mode

## License

MIT (see repository root LICENSE).
