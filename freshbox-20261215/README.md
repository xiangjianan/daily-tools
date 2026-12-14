# FRESHBOX — Fridge Expiry Radar

**English** | [简体中文](README.zh-CN.md)

One-liner: jot down what you put in the fridge and see, in one screen, **what to eat first** — every item fades from green to red as its freshness runs out, and the eat-first board re-sorts itself automatically.

## The problem

Leftovers and half packs of meat get pushed to the back of the fridge and come out a week later as science experiments. Existing pantry apps want an account, a cloud sync, and a recipe database just to tell you the milk expires tomorrow.

## How it works

- **Quick add** — type a name, tap a category chip (cooked leftovers 3d, raw meat 2d, seafood 1d, dairy 7d, eggs 21d, leafy greens 3d…) and a conservative fridge-life default fills in. Editable, of course.
- **Expiry radar** — each card's countdown number and freshness bar are colored on a 118°-hue ramp: green when fresh, amber within 1 day, deep red when expired. Cards with the least time left float to the top ("eat-first board").
- **Honest accounting** — tap a card to mark it eaten (yum), tossed (waste counter goes up), or grant one more day. The monthly eaten/tossed tally keeps food waste visible.
- **Copy the list** — one tap builds a numbered eat-first checklist for the family group chat.
- **All local** — state lives in `localStorage` on your device. No login, no backend, no upload, works offline.

## Edge cases handled

Empty input / duplicate names / out-of-range day counts / future purchase dates are rejected with friendly toasts. Invalid calendar dates (e.g. Feb 30) are refused. All date math uses local-time parsing to dodge UTC timezone drift. Expired items never vanish silently — they show "expired N days ago" until you decide.

## Tech notes

Single `index.html`, vanilla HTML/CSS/JS, zero dependencies, zero build. Responsive card grid (mouse + touch). 16 built-in `#selftest` assertions run on load and report pass/fail in the footer.

## License

MIT
