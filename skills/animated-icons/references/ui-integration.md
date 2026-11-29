# UI Skill Integration: Elevating Enterprise Design with Animated Icons

This guide explains how the **`animated-icons`** skill directly augments and enriches **`mullion`** (and future UI design skills in this repository) to make enterprise dashboards feel alive, responsive, and tactile.

---

## 1. The Core Purpose: Why Animated Icons Inside UI Skills?

Enterprise software often suffers from being visually static—tables of inert rows, motionless status dots, and rigid buttons. By pairing **`animated-icons`** with **`mullion`**, the interface gains:

1. **Direct Manipulation Feedback**: When an operator approves a critical transaction, the checkmark animates with tangible tactile feedback.
2. **High-Signal Telemetry**: Ongoing asynchronous processes (e.g. queue retries, ledger synchronization, webhook polling) are communicated through rotating sync gears or gentle pulse waves rather than ambiguous text.
3. **Micro-Delight Without Clutter**: Navigation rail squircles animate briefly on hover, confirming focus without distracting from dense tabular data.

---

## 2. Component Integration Matrix (Mullion + Animated Icons)

| Mullion Component | Static Default | Animated Icon Upgrade | Trigger & Motion Behavior |
| :--- | :--- | :--- | :--- |
| **Navigation Rail (`.m-rail-item`)** | Static SVG | `<Home01Icon trigger="hover">` | Subtle 2px vertical lift and stroke unclip on hover. |
| **Approval Card (`.m-approval-card`)** | Text only | `<CheckIcon trigger="click">` | Stroke draw-in + elastic bounce on press. |
| **Workflow Step (`.m-step`)** | Static letter avatar | `<Loading01Icon trigger="loop">` or `<AlertTriangleIcon trigger="hover">` | Running steps spin continuously; failing steps perform a 12° alert wobble. |
| **Insight Bar (`.m-insight-bar`)** | Static `!` badge | `<AlertTriangleIcon trigger="loop">` | Gentle luminescence glow every 2.2 seconds. |
| **Telemetry Replay (`.m-btn`)** | Static arrow | `<RefreshIcon trigger="click">` | 360° rotational cycle that snaps cleanly on completion. |

---

## 3. Code Integration Blueprint (React / Next.js)

```tsx
'use client';

import React, { useState } from 'react';
import { 
  CheckIcon, 
  Cancel01Icon, 
  RefreshIcon, 
  AlertTriangleIcon 
} from '@animateicons/react';

// Upgraded Mullion Approval Card with Interactive Animated Icons
export function MullionApprovalCard({ id, title, subtitle, onApprove, onDecline }) {
  const [status, setStatus] = useState<'idle' | 'approved' | 'declined'>('idle');

  return (
    <div className="m-approval-card">
      <div className="m-approval-card__grip">⋮⋮</div>
      <div className="m-approval-card__content">
        <div className="m-approval-card__meta">
          <span className="m-id-tag">{id}</span>
          <span className="m-approval-card__age">12m</span>
        </div>
        <div className="m-approval-card__title">{title}</div>
        <div className="m-approval-card__sub">{subtitle}</div>
        
        <div className="m-approval-card__actions">
          {/* Primary Beveled Button with Interactive Check */}
          <button 
            onClick={() => { setStatus('approved'); onApprove(); }}
            className="m-btn m-btn-primary"
          >
            <CheckIcon size={16} trigger={status === 'approved' ? "click" : "hover"} />
            <span>Approve <kbd className="m-kbd">↵</kbd></span>
          </button>

          {/* Secondary Beveled Button with Interactive Decline */}
          <button 
            onClick={() => { setStatus('declined'); onDecline(); }}
            className="m-btn m-btn-secondary"
          >
            <Cancel01Icon size={16} trigger={status === 'declined' ? "click" : "hover"} />
            <span>Decline <kbd className="m-kbd">Esc</kbd></span>
          </button>
        </div>
      </div>
    </div>
  );
}
```

---

## 4. Code Integration Blueprint (Zero-Dependency Plain HTML/CSS)

```html
<!-- Mullion Replay Button with Pure CSS Animated SVG Icon -->
<button class="m-btn m-btn-secondary m-btn-anim" onclick="triggerSpin(this)">
  <svg class="m-icon spin-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
  </svg>
  <span>Replay ⟳</span>
</button>

<style>
  .m-btn-anim:hover .spin-icon {
    transform: rotate(90deg);
    transition: transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .m-btn-anim.is-spinning .spin-icon {
    animation: m-full-spin 800ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  @keyframes m-full-spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
</style>

<script>
  function triggerSpin(btn) {
    btn.classList.add('is-spinning');
    setTimeout(() => btn.classList.remove('is-spinning'), 800);
  }
</script>
```
