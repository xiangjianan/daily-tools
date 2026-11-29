English | [简体中文](README.zh-CN.md)

# 🥚 EGGTIME — Soft-Boiled Egg Timer

Pick the egg size, whether it came from the fridge or the counter, and the yolk texture you want — EGGTIME instantly gives a cooking time precise to the second, then runs a live countdown for you. A heat-diffusion model computes it from egg mass, water boil point, and even your altitude.

**Live:** https://xiangjianan.github.io/daily-tools/eggtime-20261130/

## The problem it solves

"How many minutes for a jammy egg?" has no single answer — it depends on egg size, starting temperature, your doneness preference, and even altitude (water boils below 100 °C on a plateau, so recipes lie to you). Folk wisdom gives one number for all of those variables. EGGTIME uses the actual physics instead.

## How to use

1. **Egg size** — drag the slider (40–75 g) or tap S/M/L/XL presets.
2. **Where the egg came from** — fridge (~5 °C) or room temperature (~22 °C).
3. **Yolk texture** — a temperature slider with five named stops: 流心 (molten) / 溏心 (jammy) / 绵心 (fudgy) / 沙糯 (spreadable) / 全熟 (hard). Under the hood it is the yolk-center target: 61–75 °C.
4. **Altitude** — optional; boil point drops ~1 °C per 300 m and the time is corrected automatically.
5. Hit **开始煮** (start) — a countdown ring runs while the egg cross-section animates from raw to set. A tick mark on the ring shows where "fully hard-boiled (74 °C center)" would sit, so you can see how far your texture is from it.
6. When it beeps (WebAudio, no audio files) and vibrates (mobile), plunge the eggs into an ice bath. Copy the parameter card to share.

Start timing **after the water returns to a boil**.

## How it works

The core is the classic sphere heat-diffusion approximation (Peter Barham, *The Science of Cooking*):

```
t = 0.4515 · M^⅔ · ln( 0.76 · (T_water − T_egg) / (T_water − T_yolk_target) )   [minutes]
```

- Heavier eggs, colder eggs, and higher targets take longer — the logarithm handles all three.
- Altitude lowers `T_water`, which lengthens `t` automatically — no special-case code.
- Time is defined as "center reaches target on removal, eaten immediately". It can read slightly shorter than recipe folklore (which often assumes fridge eggs plus re-boil lag); calibrate once against your own taste and nudge the slider.
- The egg cross-section animation is an illustrative progress gauge, not a real thermal profile.

## Tech notes

- Single-file HTML + vanilla JS + CSS. Zero dependencies, zero build, zero network requests.
- All computation and even the done-beep (WebAudio oscillators) happen locally in your browser. Nothing is uploaded.
- Works with mouse and touch, responsive down to narrow phones, safe-area aware.
- Self-test: open the page with `?selftest=1` or call `__selftest()` in the console (25 assertions on the physics and color interpolation).

## License

MIT
