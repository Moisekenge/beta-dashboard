# MobiSoins Admin Dashboard v2 — Redesign Handoff

This package is the **high-fidelity, interactive prototype** of the redesigned admin dashboard
(`MobiSoins Admin Redesign.html` + `redesign/*.jsx`). It is the design source of truth to
implement into the production app `MOBISOINS-INC/mobisoins-admin-dashboard` (Next.js 16 + Tailwind 4 + shadcn).

> ⚠️ I don't have write access to push to the GitHub repo directly. Drop these files into a
> branch (e.g. `redesign/v2`) for reference, or open a PR using the mapping below.

## How to run the prototype
Open `MobiSoins Admin Redesign.html` in a browser. It is self-contained (React + Babel + Tailwind via CDN,
Mapbox GL for maps). All data is mock. FR is the source language; EN mirrors it.

---

## What changed (vs. the current build)

### 1. Information architecture — 36 items → 5 sections
- Sidebar regrouped into **Overview · People · Operations · Finance · Governance**, collapsible.
- **Verification queue** and **Live map** promoted to first-class items (highest-frequency tasks).
- A unified **"A traiter" / Action needed** worklist pinned at the very top.
- Implement in: `src/components/layout/Sidebar.tsx` (replace `useNavItems()` tree).
- Full tree + future-feature placements live in the in-app **Spec** tab and `design/theme.css`.

### 2. Visual system
- Tokens: `design/theme.css` — Tailwind 4 `@theme` block. Paste into `src/app/globals.css`.
- Cards: `rounded-xl`, border `#DCE1E9`, soft shadow, hover lift. → `src/components/ui/card.tsx`.
- Buttons: mint primary / navy secondary with inner-highlight + press. → `src/components/ui/button.tsx`.
- KPI cards: big number, delta pill, full-bleed bottom sparkline. → `src/components/common/KpiCard.tsx`.
- PageHeader: home-icon breadcrumb + hairline divider. → `src/components/common/PageHeader.tsx`.
- Canvas: faint dot-grid + sky wash behind white cards.
- Status badges unified (rounded-full 11px, brand-mapped). → `BookingStatusBadge.tsx`.

### 3. Screens designed fresh
- **Verification queue** — split list + document viewer + checklist, fully keyboard-driven (J/K/A/R, 1–4).
- **Live map (Cartes hub)** — Mapbox; 3-button toggle: Carte en direct / Carte de demande / Zones de couverture.
- **Nurse detail** — stat row + tabs (Documents / Bookings / Ratings; CE credits stub).
- **Action needed worklist** — unified, priority-sorted, with **live SLA countdown timers**.

### 4. New interactivity (this round)
- **Toasts** — confirmation feedback on approve/reject, incident assign, payout run, refund. (`redesign/toasts.jsx`)
- **Notifications center** — top-bar bell dropdown, deep-links into screens. (`redesign/topbar.jsx`)
- **On-call / shift indicator** in the top bar.
- **Command palette actions** — toggle FR/EN, run payouts, mark alerts read (⌘K).
- **Navigation transitions** — top progress bar + content fade; respects `prefers-reduced-motion`.
- **Incident report** — funnel + count-up stats + response-time metrics (`redesign/screen_incident_report.jsx`).
- **Interactive donut** (click-to-isolate) + **gradient area charts** replacing the heatmap/bar charts.

### 5. Charts (recharts in prod)
The prototype hand-rolls SVG charts to avoid extra deps. In the repo, implement with the existing
**recharts** dependency: area charts = `<AreaChart>` with gradient `<defs>`, donut = `<PieChart><Pie>`,
funnel = stacked bars or `recharts` shape. Colors come from `design/theme.css`.

---

## File map (prototype → repo)
| Prototype file | Implement into |
|---|---|
| `design/theme.css` | `src/app/globals.css` (@theme tokens) |
| `redesign/sidebar.jsx` (NAV tree) | `src/components/layout/Sidebar.tsx` |
| `redesign/topbar.jsx` | `src/components/layout/TopBar.tsx`, `NotificationsMenu.tsx`, `CommandPalette.tsx` |
| `redesign/components.jsx` | `src/components/ui/*` + `src/components/common/*` |
| `redesign/screen_verification.jsx` | `src/app/(dashboard)/nurses/verify/page.tsx` (new) |
| `redesign/screen_bookings_map.jsx` + `screen_maps.jsx` | `src/app/(dashboard)/map/page.tsx` (new hub) |
| `redesign/screen_worklist.jsx` | `src/app/(dashboard)/worklist/page.tsx` (new) |
| `redesign/screens_*.jsx` | corresponding `src/app/(dashboard)/*` routes |
| `redesign/toasts.jsx` | a Toaster provider (e.g. `sonner` or shadcn toast) |

## Constraints respected
Bilingual (no hardcoded strings in prod — move to `src/i18n/messages/{fr,en}.ts`), no new chart/icon
libraries (reuse recharts + lucide-react), navy sidebar kept, sidebar layout kept, 768px usable, Law 25 notes preserved.

## Known item
Patient-detail screen (health timeline + wound-photo Law-25 consent gate) is built in
`redesign/screen_patient_detail.jsx` but its in-prototype route binding hit a quirk and is currently
disabled (clicking a Patients row is a no-op). The component itself is complete and ready to port;
re-enable by wiring the `patientdetail` route in `redesign/app.jsx`.
