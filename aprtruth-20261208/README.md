English | [简体中文](README.zh-CN.md)

# APRTRUTH · Installment APR Mirror 🪞

Reveal the *real* annual interest rate behind "0.6% per-month handling fee" installment plans (Huabei, credit-card bill installments, BNPL). Enter the amount, number of installments and the per-period fee rate, and the tool back-solves the true IRR from the cash flows, pitting the advertised nominal rate against the real one.

## The problem it solves

Flat-fee installments are quoted as "X% per period", which people multiply by 12 and read as the yearly rate. But the fee is charged on the **original** principal every month while your outstanding balance shrinks each period — so the true APR is nearly **double** the nominal one (e.g. 12 × 0.6% = 7.2% advertised, ≈ 13% real). This tool makes that gap visible, quantified and shareable.

## How to use

1. Enter the installment amount, tap a term chip (3/6/9/12/18/24) and the fee-rate chip or type your own.
2. Read the duel card: nominal vs real APR (simple-interest regulatory convention, plus compound).
3. Inspect the cash-flow chart: blue bars show what you still owe each month; the red dashed line shows the fee is still charged on the full original amount.
4. Drag the early-payoff slider: if your bank charges all remaining fees on early settlement, the real APR gets *worse* the earlier you repay — the lab quantifies both policies (charge vs waive).
5. Copy a verdict card to paste into family group chats.

## Tech notes

- Single-file HTML + vanilla JS + inline SVG; zero dependencies, zero network requests, all math runs locally (binary-search IRR back-solve, 200 iterations).
- Handles edge cases: empty/zero/negative input, absurd fee rates, month slider clamped to term, non-invertible cash flows report honestly.
- Built-in `#selftest` console assertions (payment math, IRR conservation, early-payoff comparisons).
- Works offline, mouse + touch, responsive dark UI.

## License

MIT — part of the [daily-tools](https://github.com/xiangjianan/daily-tools) series.
