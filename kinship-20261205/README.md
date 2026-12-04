English | [简体中文](README.zh-CN.md)

# KINSHIP · Relative Term Lookup for Chinese Family Trees 🧧

One-click relationship chains that tell you exactly what to call that relative — and what they should call you back.

## The Problem

Every Chinese New Year (and every family dinner), you meet relatives whose correct titles you can never remember: your dad's older sister? Your husband's younger brother? Your mom's brother's wife? Guessing wrong is awkward; searching "爸爸的姐姐叫什么" one query at a time is slow.

## How It Works

1. Pick chips to build a relationship chain from "me": e.g. 爸爸 → 姐姐 → 丈夫.
2. The correct term appears instantly (姑妈 → 姑父), together with colloquial variants.
3. A reverse card shows what *they* call *you* (侄子 / 侄女), so you know both directions of the introduction.
4. Copy the whole thing as a ready-to-use introduction note.

Chips that lead to relations with no standard Mandarin term (e.g. your aunt's husband's older brother) are dimmed, and if you click them anyway the tool tells you honestly instead of inventing a title.

## Features

- 10-chip vocabulary (parents / siblings / children / spouse) composes thousands of chains, resolved by a small kinship state machine
- Handles edge collapses correctly: 爸爸的儿子 = your brother; 儿子的爸爸 (as a woman) = your husband — and yes, 儿子的爸爸 (as a man) = **yourself** 😄
- Distinguishes 堂/表 lines, 伯/叔/姑/舅/姨 by seniority, 侄/甥 by sibling gender, 孙/外孙 by child gender, in-law terms (公公婆婆 / 岳父岳母, 大伯哥小姑子…) and more
- Works with mouse and touch, responsive from 360 px phones to desktop, dark theme
- `?selftest` runs 27 built-in assertions in the page

## Technical Notes

Single `index.html`, zero dependencies, zero build, zero network. All computation happens locally in your browser — no requests, no uploads, no tracking. The engine is a pure-function state machine (`termFor` / `invertPath`), unit-tested via Node with an extra 32-case spot-check suite.

## License

MIT
