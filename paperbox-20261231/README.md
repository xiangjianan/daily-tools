# 📦 PAPERBOX — Custom Paper Box Net Generator

English | [简体中文](README.zh-CN.md)

**PAPERBOX** turns three numbers into a printable, cut-and-fold paper box template. Enter the *inner* dimensions (L×W×H in mm) and your material thickness, and it instantly draws the full unfolded net of a straight-tuck-end box — ready to print, cut, fold and glue.

🔗 **Online:** https://xiangjianan.github.io/daily-tools/paperbox-20261231/

## The problem it solves

You want a small custom box — for a gift, tea samples, a product prototype — but templates online come in fixed sizes, and print shops won't take one-off die-line jobs. The subtle killer detail most free generators miss: **paper thickness**. Fold a flat sheet into a box and every 90° corner consumes thickness; skip the compensation and your "80 mm" box can't hold an 80 mm item. PAPERBOX builds the net on the *outer* dimensions (inner + 2×thickness) and inserts a **relief gap of exactly one thickness `t` at every fold line**, so the finished inner walls land precisely on the size you typed.

## How to use

1. Type inner L / W / H (mm) and material thickness (cardstock ≈ 0.3 mm, greyboard ≈ 0.5–1.5 mm), pick your paper size.
2. Read the ledger: outer dimensions, net sheet size, tuck-flap and dust-flip depths, and the **honest print scale** — if the net doesn't fit A4 at 1:1 it says so in amber and tells you the resulting shrink, instead of silently scaling.
3. Download the **300 dpi PNG** (or use the print button, which prints only the net), cut along solid outlines, score along the dashed fold lines (cyan dashed = valley/inward, amber dash-dot = mountain/outward), glue the purple flap, fold the walls, tuck the lid.
4. Drag the 3D preview (mouse or touch) to sanity-check proportions before you cut.

## Design decisions

- **Zero build, zero dependencies, zero uploads** — one HTML file, all geometry computed in the browser.
- **Thickness-compensated geometry**: outer-dimension expansion + per-fold relief gaps; the ledger always shows the math (`g = t`).
- **Honest scaling**: the net is drawn at true mm scale; print scale is capped at 1:1 and never silently enlarged or shrunk.
- **Clamped closures**: tuck depth = clamp(L′/2, 6, 20) mm, dust-flip = clamp(W′/2 − g, 6, 15) mm, so slim or tall boxes still get workable flaps.
- Presets for a ring box, tea box, phone box and biscuit box; invalid input (empty / out of 5–500 mm / thickness outside 0.1–3 mm) is rejected with a friendly message.
- Dark comfortable UI; print stylesheet switches to clean black-on-white.

## Technical notes

Straight-tuck-end carton layout: main band = glue flap + 4 walls (L′/W′ alternating) with thickness relief gaps; lid assembly (cover of depth W′ + tuck tongue) hung on the back wall, mirrored assembly on the front wall; dust flaps on the side walls. The net is rendered as SVG with a mm-based viewBox (1 user unit = 1 mm) with dimension labels inside panels; PNG export serializes the SVG to a canvas sized at 300 dpi. A `selftest()` function in the console runs built-in assertion suites (outer dimensions, band width/height invariants, clamping, panel counts, scale math).

## License

MIT
