# Mullion Motion & Animation System

The Mullion design system uses a high-performance **Web Animations API (WAAPI)** engine rather than bulky third-party libraries. It provides tactile physical entrances, staggered dot-matrix pops, continuous glowing telemetry loops, and smooth easing for numeric counters.

---

## 1. Core Principles

- **Composite-Only Properties**: All motion operates strictly on `transform`, `opacity`, `clipPath`, and `filter`. No reflow-triggering `height`/`width` animations during transitions.
- **Interruptible & Cancellable**: Animations return handles with a `.stop()` method to cleanly cancel in-flight animations.
- **Hardware-Accelerated SVGs**: SVG elements use `transformBox: "fill-box"` with specific `transformOrigin` anchors (`bottom` for Skyline bars, `top` for vertical dividers, `center` for Halftone dots).
- **Reduced Motion Respect**: Automatically bypassed when `prefers-reduced-motion: reduce` is active.

---

## 2. Animation Keyframes & Constants (`K`)

### Master Easing
```js
const EASE = "cubic-bezier(.2, .8, .2, 1)";
```

### Motion Types

| Identifier | Type | Parameters | Applied Elements | Description |
| :--- | :--- | :--- | :--- | :--- |
| **`rise`** | Entrance | `d: 1000ms`, `blur: 8px` | Cards, overview sections | Translates up by `22px`, scales from `0.985`, unblurs from `8px`. |
| **`slide`** | Entrance | `d: 650ms` | Sidebar items, rail items | Slides in from `translateX(-12px)`. |
| **`pop`** | Pop-in | `d: 560ms`, `e: cubic-bezier(.3, 1.5, .5, 1)` | Telemetry badges, callout tags | Elastic bounce scaling from `0.6` to `1.0`. |
| **`dot`** | Stipple Pop | `d: 520ms`, `e: cubic-bezier(.3, 1.6, .5, 1)` | Halftone run dots | Staggered scale pop from `0` to `1` anchored at `center`. |
| **`grow`** | Extrusion | `d: 1000ms`, `e: cubic-bezier(.2, .9, .25, 1.06)` | Skyline 3D columns | Vertical column extrusion from bottom (`scaleY(0)` to `scaleY(1)`). |
| **`drawv`** | Line Draw | `d: 800ms`, `origin: top` | Current time line (`NOW 11:02`) | Vertical stroke drop from top to bottom. |
| **`fade`** | Fade-in | `d: 700ms` | Scheduled ghost rings, grid lines | Smooth opacity transition `0 → 1`. |

---

## 3. Continuous Telemetry Loops (`LOOP`)

| Identifier | Type | Duration | Easing | Description |
| :--- | :--- | :--- | :--- | :--- |
| **`breathe`** | Pulse | `2200ms` | `ease-in-out` | Active indicator halo scales smoothly `1.0 → 1.35 → 1.0`. |
| **`glow`** | Luminescence | `2200ms` | `ease-in-out` | Electric Lime/Amber status indicator opacity cycles `0.35 ↔ 0.85`. |
| **`sheen`** | Strike Sweep | `5000ms` | `ease-in-out` | Micro reflective highlight wipes across the card face. |

---

## 4. Numeric Counter Animation (`data-count`)

Used for display metrics (e.g., `Runs today: 340`). Uses a quartic ease-out curve (`1 - (1 - p)^4`) over `1500ms`:

```js
function animateCounter(el, to, delay = 550, duration = 1500) {
  const start = performance.now() + delay;
  function step(ts) {
    const p = Math.min(1, Math.max(0, (ts - start) / duration));
    const easeOutQuart = 1 - Math.pow(1 - p, 4);
    el.textContent = String(Math.round(easeOutQuart * to));
    if (ts < start + duration) requestAnimationFrame(step);
  }
  el.textContent = "0";
  requestAnimationFrame(step);
}
```

---

## 5. JavaScript Control API (`window.Mullion`)

The Mullion runtime exposes unified lifecycle controls:

```js
// Replay all entrance, counter, and chart animations
window.Mullion.replay();

// Switch active chart with choreographed transition ('halftone' | 'ridgelines' | 'skyline')
window.Mullion.chart('skyline');

// Stop / Cancel all active animations
document.querySelectorAll("*").forEach(el => {
  if (typeof el.getAnimations === "function") {
    el.getAnimations().forEach(a => a.cancel());
  }
});
```
