# Attio Motion & Interaction Specs (`motion.md`)

Motion in Attio is **instantaneous, physics-driven, and calm**. Animations exist solely to reinforce spatial navigation (drawers sliding in from the right, views transitioning from grid to Kanban, and filter chips expanding).

---

## 1. Timing Curves & Durations

Attio uses customized ease-out curves calibrated for tactile fluid responsiveness:

```css
:root {
  /* Fast micro-interactions: button presses, badge hovers */
  --ag-ease-fast: cubic-bezier(0.16, 1, 0.3, 1);
  --ag-duration-fast: 120ms;

  /* View transitions & filter expansions */
  --ag-ease-medium: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ag-duration-medium: 220ms;

  /* Drawer slides & modal overlays */
  --ag-ease-drawer: cubic-bezier(0.16, 1, 0.3, 1);
  --ag-duration-drawer: 280ms;
}
```

---

## 2. Key Motion Archetypes

### 2.1 Slide-Over Drawer Motion
```css
/* Drawer Entrance */
@keyframes ag-drawer-enter {
  from {
    transform: translateX(100%);
    opacity: 0.8;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Overlay Fade */
@keyframes ag-overlay-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

### 2.2 Table Row Quick Actions Reveal
On hover, row action icons (open drawer, copy link, favorite) fade and slide in by `4px`:
```css
.ag-row-actions {
  opacity: 0;
  transform: translateX(4px);
  transition: opacity 120ms ease, transform 120ms var(--ag-ease-fast);
}

.ag-table-row:hover .ag-row-actions {
  opacity: 1;
  transform: translateX(0);
}
```

### 2.3 Kanban Card Drag & Drop Lift
When a card is picked up or dragged:
```css
.ag-kanban-card:active,
.ag-kanban-card.is-dragging {
  transform: scale(1.02) translateY(-2px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.06);
  cursor: grabbing;
}
```

---

## 3. Companion `animated-icons` Motion Integration

When using the companion `animated-icons` enhancer skill:
- **Table View Toggle (`[data-ag-view]`)**: Trigger rotation on Kanban/Table icon on click.
- **Filter Removal**: Trigger subtle fade-scale on delete icon click.
- **AI Sparkles**: Set trigger to `"loop"` or `"pulse"` during active background thinking or auto-enrichment queries.
