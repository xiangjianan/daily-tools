English | [简体中文](README.zh-CN.md)

# PACKFIT — Suitcase Packing Sandbox

Input your suitcase's inner dimensions and a packing list, and instantly get a layer-by-layer packing sandbox: what goes on each layer, how thick each layer is, and how much of the case depth is used up. When things don't fit, it tells you exactly who got squeezed out and why — and whether upgrading to the next box size actually saves the day (verified by re-running the packing, not hand-waving).

## What problem it solves

Everyone repacks a suitcase three times before a trip. Flat "will it fit?" math is surprisingly hard: big flat items want to be neighbors, tall awkward items (shoes, bottles) hog whole layers, and the depth budget disappears faster than you think. Packing is a 2D bin-packing problem per layer with a 1D depth budget on top — a problem humans do by trial and error and algorithms do well. PACKFIT turns that guesswork into a visible plan you can tweak item by item.

## How to use

1. Pick a box preset (20″/24″/28″ carry-on family, interior estimates) or type custom length × width × depth in cm.
2. Click preset items to add them (folded/rolled realistic sizes), or add your own with name + L/W/H + quantity. Edit quantities or delete rows anytime.
3. The sandbox re-computes on every change: per-layer top-down SVG plans (hover to highlight), a side-view stacking profile showing layer heights against the depth ruler, plus stats — layer count, used depth, space utilization, packed/unpacked counts.
4. Overflow diagnosis: each unpacked item gets a reason ("footprint too big for the case", "thicker than case depth", "no depth left for another layer"), and if a bigger preset box can fit everything, the tool proves it and says so.
5. One tap copies a plain-text layer-by-layer packing list for your group chat or notes.

## Technical notes

- Single self-contained HTML file, no build, no network, no dependencies; all layout math runs locally in your browser.
- Packing algorithm: sequential shelf packing — items sorted by footprint area (descending, height tie-break), rows stacked along the case length, items side-by-side along the width within a row, automatic 90° rotation, and a strict depth budget check whenever a row or layer would grow.
- Bilingual READMEs, dark theme, responsive for mouse and touch.
- `#selftest` runs 8 built-in assertions on load (layer mechanics, rotation rescue, plane/thick/space rejection taxonomy, conservation: packed + rejected = total, depth budget never exceeded).

## License

MIT
