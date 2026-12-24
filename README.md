<p align="center" data-brand-icon><picture><source media="(prefers-color-scheme: dark)" srcset="brand-kit/vector/icons/tile-dark.svg"><img src="brand-kit/vector/icons/tile-light.svg" alt="VECTOR" width="128" height="128"></picture></p>

# VECTOR

Brand: [brand-kit/](brand-kit/README.md) (SHKLR brand kit, rev 4, 22 Nov 2026).

VECTOR (formerly Gdrew) is a local-first vector drawing tool: pen paths, node editing, booleans, and type on a path.

**Live:** https://sergioshklr.github.io/vector/

**v1.22** (9 Dec 2026): multi-SVG import — File > Import SVGs appends multiple SVGs side-by-side to the current canvas.

Recovered from `gdrew.grok.me` (v1.15) on Nov 17, 2026, after the grok.me dashboard that owned the app disappeared.

## What's in here

- `vector/vector.js`, `vector/geom.js`: the original Gdrew v1.15 engine, copied verbatim from the live app.
- `vector/vector.css`: the app stylesheet, taken from a saved copy of the live page. One rule (`.shortcut-keys kbd`) had a broken border shorthand from the save and was rewritten as `border: 1px solid var(--line); border-bottom-width: 2px`.
- `assets/styles.css`: the base stylesheet (reset plus `.vector-mount` sizing), taken from the same saved page.
- `index.html`: a plain page that loads the CSS and both scripts and calls `Vector.mount()`. It replaces the React/Vite shell, which only did that.
- `favicon.svg`: rebuilt from the Gdrew brand glyph.

Removed: the grok.me manifest and icons (`/__grok/...`), the grok.com app-builder extensions script, and the grok project metadata.

## Drafts

Drafts autosave to `localStorage` under `vector.v1` (plus `gdrew.prefs`, `gdrew.unit`, `gdrew.theme`). Browser storage is tied to each site's address, though, so drafts saved on gdrew.grok.me don't show up here on their own. Drafts saved by older builds of this app under the legacy `folio.v1` key are migrated to `vector.v1` automatically on load. To move one over, use **File > Download as JSON** on the old site, then **File > Open** here.

No build step, no dependencies. To run it locally, serve the folder with any static server, for example `python3 -m http.server`.
