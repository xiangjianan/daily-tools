English | [简体中文](README.zh-CN.md)

# MEOWSCALE · Cat Portion Scale

Type in your cat's weight and life stage, paste the kcal line from the food bag, and get **exactly how many grams a day** to feed — split across meals, split across dry and wet food, all computed locally in your browser.

**Try it:** https://xiangjianan.github.io/daily-tools/meowscale-20261211/

## What problem does this solve

Every cat-food forum eventually reaches the same dead end: the vet says "feed to weight", the bag says "kcal/kg", the can says "kcal/100g", the calculator online assumes one food only. Mixing dry kibble with wet food means doing heat-share arithmetic in your head — every single day. MEOWSCALE does that math once and for all: RER = 70 × weight(kg)^0.67 (the standard WSAVA resting requirement), scaled by a life-stage factor, converted to grams per food using whatever unit your label uses.

## How to use

1. Drag the **weight slider** (0.5–12 kg, or type a value up to 15 kg).
2. Pick a **life stage**: kitten (×2.5), neutered adult (×1.2), intact adult (×1.4), weight-loss plan (×0.8), senior (×1.1). Daily kcal appears instantly.
3. For each food (dry / wet), paste the **calorie density** from the label — kcal/kg or kcal/100g, toggle per food.
4. Drag the **calorie-share slider** to decide the dry:wet energy split (the two sliders are linked and always sum to 100%). Grams per day per food update live.
5. Choose **2–4 meals** and read the per-meal card: grams of each food and kcal per meal.
6. Tap **Copy feeding card** for a plain-text summary to paste into your family group chat, or **Fill example** to see a 4.5 kg neutered adult on 4000 kcal/kg kibble + 90 kcal/100g cans.

## Highlights

- **Unit-confusion guard**: dry food entered as "200 kcal/kg" or wet food as "500 kcal/100g" triggers a plain-language hint ("dry kibble is usually ≥ 2500 kcal/kg — did you mean kcal/100g?") — the single most common mistake on feeding calculators.
- **Energy-share, not weight-share**: mixing foods by weight grams is meaningless across different calorie densities; the split here is by *calories*, which is what actually matters.
- **Weight-loss honesty**: the 0.8 factor card carries a note that weight-loss plans should target *ideal* body weight, at a rate of ≤ 1–2% body weight per week, verified with a vet.
- Treats note: keep snacks under 10% of daily calories — already inside the budget above.
- 10 in-page `#selftest` assertions (RER formula round-trip, kcal-per-gram conversion, clamping, closed-loop gram math, percentage conservation), verified in headless Chromium at 390 px and 1280 px with zero console errors.

## Technical notes

- Single `index.html`, ~490 lines, vanilla JS + CSS. Zero build, zero dependencies, zero network requests — all math runs in your browser and nothing is uploaded.
- RER = 70 × weight^0.67; DER = RER × stage factor, following the common WSAVA convention. Results are reference values; individual cats vary — consult your vet.

## License

MIT
