English | [简体中文](README.zh-CN.md)

# GITLANE · Turn `git log` into an interactive commit graph

Paste the output of `git log --graph --oneline --decorate --all` and watch it become a colorful, interactive branch graph — instantly, entirely in your browser.

**Play online**: <https://xiangjianan.github.io/daily-tools/gitlane-20261210/>

## The problem

Reading a busy git history as ASCII art in a terminal is painful: `|\`, `|/`, `|/|` spaghetti is hard to follow, branch ownership is invisible, and merge topology lives only in your head. GUI git clients solve it but demand a clone, an install, and they ship your repo metadata around. Sometimes you just have a log snippet — from a teammate, a gist, an AI agent — and want to *see* the shape of it.

## How it works

1. Paste any `git log --graph` output (or plain `git log --oneline`, or the default verbose format) into the textarea — the graph renders as you type, no button needed.
2. Lanes are tracked through `\` (branch spawns), `/` (folds) and `|` (verticals); co-located lanes consolidate at the next commit so merge fan-in/fan-out edges are reconstructed exactly.
3. Click any commit to inspect its hash, refs (`HEAD -> main`, tags, remotes) and real parent commits — parents are recovered by inverting the drawn edges, and verified 14/14 against real `git log --format='%h %p'` output.
4. Merge commits render as diamonds; every lane gets its own color; one click exports the whole graph as an SVG file for docs and PRs.

A "sample data" button loads a realistic 14-commit history with nested merges, hotfixes and decorations so the tool demos itself in one tap.

## What it solves

- **See the topology**: branches, merges and fold points become color-coded lanes you can actually follow.
- **Zero install, zero trust**: paste-and-render in any browser; your repository data never leaves the page — nothing is uploaded, nothing is stored.
- **Shareable output**: export the rendered graph as SVG to drop into READMEs, design docs or code-review threads.

## Technical notes

- Single-page HTML + vanilla JS + CSS (3 files), no build step, no CDN, works offline — just open `index.html`.
- ~400 lines of lane-tracking parser + SVG renderer; edges are cubic béziers, decorations are measured SVG pills.
- Graceful fallbacks: verbose `git log` format renders as a linear chain with `Merge:` parents; garbage input gets a friendly hint; 3000-line input cap keeps rendering snappy.
- Fully responsive: the graph scrolls horizontally on mobile, controls stack vertically, touch works everywhere.

## License

MIT (see repository root).
