# Beta Dashboard — MobiSoins Admin Redesign

High-fidelity, interactive prototype of the redesigned MobiSoins admin dashboard. It is the
design source of truth for the production app (Next.js + Tailwind + shadcn).

This prototype is **self-contained** — React, Tailwind, Babel, and Mapbox GL are loaded from
CDNs, so there are **no npm dependencies to install**. The `.jsx` files are transpiled in the
browser by Babel, which means the app must be served over HTTP (opening via `file://` will not
work because the browser blocks fetching the local scripts).

## Run locally

From the project root, start any static HTTP server, e.g.:

```bash
npx serve .
```

Then open the redesign prototype in your browser:

- **Redesign prototype (interactive):** `MobiSoins Admin Redesign.html`
- **Standalone single-file build:** `MobiSoins Admin Dashboard - Standalone.html`

All data is mock. FR is the source language; EN mirrors it.

## Layout

| Path | Contents |
|---|---|
| `MobiSoins Admin Redesign.html` | Entry point — loads the `redesign/*.jsx` modules |
| `redesign/` | Prototype source: screens, components, sidebar, topbar, data |
| `design/theme.css` | Design tokens (Tailwind `@theme` block) |
| `src/` | Reference TSX components/routes mapped to the production repo |
| `assets/` | Inlined SVG avatars, logo, map tile |
| `HANDOFF.md` | Full design handoff notes and prototype → repo file map |

See [HANDOFF.md](HANDOFF.md) for the complete redesign rationale and porting guide.
