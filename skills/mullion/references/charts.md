# Mullion Data Visualizations Guide: Halftone, Ridgelines & Skyline

The Mullion design system features three signature mathematical data visualizations specifically engineered for operational telemetry, queue monitoring, and multi-tenant pipeline orchestration:

1. **Halftone Runs Field (`halftone`)** — Stipple dot-matrix density chart.
2. **Ridgelines Density Waves (`ridgelines`)** — Stacked Joyplot area curves displaying multi-pipeline volume.
3. **Skyline 3D Extrusions (`skyline`)** — Frosted 3D isometric building columns showing volumetric latency.

All three charts share an SVG coordinate baseline of `viewBox="0 0 700 340"` and adapt dynamically to both **Frost (Light)** and **Graphite (Dark)** themes using Mullion's `mc-*` semantic token classes.

---

## 1. Chart 1: The Halftone Runs Field (`halftone`)

### Semantics & Purpose
Represents throughput and backlog across 48 time intervals (e.g. 30-minute intervals over 24 hours). Instead of standard bar charts, run volume is rendered as a halftone stipple matrix. 

### Visual Mechanics
- **Completed Runs:** Rendered as filled circles (`<circle>`) where diameter scales with run density:
  - Quiet / Baseline: `r="1.3"` to `r="2.5"`
  - Moderate Batch: `r="3.8"`
  - Peak / Heavy Load: `r="4.0"`
- **Queued / Backlog Runs:** Rendered as hollow ring circles (`class="mc-f-chart-dot-hollow mc-s-ink"` with `stroke-opacity="0.45"` and `stroke-width="1"`).
- **Hatch Deficit Texture:** Defined via `<pattern id="aHatchRdb" width="6" height="6" patternTransform="rotate(45)">` with `<line class="mc-s-ink" x1="0" y1="0" x2="0" y2="6" stroke-opacity="0.08" />`.
- **Status Tag Callout:** Floating pill label (`<rect class="mc-f-chart-tag mc-s-ink" rx="11">`) pointing to pipeline anomalies.

### SVG Pattern Template
```xml
<svg viewBox="0 0 700 340" width="100%" class="m-runs-chart" role="img" aria-label="Halftone run field">
  <defs>
    <pattern id="aHatchRdb" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line class="mc-s-ink" x1="0" y1="0" x2="0" y2="6" stroke-opacity="0.12" stroke-width="1.2" />
    </pattern>
  </defs>

  <!-- Horizontal Axis Lines -->
  <line class="mc-s-ink" x1="40" y1="292" x2="680" y2="292" stroke-opacity="0.15" stroke-width="1" />
  
  <!-- Active / Completed Dots (Halftone Column) -->
  <circle class="mc-f-ink" cx="120" cy="292" r="2.5" fill-opacity="0.6" />
  <circle class="mc-f-ink" cx="120" cy="276" r="3.8" fill-opacity="0.8" />
  <circle class="mc-f-ink" cx="120" cy="260" r="4.0" fill-opacity="1.0" />

  <!-- Queued / Ghost Dots (Delayed or Retrying Runs) -->
  <circle class="mc-f-chart-dot-hollow mc-s-ink" cx="120" cy="244" r="3.9" stroke-opacity="0.45" stroke-width="1" />
  <circle class="mc-f-chart-dot-hollow mc-s-ink" cx="120" cy="228" r="2.6" stroke-opacity="0.45" stroke-width="1" />
</svg>
```

---

## 2. Chart 2: Ridgelines Multi-Workflow Density (`ridgelines`)

### Semantics & Purpose
A stacked Joyplot displaying overlapping density waves for concurrent workflows (e.g. *Invoice Recon*, *Access Review*, *Vendor Renewals*). 

### Visual Mechanics
- **Continuous Bezier Waveforms:** Rendered as smooth SVG paths (`<path d="M... C... Z">`).
- **Ridge Gradients:** Filled with top-to-bottom gradients that create optical depth:
  - Top stop: `mc-stop-chart-ridge-top` (`#FFFFFF` in Frost, `#34373C` in Graphite) with `stop-opacity="0.98"`.
  - Bottom stop: `mc-stop-chart-ridge-bottom` (`#E7EAED` in Frost, `#1B1D21` in Graphite) with `stop-opacity="0.96"`.
- **Queue Gap Hatching:** When actual processing lags behind expected volume, the divergence region is filled with `fill="url(#aHatchRdb)"` (45° diagonal lines).
- **Incident Markers:** Circles with solid halo rings (`class="mc-f-chart-dot-ring mc-s-chart-dot-ring"`) highlighting failures or bottlenecks.

### SVG Pattern Template
```xml
<svg viewBox="0 0 700 340" width="100%" class="m-runs-chart" role="img" aria-label="Ridgelines density chart">
  <defs>
    <linearGradient id="bFillRlb" x1="0" y1="0" x2="0" y2="1">
      <stop class="mc-stop-chart-ridge-top" offset="0" stop-opacity="0.98" />
      <stop class="mc-stop-chart-ridge-bottom" offset="1" stop-opacity="0.96" />
    </linearGradient>
  </defs>

  <!-- Ridge 3: Vendor Renewals (Background) -->
  <path fill="url(#bFillRlb)" stroke="var(--m-ink)" stroke-opacity="0.18" stroke-width="1"
        d="M 50 280 C 120 280, 160 210, 220 210 C 280 210, 320 280, 680 280 L 680 310 L 50 310 Z" />

  <!-- Ridge 2: Access Review (Midground) -->
  <path fill="url(#bFillRlb)" stroke="var(--m-ink)" stroke-opacity="0.22" stroke-width="1"
        d="M 50 250 C 180 250, 240 170, 310 170 C 380 170, 440 250, 680 250 L 680 310 L 50 310 Z" />

  <!-- Divergence Queue Gap (Cross-hatched) -->
  <path fill="url(#aHatchRdb)" stroke="var(--m-accent-amber)" stroke-width="1" stroke-dasharray="2 2"
        d="M 310 170 C 350 170, 380 195, 410 200 L 410 230 C 370 220, 340 190, 310 170 Z" />

  <!-- Ridge 1: Invoice Reconciliation (Foreground) -->
  <path fill="url(#bFillRlb)" stroke="var(--m-ink)" stroke-opacity="0.30" stroke-width="1.2"
        d="M 50 210 C 150 210, 210 120, 300 120 C 370 120, 420 210, 680 210 L 680 310 L 50 310 Z" />
</svg>
```

---

## 3. Chart 3: Skyline 3D Extruded Columns (`skyline`)

### Semantics & Purpose
Transforms standard 2D bar metrics into 3D isometric architectural columns. The height reflects volume or latency, while the faceted shading communicates physical structure and tactile presence.

### Visual Mechanics
Each column is composed of three interconnected SVG polygons:
1. **Top Roof Cap:** 
   - Rhombus/diamond polygon representing the top surface.
   - Class: `.mc-f-chart-bar-cap-solid` (`fill: var(--m-chart-bar-cap-solid)`).
   - Inset highlight stroke: `stroke: var(--m-rim-highlight)`.
2. **Front Face:** 
   - Vertical rectangular quad showing the primary face.
   - Gradient fill: `linearGradient #cFrontRtb` (`--m-chart-bar-top` to `--m-chart-bar-front`).
3. **Right Isometric Extrusion (Shadow Side):** 
   - Parallelogram quad connecting top and front to the base.
   - Gradient fill: `linearGradient #cSideRtb` (`--m-chart-bar-side-top` to `--m-chart-bar-side-bottom`).
4. **Ghost / Scheduled Columns:** 
   - Future scheduled runs use dashed wireframe strokes (`stroke-dasharray="1.6 1.8"`) and translucent fills.

### Column Geometry Matrix
For a column of width $W$, isometric projection offset $(\Delta X = 14, \Delta Y = -9)$, base point $(X, Y)$, and height $H$:
- **Front Face:** Points `(X, Y) → (X+W, Y) → (X+W, Y-H) → (X, Y-H)`
- **Top Cap:** Points `(X, Y-H) → (X+W, Y-H) → (X+W+\Delta X, Y-H+\Delta Y) → (X+\Delta X, Y-H+\Delta Y)`
- **Side Extrusion:** Points `(X+W, Y) → (X+W+\Delta X, Y+\Delta Y) → (X+W+\Delta X, Y-H+\Delta Y) → (X+W, Y-H)`

### SVG Pattern Template
```xml
<svg viewBox="0 0 700 340" width="100%" class="m-runs-chart" role="img" aria-label="Skyline 3D chart">
  <defs>
    <!-- Front Face Gradient -->
    <linearGradient id="cFrontRtb" x1="0" y1="0" x2="0" y2="1">
      <stop class="mc-stop-chart-bar-top" offset="0" />
      <stop class="mc-stop-chart-bar-front" offset="1" />
    </linearGradient>

    <!-- Side Extrusion Facet Gradient -->
    <linearGradient id="cSideRtb" x1="0" y1="0" x2="0" y2="1">
      <stop class="mc-stop-chart-bar-side-top" offset="0" />
      <stop class="mc-stop-chart-bar-side-bottom" offset="1" />
    </linearGradient>
  </defs>

  <!-- Ground Grid -->
  <line class="mc-s-ink" x1="40" y1="286" x2="680" y2="286" stroke-opacity="0.15" />

  <!-- Single 3D Column (e.g. X=366.6, Width=14, Height=40) -->
  <g class="m-skyline-col">
    <!-- Front Face -->
    <polygon fill="url(#cFrontRtb)" stroke="var(--m-ink)" stroke-opacity="0.12"
             points="366.6,286 380.6,286 380.6,246 366.6,246" />

    <!-- Side Extrusion Face -->
    <polygon fill="url(#cSideRtb)" stroke="var(--m-ink)" stroke-opacity="0.18"
             points="380.6,286 394.6,277 394.6,237 380.6,246" />

    <!-- Top Roof Cap -->
    <polygon class="mc-f-chart-bar-cap-solid" stroke="var(--m-rim-highlight)" stroke-width="0.8"
             points="366.6,246 380.6,246 394.6,237 380.6,237" />
  </g>
</svg>
```

---

## 4. Theme Token Reference for Charts

| Token | Frost (Light) | Graphite (Dark) | Applied Element |
| :--- | :--- | :--- | :--- |
| `--m-chart-bar-top` | `#FFFFFF` | `#3D4046` | Skyline front face gradient start |
| `--m-chart-bar-front` | `#DEE2E6` | `#2A2D32` | Skyline front face gradient end |
| `--m-chart-bar-side-top` | `#D2D6DB` | `#24272B` | Skyline side shadow facet start |
| `--m-chart-bar-side-bottom`| `#B9BEC5` | `#17191C` | Skyline side shadow facet end |
| `--m-chart-bar-cap-solid` | `#E6E9EC` | `#22252A` | Skyline column top cap fill |
| `--m-chart-ridge-top` | `#FFFFFF` | `#34373C` | Ridgeline wave gradient start |
| `--m-chart-ridge-bottom` | `#E7EAED` | `#1B1D21` | Ridgeline wave gradient end |
| `--m-chart-tag` | `#F4F5F6` | `#2C2F34` | Telemetry annotation pill fill |
| `--m-chart-axis` | `#C9CDD2` | `#3A3D43` | Axis baseline rule |
| `--m-chart-muted` | `#5E646C` | `#8C929A` | Secondary chart labels |
| `--m-chart-dot-hollow` | `transparent` | `transparent` | Halftone queued dot ring fill |
