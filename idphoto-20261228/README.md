English | [简体中文](README.zh-CN.md)

# IDPHOTO — ID Photo Print Sheet Maker

Make photo-studio-style ID photo print sheets in your browser — crop, align, tile onto 4R/6-inch or A4 paper, and download a **true 300 dpi** PNG ready for any print shop. No upload, no account, no server.

## What problem it solves

Getting ID photos printed usually means one of two bad options: pay a photo booth to re-shoot and re-print, or upload your face to some random WeChat mini-program. The actual hard part — cropping to spec and tiling the photo grid onto a sheet of 4R paper — is pure geometry that your browser can do locally in seconds. IDPHOTO does exactly that, and never lets your photo leave the device.

## How to use

1. Pick a spec: 1寸 (25×35mm), 2寸 (35×49mm), 小2寸 (33×48mm), or US visa 2×2 (51×51mm).
2. Load a photo (or try the built-in sample — it's procedurally drawn, not a real person).
3. Drag to pan, scroll/pinch to zoom; align the face with the three guide lines (top of head / eye line / chin).
4. Pick a paper (6-inch/4R or A4) — the sheet preview re-tiles live and tells you how many copies fit.
5. Download. The PNG carries a real `pHYs` chunk (300 dpi), so print shops and photo kiosks read it as a properly sized print job, not a screen-resolution image. Red dashed lines mark the cut grid.

## Technical notes

- Single `index.html`, vanilla JS + CSS, zero dependencies, zero network — works offline from a double-click (`file://`).
- All specs are 300 dpi pixel-exact: 1寸 = 295×413px, 2寸 = 413×579px, 小2寸 = 390×567px, US visa = 600×600px; 6-inch paper = 1800×1200px, A4 = 2480×3508px.
- Tiling math: `cols = floor((paperW − 2·margin + gap) / (photoW + gap))`, same for rows, with a 40px margin and 20px cutting gap.
- The 300 dpi claim is real bytes: the exporter walks the PNG chunk stream and inserts a hand-built `pHYs` chunk (11 811 pixels-per-metre, CRC-32 verified) right after `IHDR`. Verified with PIL: `dpi: (299.9994, 299.9994)`.
- Pointer Events unify mouse drag, touch pan and two-finger pinch; `setPointerCapture` failures (synthetic events, older Safari) are caught.
- A `?selftest=1` page flag runs 11 in-page assertions: tiling invariants, CRC-32 check vector (`0xCBF43926`, cross-checked against zlib), and pHYs chunk structure on a real canvas-exported PNG.
- Honest edge cases: photos below print resolution are flagged; non-image files are rejected with a friendly toast; exporting without a photo is blocked.

## License

MIT (see repository root LICENSE).
