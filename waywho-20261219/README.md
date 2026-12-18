English | [简体中文](README.zh-CN.md)

# WAYWHO · 运单侦探 (Tracking-Number Detective)

Paste any parcel or waybill number — one or a messy mixed batch — and instantly learn **which courier it belongs to**, what **each segment of its format means**, and get a **real, scanner-readable Code 39 barcode** for it. Everything runs locally in your browser; tracking numbers never leave your device.

## What problem does it solve?

You find a tracking number in a spreadsheet, a group chat, or a shipping receipt — with no clue which courier handles it. Tracking aggregator sites happily accept the number (and log it, and show ads) just to tell you "unknown carrier". WAYWHO flips it around: it fingerprints the number itself (prefix + length + charset rules, ~25 rule sets covering China's major couriers, UPU S10 international mail, UPS, FedEx, DHL, TNT, USPS and more), explains its anatomy, and never phones home.

## How to use

1. Paste tracking numbers into the box — one per line, or comma/space separated; mixed junk lines with Chinese notes are auto-extracted.
2. Every number becomes a shipping-label card: a stamped carrier badge (**确定 / 疑似 / 未识别** — honest confidence levels), a segment-by-segment anatomy table (e.g. UPS `1Z` service codes decoded to names, UPU S10 country code + check-digit verdict, USPS IMpb ZIP breakdown), and a genuine **Code 39 barcode** you can scan with any scanner gun.
3. The stats strip summarizes your batch (顺丰 ×3, USPS ×2 …). **Copy report** or **export CSV** for the whole batch.

Nice details: UPU S10 numbers get a real mod-11 check-digit audit (✓/✗); OCR-suspect letters (O↔0, I↔1, B↔8, Z↔2) are auto-corrected into a "did you mean" hint; duplicate numbers are silently deduplicated; invalid lines are counted, not crashed.

## Technical notes

Single-file HTML + vanilla JS + CSS, zero dependencies, zero network requests, ~540 lines. The carrier rule base is plain regex fingerprinting; the Code 39 encoder draws SVG bars from the spec table (geometry cross-validated against the python-barcode reference implementation, element for element). Works offline — double-click the file and it runs.

## License

MIT
