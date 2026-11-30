English | [简体中文](README.zh-CN.md)

# aadebt — AA Settle-Up Desk

**One line:** Enter who paid for what and who was in on it, and get the *fewest* transfers that square the whole group — with a live debt-flow diagram.

Live demo: <https://xiangjianan.github.io/daily-tools/aadebt-20261201/>

## The problem

Splitting costs after a trip, a shared flat, or a group dinner is annoying twice over: first the math (who owes whom how much, uneven participant lists, odd cents), then the settlement (a naive "everyone pays everyone" mesh can produce far more transfers than necessary). Spreadsheets are overkill; chat threads are chaos.

## How it works

1. **Add members** — type a nickname, press Enter (2–12 people).
2. **Log expenses** — pick the payer, enter the amount, optionally a note, and select which members share the cost (nobody selected = everyone splits evenly).
3. **Read the plan** — the settlement engine nets everything out and emits the minimal set of transfers (at most *n−1*), plus a circular debt diagram: green rings are owed money, red rings owe, arc thickness scales with amount.
4. **Copy the list** — one click produces a plain-text settlement sheet you can paste into any group chat.

A sample trip is preloaded via "填入示例" so you can see it work immediately.

## Technical notes

- Single-file HTML + vanilla JS + CSS, zero dependencies, zero build, works offline from a double-click (`file://`).
- **Everything is computed locally** — nothing ever leaves the browser; refresh clears all data. Privacy is a feature, not a policy.
- All money math is done in **integer cents** to avoid floating-point drift; when a total doesn't divide evenly, leftover cents are distributed one-by-one in participant order, so the books always balance exactly (verified by a conservation invariant).
- Settlement uses greedy largest-creditor × largest-debtor offsetting, which yields at most n−1 transfers.
- The page ships with a built-in self-test suite: open `index.html#selftest` to run 11 assertions against the published code.

## License

MIT (repository root).
