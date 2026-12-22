English | [简体中文](README.zh-CN.md)

# KCALSWAP · Calorie Swap Counter

**Turn sweat into dinner — and dinner into sweat.** Pick an exercise, set the duration and your weight, and instantly see your burn expressed as "0.8 bowls of rice / 0.4 cups of bubble tea". Or work backwards: add the foods you're about to eat and see exactly how long each exercise takes to "pay off" the bill.

**Play online**: <https://xiangjianan.github.io/daily-tools/kcalswap-20261223/>

## The problem it solves

Fitness folklore says "running 5 km = one can of cola", but every calorie calculator out there asks you to register, download an app, or wade through ad-farm UIs to answer a question that takes one multiplication. KCALSWAP answers it the moment the page opens, with two directions most tools never bother to combine:

- **Exercise → food**: your burn rendered as a ranked list of real foods (rice, bubble tea, lamb skewers, hot pot…), each with an honest ×portion count and a bar you can eyeball.
- **Food → exercise**: tap in tonight's dinner and get the exact jog/walk/rope-swimming time it costs, per activity.

## How to use

1. **Panel ①** — tap an exercise chip, set minutes (slider or type), enter your weight. The big number shows kcal; below it, the top food equivalents appear as labeled bars.
2. **Panel ②** — tap `+` on foods to build a meal (or use the one-tap scene chips: a cup of bubble tea / hot pot dinner / ten skewers / burger combo / afternoon tea). A table shows how many minutes of jogging, brisk walking, cycling, rope skipping, swimming or yoga the bill costs.
3. **Copy** — one tap copies a shareable line: "I jogged 40 min ≈ 349 kcal ≈ 1.5 bowls of rice / 3.2 skewers".
4. Paste the link anywhere — no account, no upload, works offline once loaded.

## How the math works (transparent by design)

```
kcal = MET × 3.5 × weight(kg) ÷ 200 × minutes
```

MET values are commonly-cited figures from the Compendium of Physical Activities (jogging 8.3, brisk walking 4.3, rope skipping 11.8, yoga 2.5 …). Food calories are estimates for typical portions (500 ml full-sugar bubble tea = 500 kcal, one 200 g bowl of rice = 230 kcal, …). The page states plainly that this is a population-average estimate, not clinical advice — and it guards its inputs: weight outside 25–200 kg gets a friendly rejection, zero durations return 0 instead of NaN.

## Technical notes

- Single `index.html`, vanilla HTML/CSS/JS, zero dependencies, zero build, no CDN — works from a double-click on the file.
- All computation is local; nothing ever leaves the browser. Clipboard uses `navigator.clipboard` with an `execCommand` fallback.
- 23 in-page `#selftest` assertions (append `#selftest` to the URL and read the console) cover the formula, reverse math, round-trip consistency, input guards and formatting; a 13-assertion headless-Chromium walkthrough covers default rendering, chip switching, scene chips, steppers, error states and 375 px overflow.
- Works with mouse and touch, responsive from phones to desktop.

## License

MIT — same as the rest of [daily-tools](https://github.com/xiangjianan/daily-tools).
