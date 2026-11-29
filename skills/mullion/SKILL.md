---
name: mullion
description: >-
  Build, style, and review dense, industrial ops consoles, B2B dashboards, workflow automation, and enterprise systems using the Mullion design system. Features tactile multi-layer physical elevation, 3D beveled hardware buttons, chiclet keycaps, Frost & Graphite dual themes, high-contrast industrial accents (Lime, Mint, Amber, Periwinkle), 3 signature data visualizations (Halftone, Ridgelines, Skyline), and dense tabular ergonomics. Use when the user requests "Mullion", "Mullion UI", "Mullion design", "ops console", "tactile B2B dashboard", or modern industrial ERP interfaces.
---

# Mullion Design System (`mullion`)

> **Label / Invocation:** Use skill name `mullion` (or `mullion-design`).  
> **Aesthetic Archetype:** Neo-Industrial Operations Console, Tactile Hardware Ergonomics & Mission-Critical B2B.  
> **Reference Origin:** DIXI Agency Mullion Dashboard Kit (`https://www.dixi.agency/kit/preview`).

---

## 1. Initial Response

When this skill is first invoked without a specific question or design task, respond concisely:

> **Mullion Ops Design System activated.** Ready to build, style, or audit high-density ops consoles, workflow automation engines, and tactile enterprise dashboards. Specify a screen (e.g. *Overview*, *Workflow Detail*, *Queued Runs*, *Approvals Stream*, *Integrations Grid*, *Mullion AI*, or *Mobile Dock View*) or a component to start.

---

## 2. Core Philosophy & Architectural Identity

Mullion rejects both flat, low-contrast SaaS templates and generic "AI slop" (gratuitous purple glows, non-functional pulsing dots, and decorative dot pills). Instead, it draws from **precision physical instrumentation, industrial flight control rooms, and tactile mechanical consoles**:

1. **Multi-layer physical elevation**: Stacked structural tiers (`ground` → `stage` → `panel` → `card` → `raised` → `well`) with crisp 1px rim highlights (`inset 0 1px 0 0 rgba(255, 255, 255, 0.18)`).
2. **Tactile hardware affordances**: 
   - Buttons have physical micro-bevels, 3-stop vertical gradients (`top` → `mid` → `bottom`), and dark bottom strike edges.
   - Keycaps (`<kbd>`) look and feel like extruded PBT chiclet keys with raised top lips and drop-edge shadows.
   - Floating dark navigation rails with raised squircle active states and glowing indicator accents.
3. **Tactical mechanical textures**:
   - 135° diagonal micro-hatching (`--m-pattern-hatch`) for queued deficits and pending approval cards.
   - Slotted grip tabs (6-dot drag handles) on approval rows.
   - Recessed telemetry wells with inset shadows for data graphs and code snippets.
4. **Dense tabular numerical discipline**:
   - Every metric, count, duration (`3.2 s`), run ID (`R-8841`), timestamp (`09:40:12`), and status code is locked to strict monospace tabular lining figures (`font-variant-numeric: tabular-nums`).
5. **The Three Signature Graph Architectures**:
   - **Halftone**: 24h stipple dot-matrix density map with solid done dots and queued ghost rings.
   - **Ridgelines**: Stacked Joyplot area curves for multi-pipeline concurrency with hatched queue deficits.
   - **Skyline**: 3D faceted extruded building columns with roof caps and side shadows.

---

## 3. Structural Shell & Spatial Hierarchy

Mullion interfaces scale seamlessly from dense 3-column desktop control rooms to focused mobile touch consoles.

### 3.1 Desktop 3-Tier Console Architecture
```
+--------+------------------+-------------------------------------------------------+
|  RAIL  | FOLDER / SIDEBAR | MAIN STAGE (Content & Inspector)                      |
| (76px) | (240px-260px)    |                                                       |
|        |                  | [Breadcrumb Eyebrow / Title / Action Bar]             |
| [Logo] | [Workspace Pick] | [Tactile Insight / Alert Bar]                         |
|        | [⌘K Quick Search]|                                                       |
| [Work- |                  | +---------------------------------------------------+ |
|  flow] | WORKSPACE        | | Runs Today Hero Stat (340) + Comparison Badge     | |
|        | - Overview       | | [ Halftone | Ridgelines | Skyline Graph ]         | |
| [Queue]| - Workflows (24) | +---------------------------------------------------+ |
|        | - Approvals (3)  |                                                       |
| [Logs] | - Run history    | +-----------------------+ +-------------------------+ |
|        |                  | | Workflows Table (24)  | | Needs You Approvals (3) | |
| [Tune] | LIVE TELEMETRY   | | [Invoice Recon 3.1x]  | | [AR-214 Okta Admin]     | |
| [24H]  | - Running (12)   | | [Last 24 runs ticks]  | | [Approve ↵ | Decline Esc] |
| [User] | - Queued (41)    | +-----------------------+ +-------------------------+ |
+--------+------------------+-------------------------------------------------------+
```

### 3.2 Mobile Ergonomics (Capsule Floating Dock)
On mobile devices (`< 768px`), Mullion shifts navigation into a **floating dark capsule dock** anchored at the bottom of the viewport:
- Container: Floating black/graphite capsule (`border-radius: 999px`, height `56px`, elevation shadow `0 8px 32px rgba(0,0,0,0.4)`).
- Items: 5 core destination icons (`Overview`, `Workflows`, `Approvals`, `History`, `AI`).
- Active Item: A raised squircle button (`44px × 44px`) with an **inset rim highlight**, a **vertical Lime accent pill bar** (`width: 3.5px`), and a **green status dot halo**.

---

## 4. Color System: Dual Generic Themes & 4 Industrial Accents

Mullion supports two high-fidelity themes: **Frost** (tactile light mode, default) and **Graphite** (deep obsidian dark mode).

### 4.1 Theme Token Palette

| Token Variable | Frost (Light) | Graphite (Dark) | Purpose |
| :--- | :--- | :--- | :--- |
| `--m-surface-ground` | `#DADDE1` | `#0E0F11` | Outermost viewport canvas |
| `--m-surface-stage` | `#E3E6E9` | `#141518` | Main application stage |
| `--m-surface-panel` | `#EEF0F2` | `#1A1C1F` | Sidebars and navigation drawers |
| `--m-surface-card` | `#F8F9FA` | `#202226` | Primary content cards |
| `--m-surface-raised`| `#FFFFFF` | `#2C2F34` | Hovered rows, popovers, active tabs |
| `--m-surface-well` | `#DEE1E5` | `#101113` | Recessed graph viewports, code wells |
| `--m-ink` | `#131416` | `#F2F3F5` | Primary high-contrast text |
| `--m-ink-2` | `#4A4F57` | `#B9BEC6` | Secondary labels, descriptions |
| `--m-ink-3` | `#5E646C` | `#8C929A` | Muted metadata, inactive icons |
| `--m-rim-highlight` | `#FFFFFF` | `rgba(255, 255, 255, 0.14)` | Top edge micro-bevel highlight |
| `--m-rim-shade` | `rgba(19, 20, 22, 0.10)` | `rgba(0, 0, 0, 0.45)` | Bottom inset drop shade |
| `--m-border-subtle` | `rgba(19, 20, 22, 0.08)` | `rgba(255, 255, 255, 0.08)` | Outer structural hairline border |

### 4.2 The 4 Signature Industrial Accents

Mullion strictly uses four targeted high-visibility functional accents:

- **Lime (`#D4F54A`)**: The signature electric ops accent. Use for active states, running workflows, primary toggle switches, and primary live signals.
- **Mint (`#9BE8C8`)**: Calibrated green for completed runs, positive health metrics (`Healthy`), and successful ledger syncs.
- **Amber (`#FFC46B`)**: Industrial alert for queued items (`41 queued`), retries, approval requirements, and degraded latencies.
- **Periwinkle (`#B9C6FF`)**: Auxiliary cool accent for folder categories, integrations, and informational tags.
- **Signal Ember (`#E5482A` / `#FF5B3D`)**: High-urgency alert red for failed executions (`Failed today: 2`), error badges, and critical stops.

---

## 5. The Three Signature Graph Architectures

Mullion features three dedicated mathematical visualizations for telemetry and queue monitoring, all sharing a coordinate baseline of `viewBox="0 0 700 340"`.

### 5.1 Chart 1: Halftone Runs Field (`halftone`)
- **Visual Form**: Dot-matrix / stipple density map across 48 time intervals (30-min increments).
- **Semantics**:
  - Solid dots (`mc-f-ink`): Completed runs with diameter scaling by density (`r="1.3"` to `r="4.0"`).
  - Hollow circles (`mc-f-chart-dot-hollow` with `mc-s-ink` stroke): Queued / backlog runs.
  - Hatched deficit block: Filled with `url(#aHatchRdb)` (45° diagonal lines) showing bottleneck periods.
  - Status Callout Tag: Floating pill (`<rect class="mc-f-chart-tag">`) with amber dot and text `09:40 · 3.1× SLOWER`.

### 5.2 Chart 2: Ridgelines Multi-Workflow Density (`ridgelines`)
- **Visual Form**: Stacked Joyplot area curves displaying multiple concurrent pipelines (*Invoice Recon*, *Access Review*, *Vendor Renewals*).
- **Semantics**:
  - Layered SVG `<path>` curves filled with vertical gradient `url(#bFillRlb)` (`--m-chart-ridge-top` to `--m-chart-ridge-bottom`).
  - Divergence Queue Gap: Cross-hatched area filled with `url(#bHatchRlb)` showing the difference between expected and actual throughput.
  - Anomaly markers with halo rings (`class="mc-f-chart-dot-ring"`).

### 5.3 Chart 3: Skyline 3D Extruded Columns (`skyline`)
- **Visual Form**: 3D faceted architectural building blocks representing volume and latency.
- **Semantics**:
  - Each bar has three interconnected polygons:
    1. **Top Roof Cap**: Rhombus polygon (`.mc-f-chart-bar-cap-solid` with top rim highlight stroke).
    2. **Front Face**: Vertical quad with `url(#cFrontRtb)` (`--m-chart-bar-top` to `--m-chart-bar-front`).
    3. **Side Extrusion**: Parallelogram shadow facet with `url(#cSideRtb)` (`--m-chart-bar-side-top` to `--m-chart-bar-side-bottom`).
  - Future / scheduled runs use wireframe dashed outlines (`stroke-dasharray="1.6 1.8"`).

---

## 6. Signature Component Specifications

### 6.1 Beveled Hardware Buttons (`.m-button`)
```css
/* Primary Button (Graphite/Dark tactile) */
.m-button[data-variant="primary"] {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  font-family: var(--m-font-sans);
  font-size: 14px;
  font-weight: 500;
  color: #FFFFFF;
  background: linear-gradient(180deg, #3B3D42 0%, #1A1B1E 50%, #111214 100%);
  border: 1px solid #0E0F10;
  box-shadow: 
    inset 0 1px 0 0 rgba(255, 255, 255, 0.18),
    inset 0 -1px 0 0 rgba(0, 0, 0, 0.4),
    0 4px 8px -2px rgba(0, 0, 0, 0.35);
  cursor: pointer;
  transition: transform 80ms ease;
}
.m-button[data-variant="primary"]:active { transform: translateY(1px); }

/* Secondary Button (Frost/Light tactile) */
.m-button[data-variant="secondary"] {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  font-family: var(--m-font-sans);
  font-size: 14px;
  font-weight: 500;
  color: var(--m-ink);
  background: linear-gradient(180deg, #FFFFFF 0%, #F3F4F6 100%);
  border: 1px solid rgba(19, 20, 22, 0.10);
  box-shadow: inset 0 1px 0 0 #FFFFFF, 0 2px 4px -1px rgba(19, 20, 22, 0.08);
}
```

### 6.2 Tactile Approval Card (`.m-approval-card`)
Mechanical card featuring 135° diagonal texture, drag grip handle, ID badge, and split decision buttons with keyboard shortcut badges.
```html
<div class="m-approval-card">
  <div class="m-approval-card__grip" aria-label="Drag to reorder">
    <svg width="12" height="18" viewBox="0 0 12 18"><circle cx="3" cy="3" r="1.5"/><circle cx="9" cy="3" r="1.5"/><circle cx="3" cy="9" r="1.5"/><circle cx="9" cy="9" r="1.5"/><circle cx="3" cy="15" r="1.5"/><circle cx="9" cy="15" r="1.5"/></svg>
  </div>
  <div class="m-approval-card__content">
    <div class="m-approval-card__meta">
      <span class="m-id-tag">AR-214</span>
      <span class="m-approval-card__age">12m</span>
    </div>
    <div class="m-approval-card__title">Okta admin for Leo Park</div>
    <div class="m-approval-card__sub">Access review · asked by Tomás Rivera</div>
    <div class="m-approval-card__actions">
      <button class="m-button" data-variant="primary" data-size="s">Approve <kbd class="m-kbd">↵</kbd></button>
      <button class="m-button" data-variant="secondary" data-size="s">Decline <kbd class="m-kbd">Esc</kbd></button>
    </div>
  </div>
</div>
```

### 6.3 Run Bars Sparkline (`.m-run-bars`)
A horizontal series of 24 tick bars displaying recent execution statuses:
- Completed: Solid filled dark bar (`width: 3px`, `height: 16px`, `background: var(--m-ink)`).
- Failed: Signal Ember bar (`background: var(--m-signal-ember)`).
- Queued / Scheduled: Translucent or dashed outline bar.

### 6.4 Animated Icon Enhancements (`animated-icons`)
To elevate static Mullion interfaces into responsive, tactile instruments, wire up the companion **`animated-icons`** skill:
- **Rail Squircles (`.m-rail-item`):** Use `<Home01Icon trigger="hover">` or `<Loading01Icon trigger="loop">` to animate navigation affordances on hover and focus.
- **Approval Actions (`.m-approval-card__actions`):** Primary `Approve ↵` uses `<CheckIcon trigger="click">` with SVG path drawing; `Decline Esc` uses `<Cancel01Icon trigger="click">`.
- **Workflow Step Status (`.m-step`):** Active running steps display rotating sync gears; failing steps display subtle 12° wobble alert triangles.
- See [`skills/animated-icons/references/ui-integration.md`](../animated-icons/references/ui-integration.md) for full cross-stack Next.js, React, and Plain HTML/CSS recipes.

---

## 7. Anti-Patterns & Strict "Zero-Slop" Rules

When applying the `mullion` skill, avoid these common generic AI design blunders:

- ❌ **No generic purple/indigo AI glow blobs**: Do not add blurred radial background gradients.
- ❌ **No repetitive pulsing green status dots**: Status is communicated via calibrated chips (`.m-status-chip`) or clean solid indicators.
- ❌ **No simulated macOS window dots (red/yellow/green)**: Mullion is industrial enterprise software, not an OS simulator.
- ❌ **No proportional numbers in data tables**: Never omit `tabular-nums` on durations, counts, or currency.
- ❌ **No flat border-only buttons**: Primary buttons must carry the signature 3D gradient stops and physical beveled strike shadow.
- ❌ **No low-contrast washed out text**: Always use high-contrast `--m-ink` (`#131416` in Frost, `#F2F3F5` in Graphite).

---

## 8. Verification Checklist

Before considering a Mullion screen complete:
1. [ ] **3-Tier Shell**: Rail (76px) + Folder Sidebar (240px) + Stage verified.
2. [ ] **Dual-Theme Fidelity**: Both `[data-theme="frost"]` and `[data-theme="graphite"]` render with proper contrast and rim highlights.
3. [ ] **3 Graph Architectures**: Halftone, Ridgelines, or Skyline implemented with valid SVG defs.
4. [ ] **Accents**: Only Lime (`#D4F54A`), Mint (`#9BE8C8`), Amber (`#FFC46B`), or Periwinkle (`#B9C6FF`) used for active states.
5. [ ] **Tactility**: Buttons and `<kbd>` elements have physical micro-bevels and inset rim lighting.
6. [ ] **Data Ergonomics**: Monospace font with `tabular-nums` on all metrics and execution times.
