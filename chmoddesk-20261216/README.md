English | [简体中文](README.zh-CN.md)

# 🔐 CHMODDESK — chmod Permission Grid

**Play it**: <https://xiangjianan.github.io/daily-tools/chmoddesk-20261216/>

One screen that finally makes Unix file permissions click: tap the nine checkboxes (or paste `755`, `rwxr-xr-x`, a full `ls -l` line, even a whole `chmod u+x` command) and the octal ↔ symbolic conversion updates live — with the semantics of *files vs directories* spelled out, special bits demystified, a umask lab, and a diagnosis kit for the four permission errors everyone actually hits.

## The problem

`chmod` is muscle memory for some and folklore for everyone else:

- `755` vs `644` — which digits, which class, which bit?
- Why does a script with `rw-r--r--` refuse to run while a directory with the *same* bits is equally broken in a different way? **`x` means two different things** — "runnable" on files, "enterable" on directories — and most cheat sheets never say so.
- `setuid`/`setgid`/sticky bits and their capital-letter traps (`rwSr-xr-x` = the bit is on but the execute bit is off, so it does nothing).
- Why new files are `666`-based, not `777`-based (the kernel never defaults the execute bit on — that's a security feature, not an accident).
- The support-desk classics: `Permission denied` on `./run.sh`, can't delete a file in a shared dir, can `cd` but not `ls` (or vice versa), group-mate can't write.

## How to use

1. **Paste anything** into the input: octal (`640`), symbolic (`drwxr-x---`), an `ls -l` line (the first column is parsed), or a `chmod` command (`chmod go-w log/` — the before→after change is demoed against the current grid).
2. **Or tap the grid**: rows are owner/group/others, columns are read/write/execute; special-bit chips toggle setuid/setgid/sticky.
3. Read the **big octal + symbolic string**, per-class summary, and live warnings (world-writable, `777`, capital S/T traps).
4. The **file-vs-directory table** re-interprets your current bits in both worlds ("x on a directory is the key to the door; r is the list on the wall").
5. **umask lab**: type a umask (`022`, `077`) and see the resulting defaults for new files and directories, with the `666 & ~umask` math shown.
6. **Diagnosis chips**: pick the error you're staring at and get an ordered checklist (chmod +x → shebang CRLF → noexec mount → sudo variant), one tap copies a permission card for your team chat.

## Technical notes

- Single-file HTML + vanilla JS + CSS. No build, no CDN, no network. Everything is parsed and computed in your browser; nothing is uploaded.
- Hand-written parser: 3–4 digit octal, 9/10-char symbolic strings (with per-position, plain-language error messages pointing at the exact offending character), `ls -l` first columns with file-type letters, and a `chmod` symbolic-mode mini-interpreter (`[ugoa][+-=][rwxXst]`, comma-separated segments, `-R`-style flags tolerated, `X` semantics approximated against the current state).
- Symbolic round-trip handles the lowercase/uppercase special-bit pairs (`s`/`S`, `t`/`T`) as *special bit + execute bit* independently — the classic source of off-by-one permission bugs.
- umask math is exact octal masking: files start from 666, directories from 777.
- 26 in-page `#selftest` assertions (octal/symbolic round-trips, capital-S/T traps, chmod symbol mode, umask values, invalid-input paths) plus a headless-browser E2E pass: paste of all four input formats, grid toggling, warnings, 375px overflow scan, zero console errors.
- Permission semantics follow the GNU coreutils `chmod`/`umask` documentation.

## License

MIT (see repository root).
