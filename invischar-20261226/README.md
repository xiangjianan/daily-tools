English | [简体中文](README.zh-CN.md)

# INVISCHAR · 隐形字符侦探 — Invisible Character X-Ray

Paste any text and see what your eyes can't: INVISCHAR scans every character and exposes the invisible ones — zero-width spaces, bidi controls, Unicode tag characters, odd spaces and homoglyph lookalikes — then lets you strip them back out again, all in your browser.

## What problem it solves

Invisible Unicode is no longer exotic. It hides AI-text watermarks (zero-width clusters), powers the **Trojan Source** compiler attack (bidi controls that visually reorder code, CVE-2021-42574), carries **ASCII-smuggled prompt injections** in Unicode tag characters (U+E0000–E007F render as nothing in most UIs), and **homoglyph spoofs** (Cyrillic а in "аpple.com") still anchor phishing links. Regular editors show you nothing — you paste, ship, and only the compiler / reviewer / victim notices.

## How to use

1. Paste suspicious text into the big box — scanning is instant, nothing leaves the page.
2. Read the verdict banner (green clean / amber suspicious / red dangerous) and per-category cards listing every hit with position, codepoint and a visible placeholder glyph.
3. Hover (desktop) or long-press (touch) the X-ray view to identify any highlighted character in place.
4. In the sanitize room, pick what to clean (strip invisibles / normalize odd spaces to real spaces / map homoglyphs back to Latin), preview live, and copy the clean text, a diagnostic report, or the visible-only text.
5. Not sure? Tap a demo chip: Trojan Source snippet, ASCII-smuggled injection, homoglyph phishing link, watermarked text, or messed-up spacing.

## Tech notes

- Single-file HTML + vanilla JS/CSS, zero dependencies, zero network calls, no build step.
- Scanner walks code points (`Array.from`), classifying each against a curated table: zero-width (200B/C/D, 2060, FEFF), bidi controls (202A–202E, 2066–2069, 200E/F), tag characters (E0000–E007F with ASCII-payload decoding), abnormal spaces (00A0, 1680, 2000–200A, 202F, 205F, 3000), soft hyphen & invisibles (00AD, 2061–2064, 061C, 180E, 2800, 3164, FFA0), and a hand-picked Cyrillic/Greek↔Latin confusables map.
- Emoji-aware: a ZWJ inside an emoji sequence (👨‍👩‍👧) is flagged as legitimate rather than suspicious.
- Honest by design: the page says outright that invisible ≠ malicious — Chinese typography, math invisibles and emoji assembly are legitimate uses; the tool makes them *visible* so you can judge.
- 13 in-page `#selftest` assertions + a headless-Chromium walkthrough (demo chips, verdict classes, sanitize output, empty input, no horizontal overflow) all green.

## License

MIT
