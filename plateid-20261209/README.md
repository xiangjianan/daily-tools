English | [简体中文](README.zh-CN.md)

# PLATEID · Chinese License-Plate Decoder

Type or paste any Chinese mainland license plate and instantly learn where it is from and what it is: province, issuing-office city code, plate class and the exact background color, with every position dissected under a life-like plate card.

## What problem it solves

Everyone has stared at a plate on the road — 皖K, 蒙M, 琼C — and wondered "where is that from?" Online plate lookups are ad-riddled pages that want your query sent to a server. PLATEID decodes the plate **entirely in your browser**: the GA 36-2018 rules are plain logic, and the office-code table is bundled inline (~5 KB).

## How to use

1. Type or paste a plate — `京A·12345`, `粤BD12345`, `鲁A 1234挂`, `使123456` — separators, spaces and lower-case are all tolerated.
2. The plate renders as a real card (blue / gradient-green NEV / yellow / white police / black embassy) and each position is annotated: province, office code, serial, and special characters.
3. Tap a province chip to learn what its short form stands for, hit 🎲 for a random valid plate, or 📋 to copy a plain-text decode card.

What it decodes honestly:

- **New-energy rule decoded**: 8-position plates are NEV — first serial slot `D`/`F` means small car, last slot means large vehicle (buses, coaches); `D` = BEV, `F` = PHEV/EREV.
- **Special tails**: `挂` trailer, `学` driving-school car, `警` police — each with its own background color.
- **Honest edges**: serials never contain `I`/`O` (1/0 confusion) — flagged, not silently accepted; wrong lengths report the exact count and rule; unknown office letters are labeled "未收录" instead of guessed; 武警/military plates are noted as separate numbering systems rather than force-decoded.

## Tech notes

Single `index.html`, vanilla JS + CSS, zero dependencies, zero network calls. Office-code data adapted from the open-source [parkingwang/go-vna](https://github.com/parkingwang/go-vna) dataset. A built-in `#selftest` hash runs 13 assertions (normal/NEV/police/trailer/embassy/illegal-char/length/normalization/overflow scans) for smoke-testing.

## License

MIT — part of the [daily-tools](https://github.com/xiangjianan/daily-tools) collection.
