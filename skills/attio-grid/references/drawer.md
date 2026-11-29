# Attio Slide-Over Record Drawer (`drawer.md`)

In Attio, clicking any row or card slides open a deep **540px Slide-Over Record Drawer** from the right side of the screen. The user never leaves their position in the data grid.

---

## 1. Drawer Anatomy & Visual Architecture

```
+-------------------------------------------------------------------------+
| [← Close / Esc]        [ 🔗 Copy Link ]   [ ⚙ Configure ]    [ ✕ ]      |
+-------------------------------------------------------------------------+
|  [Logo]  GreenLeaf Technologies                                         |
|          Enterprise Sustainability Platform · greenleaf.io              |
|                                                                         |
|  [ Status: Proposal ▾ ]   [ Priority: High ]   [ Owner: @Alex ▾ ]       |
+-------------------------------------------------------------------------+
|  [ Overview ]  [ Attributes ]  [ AI Insights ✨ ]  [ Activity (14) ]    |
+-------------------------------------------------------------------------+
|  ▼ AI Executive Brief                                                   |
|  "Deal is trending positive (88% win likelihood). Key blocker is SOC-2  |
|   compliance sign-off requested by Ashley (VP of Eng) during yesterday's|
|   call. Demo scheduled for Oct 14 at 2:30 PM."                         |
+-------------------------------------------------------------------------+
|  ▼ Record Attributes                                                    |
|  • ARR:               $120,000 / year                                   |
|  • Contract Term:     24 Months                                         |
|  • Employees:         350                                               |
|  • Primary Contact:   Ashley Vance (ashley@greenleaf.io)                |
+-------------------------------------------------------------------------+
|  ▼ Live Activity Stream                                                 |
|  • [Call] Oct 12 · 28 min meeting · 3 action items auto-extracted      |
|  • [Email] Oct 11 · Proposal sent by Alex Rivera                        |
|  • [Agent] Oct 10 · Auto-enriched company revenue & tech stack via Web  |
+-------------------------------------------------------------------------+
```

---

## 2. Drawer Specifications & CSS

```css
.ag-drawer-overlay {
  position: fixed;
  inset: 0;
  background: var(--ag-surface-overlay);
  backdrop-filter: blur(2px);
  z-index: 500;
  opacity: 0;
  pointer-events: none;
  transition: opacity 200ms ease;
}

.ag-drawer-overlay.open {
  opacity: 1;
  pointer-events: auto;
}

.ag-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: var(--ag-drawer-width);
  max-width: 90vw;
  background: var(--ag-surface-card);
  border-left: 1px solid var(--ag-border-medium);
  box-shadow: var(--ag-shadow-drawer);
  z-index: 501;
  transform: translateX(100%);
  transition: transform 260ms cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}

.ag-drawer.open {
  transform: translateX(0);
}
```

---

## 3. Drawer Header & Tabs

The drawer header contains quick actions and tab navigation:

```html
<div class="ag-drawer-header">
  <div class="ag-drawer-nav">
    <button class="ag-btn-icon" id="close-drawer" aria-label="Close drawer">
      <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke-width="2" stroke-linecap="round"/></svg>
      <kbd class="ag-kbd">Esc</kbd>
    </button>
    <div class="ag-drawer-actions">
      <button class="ag-btn-ghost">Copy Link</button>
      <button class="ag-btn-ghost">···</button>
    </div>
  </div>

  <div class="ag-record-summary">
    <div class="ag-record-avatar">🌿</div>
    <div class="ag-record-heading">
      <h2 class="ag-record-title">GreenLeaf Technologies</h2>
      <p class="ag-record-meta">Added 4 days ago · Synced with Salesforce</p>
    </div>
  </div>

  <div class="ag-tabs">
    <button class="ag-tab active" data-tab="overview">Overview</button>
    <button class="ag-tab" data-tab="attributes">Attributes</button>
    <button class="ag-tab" data-tab="ai">AI Insights <span class="ag-ai-sparkle">✨</span></button>
    <button class="ag-tab" data-tab="activity">Activity <span class="ag-badge">14</span></button>
  </div>
</div>
```
