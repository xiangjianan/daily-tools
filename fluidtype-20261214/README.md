English | [简体中文](README.zh-CN.md)

# FLUIDTYPE · fluid `clamp()` type workshop

Type a pair of viewport widths and a pair of font sizes, and FLUIDTYPE instantly emits a production-ready `clamp()` fluid-type declaration — then lets you *watch it work* on a live specimen. Paste any `clamp()` back in and it decodes the breakpoints, slope and clamped zones in plain language.

## The problem

Fluid typography is standard practice, but the `calc()` arithmetic inside `clamp(1rem, ???, 2rem)` is fiddly: rem normalization, vw coefficient, the intercept term — easy to get subtly wrong, and most calculators stop at generating the string. Nobody shows you *where* your type is actually fluid vs clamped, and nothing tells you what an unfamiliar `clamp()` you found in a codebase actually does.

## How it works

1. **Generate** — enter min/max viewport (px) and min/max font size (px or rem), get `clamp(1rem, 0.5856rem + 1.7681vw, 2rem)` plus the slope spelled out ("viewport +100px → font ≈ +1.77px").
2. **See it** — an SVG curve charts 320–1600px: amber dashed flats are the clamp zones, the blue segment is the fluid range; drag the viewport slider and the specimen headline re-renders live with a readout of which zone you're in and the exact px at that width.
3. **Decode** — paste any `clamp()` (fixed rem/px endpoints, `calc(…rem + …vw)` middle term, trailing semicolon tolerated) and it recovers the breakpoints, flags degenerate cases in plain language (static middle term = the whole thing is a fixed size; equal endpoints = dead-locked type; negative breakpoint = the fluid segment never happens on real screens), then loads the parameters back into the calculator for tweaking.
4. **Scale** — one tap turns the base size and a ratio (1.067–1.333) into a full Utopia-style five-step `:root` fluid type scale (`--step--1` … `--step-3`), ready to copy.

## Notes

- Single self-contained HTML file, no build, no network, no tracking — everything computes locally in your browser.
- Output uses `rem` (16px root assumed) with the vw coefficient; endpoints validation guards inverted viewports, zero/negative sizes and warns on negative slopes (type shrinking as the screen grows) instead of silently emitting them.
- 16 in-page `#selftest` assertions (endpoint identity, linear midpoint, out-of-range clamping, decode round-trip, static/dead-lock detection, unit conversion, guards, chart nodes) plus headless checks: at a 390px viewport the browser's own `getComputedStyle` reports 16.2648px where the formula predicts 16.265px, and exactly 32px at 1280px — the generated CSS is verified against the real engine.

## License

MIT
