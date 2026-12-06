English | [简体中文](README.zh-CN.md)

# WASHGLYPH — Laundry Care Symbol Decoder

Point at the symbols on your clothing label, and instantly get plain-language care instructions — wash temperature, bleaching rules, drying method, ironing heat, and dry-cleaning limits, plus combination warnings that catch label contradictions. Runs 100% in your browser. Nothing is uploaded.

## What problem does it solve?

Laundry care tags are hieroglyphics to most people: a tub with two dots, a triangle with slashes, a square with a circle inside. ISO 3758 / GB/T 8685 defines them, but nobody carries the standard around. The result: shrunken wool sweaters, bleached prints, and melted synthetic fabric. WASHGLYPH turns those 28 glyphs into plain speech in two taps.

## How to use it

1. Open `index.html` in any browser (double-click works, works on phones too).
2. Tap the symbols you see on the label, category by category — tub = washing, triangle = bleaching, square = drying, iron = ironing, circle = professional care. An ✕ over any of them means "don't".
3. Read the plain-language interpretation below, along with combination warnings (e.g. "no washing + dry-cleanable → take it to the dry cleaner").
4. Copy the care instructions as text to share, or hit **Clear** to start over.

Four one-tap presets (cotton tee / wool sweater / jeans / technical jacket) demonstrate typical combinations instantly.

## Technical notes

- Single HTML file, zero dependencies, zero build step, zero network requests.
- All 28 symbols are hand-drawn inline SVG (no icon fonts, no images).
- Interpretation engine: per-symbol plain-language copy + a rules table for cross-category combinations (wash × care, drying cautions, bleach chemistry).
- 8 built-in `#selftest` assertions run on load; the pass badge is in the footer.
- Everything is computed locally — no account, no upload, no analytics.

## License

MIT
