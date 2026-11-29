---
name: animated-icons
description: >-
  Add interactive animated micro-icons to enterprise interfaces across React, Next.js, and Plain HTML/CSS. Features AnimateIcons as primary (1,500+ Lucide & HugeIcons) and lucide-animated as secondary (Framer Motion). Covers hover, click, loop, and controlled state triggers for navigation rails, approval actions, workflow steps, telemetry gauges, and status badges.
---

# Animated Icons Skill (`animated-icons`)

> **Label / Invocation:** Use skill name `animated-icons` (or `animate-icons`).  
> **Primary Package:** **AnimateIcons** (`https://animateicons.in` — `@animateicons/react` or Plain SVG/CSS).  
> **Secondary Package:** **lucide-animated** (`https://lucide-animated.com` — `@lucide-animated/*` via Shadcn & Motion).  
> **Cross-Stack Compatibility:** Next.js (App Router), React (Vite/CRA), Vue, Angular, and Plain HTML/CSS/SVG.

---

## 1. Initial Response

When this skill is first invoked without a specific request, respond concisely:

> **Animated Icons Skill activated.** Ready to implement interactive micro-animated icons across Next.js, React, or plain HTML/CSS. Specify your target framework and icon intent (e.g. *Navigation Rail*, *Approval Check/Cross*, *Step Status Spinner*, *Alert Bell*, or *Metric Refresh*) to start.

---

## 2. Framework & Library Selection Strategy

| Target Stack | Primary Tool | Secondary Tool | Fallback / Zero-Dependency |
| :--- | :--- | :--- | :--- |
| **Next.js (App Router)** | `@animateicons/react` or Shadcn registry | `@lucide-animated/*` (Motion) | Inline animated SVG + CSS / WAAPI |
| **React (Vite / CRA)** | `@animateicons/react` | `@lucide-animated/*` | Inline animated SVG + CSS / WAAPI |
| **Vue / Angular** | AnimateIcons web component / SVG | N/A | Inline animated SVG + CSS |
| **Plain HTML / CSS / JS** | Raw SVG path keyframes (AnimateIcons engine) | Web Animations API (WAAPI) | CSS `:hover` / `:active` transitions |

---

## 3. The 4 Interactive Trigger Archetypes

Animated icons must serve clear functional feedback. Never use non-stop random animation. Use the four standard trigger models:

1. **`hover`**: Micro-motion on cursor enter (e.g., arrow nudges forward, gear rotates 90°, folder tab opens).
2. **`click`**: Tangible interaction feedback on press (e.g., checkmark draws, trash lid pops and closes, heart scales and bounces).
3. **`loop`**: Continuous subtle telemetry indicator (e.g., live radar sweep, pulse wave, spinning sync).
4. **`state` / `controlled`**: Driven by component state (e.g., `isOpen`, `isLoading`, `isCompleted`, `isFailed`).

---

## 4. Implementation Recipes by Stack

### 4.1 React & Next.js (Primary: AnimateIcons)

#### Installation
```bash
# Via NPM
npm install @animateicons/react

# Or via Shadcn CLI directly from AnimateIcons
pnpm dlx shadcn add https://animateicons.in/r/home-01.json
pnpm dlx shadcn add https://animateicons.in/r/check.json
pnpm dlx shadcn add https://animateicons.in/r/refresh.json
```

#### Usage in Next.js / React
```tsx
'use client';

import React, { useState } from 'react';
import { Home01Icon, CheckIcon, RefreshIcon, NotificationIcon } from '@animateicons/react';

export function OpsToolbar() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [approved, setApproved] = useState(false);

  return (
    <div className="flex items-center gap-3 p-2 bg-surface-card rounded-full border">
      {/* 1. Hover Trigger */}
      <button className="p-2 hover:bg-surface-well rounded-full" title="Overview">
        <Home01Icon size={20} trigger="hover" duration={0.6} />
      </button>

      {/* 2. Controlled Loop on Action */}
      <button 
        onClick={() => {
          setIsRefreshing(true);
          setTimeout(() => setIsRefreshing(false), 1500);
        }}
        className="p-2 hover:bg-surface-well rounded-full"
        title="Refresh Telemetry"
      >
        <RefreshIcon size={20} trigger={isRefreshing ? "loop" : "hover"} duration={1.0} />
      </button>

      {/* 3. Click / State Feedback */}
      <button 
        onClick={() => setApproved(!approved)}
        className={`px-4 py-2 rounded-full font-medium flex items-center gap-2 ${
          approved ? 'bg-accent text-on-accent' : 'bg-surface-raised border'
        }`}
      >
        <CheckIcon size={18} trigger={approved ? "click" : "hover"} />
        <span>{approved ? 'Approved' : 'Approve ↵'}</span>
      </button>
    </div>
  );
}
```

---

### 4.2 React & Next.js (Secondary: lucide-animated via Motion)

#### Installation
```bash
pnpm dlx shadcn add @lucide-animated/check
pnpm dlx shadcn add @lucide-animated/arrow-right
pnpm dlx shadcn add @lucide-animated/bell
```

#### Usage
```tsx
import { Check } from '@/components/ui/icons/check';
import { Bell } from '@/components/ui/icons/bell';

export function ApprovalButton() {
  return (
    <button className="group flex items-center gap-2 px-3 py-1.5 rounded-full border">
      <Check className="w-4 h-4 transition-transform group-hover:scale-110" />
      <span>Approve</span>
    </button>
  );
}
```

---

### 4.3 Plain HTML / CSS / Vanilla JS (Zero-Dependency)

In vanilla environments (e.g. standalone HTML dashboards, widgets, or embeddable iframes), animated icons use inline SVG paths with CSS keyframe classes or Web Animations API:

```html
<!-- Interactive Checkmark Icon with Path Draw Animation -->
<button class="m-anim-btn" onclick="this.classList.toggle('is-done')">
  <svg class="m-anim-icon check-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <polyline class="draw-check" points="20 6 9 17 4 12"></polyline>
  </svg>
  <span>Approve ↵</span>
</button>

<style>
  .m-anim-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    border-radius: 999px;
    cursor: pointer;
    background: var(--m-surface-raised, #FFF);
    border: 1px solid var(--m-border-subtle, #DDD);
  }

  /* SVG Path Dash Array Animation */
  .draw-check {
    stroke-dasharray: 24;
    stroke-dashoffset: 0;
    transition: stroke-dashoffset 400ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .m-anim-btn:hover .draw-check {
    animation: m-check-pulse 600ms ease;
  }

  .m-anim-btn.is-done .draw-check {
    stroke-dashoffset: 0;
    stroke: var(--m-accent, #D4F54A);
  }

  @keyframes m-check-pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.2); }
    100% { transform: scale(1); }
  }
</style>
```

---

## 5. Standard Icon Mapping for Modern ERP & Ops Consoles

| Ops Function | Recommended AnimateIcon | Motion Behavior |
| :--- | :--- | :--- |
| **Workspace Navigation** | `Home01Icon`, `Layout01Icon` | Subtle 2px lift + roof unclip |
| **Queue / Sync Status** | `RefreshIcon`, `Loading01Icon` | 360° rotational cycle on sync |
| **Approvals / Decision** | `CheckIcon`, `Cancel01Icon` | Path stroke draw + spring scale |
| **Incident / Alert** | `AlertTriangleIcon`, `NotificationIcon` | 15° bell swing or wobble on trigger |
| **Workflow Retries** | `PlayIcon`, `PauseIcon` | Smooth triangle-to-bar morph |
| **Integrations Connect** | `Plug01Icon`, `Link01Icon` | Connector snap on click |

---

## 6. Anti-Patterns & Best Practices

- ❌ **No continuous unsolicited spinning**: Only run infinite loops for live asynchronous processes (e.g. active queue polling, uploading).
- ❌ **No layout shifts during icon scaling**: Always use `transform: scale()` or `transformBox: "fill-box"` so neighboring text doesn't jitter.
- ❌ **No inaccessible buttons**: Always provide `aria-label` or visible text alongside animated icons.
- ❌ **Respect reduced motion**: Wrap path keyframes in `@media (prefers-reduced-motion: reduce)`.
