# NOISESTILL · White-Noise Distillery

English | [简体中文](README.zh-CN.md)

One-line pitch: **five soundscape layers — rain, waves, wind, campfire, crickets — synthesized live in your browser with the Web Audio API. No audio files, no seams, no uploads.**

## The problem

Every white-noise app on the market ships pre-recorded loops (they click when they loop), wants an install or a subscription, and asks for your ear. If you just want rain on the window while you fall asleep, you shouldn't need an account — or a 200 MB sample pack.

## What it does

- **Five synthesizer layers**, each with a fader: 🌧️ rain (pink noise → lowpass whose cutoff the fader drives, plus random 2–5 kHz droplet transients), 🌊 waves (brown noise amplitude-modulated by two detuned 0.1 Hz LFOs), 🍃 wind (bandpass noise whose center frequency random-walks), 🔥 campfire (brown-noise bed + 3–8 ms random crackle impulses), 🦗 crickets (4–5 kHz triple-chirp groups).
- **⛈️ Thunder events**: a switch; when on, a filtered brown-noise roll rolls through every 20–90 s — but only if rain ≥ 55, so turning rain down silences the thunder honestly.
- **Scenes**: six one-tap presets (Rainy Study, Seaside Dusk, Mountain Campfire, Thunderstorm Night, Summer Night, Deep Focus).
- **Sleep timer**: 15/30/60 min, then a 20 s linear fade before silence — never a hard cut that wakes you.
- **Shareable mixes**: every fader position is encoded in the URL hash; copy the link and anyone opens your exact mix.
- **#selftest**: 15 in-page assertions on the pure math (fader→Hz mapping, event-gap clamps, thunder-delay bounds, hash round-trip, garbage-input fallback), plus an 11-assertion Node harness over the same core.

## How to use

Open `index.html` in any modern browser (double-click works — no server, no build). Drag a fader or tap a scene, press ▶. On phones the sliders are native touch controls.

## Technical notes

- Single HTML file, zero dependencies, zero CDN, works fully offline.
- All noise buffers are generated at runtime (Paul Kellet pink-noise filter, leaky-integrator brown noise) with 50 ms cross-faded loop points, so looping is seamless by construction.
- All scheduling (droplets, crackle, chirps, thunder) uses randomized `setTimeout` chains gated on the current fader level — silence a layer and its event chain stops immediately.
- Master bus: gain → DynamicsCompressor, so stacked layers don't clip.
- Nothing ever leaves the device; there is no network request at all.

## License

MIT
