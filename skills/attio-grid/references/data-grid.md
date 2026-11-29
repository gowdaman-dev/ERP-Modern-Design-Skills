# Attio Data Grid & Object Architecture (`data-grid.md`)

The Attio Data Grid is an **object-relational spreadsheet-database hybrid**. Unlike standard static HTML tables, it combines the flexibility of Notion with the relational data integrity of a modern enterprise CRM.

---

## 1. Grid Ergonomics & Layout Structure

```
+--------------------------------------------------------------------------------------------------------------------+
|  [⊞ Deals]   [ ⊞ Table ] [ ▥ Kanban ] [ 📅 Timeline ]  |  [ + Filter ] [ Stage: Proposal ✕ ]  [ ↕ Sort ] [ ⌘K ]   |
+--------------------------------------------------------------------------------------------------------------------+
|  [x] | Company / Deal Name  | Stage         | Owner        | ARR Value    | Close Date   | AI Confidence  | + |
+------+----------------------+---------------+--------------+--------------+--------------+----------------+---+
|  [ ] | Stripe Connect       | [ Won      ]  | @isla (avatar) $140,000      | Oct 24, 2026 | [ 98% ⭐ ]     |   |
|  [ ] | Ramp Card Engine     | [ Proposal ]  | @george      | $85,000       | Nov 12, 2026 | [ 84% ⭐ ]     |   |
|  [ ] | Harvey AI Legal      | [ Discovery]  | @theo        | $210,000      | Dec 01, 2026 | [ 92% ⭐ ]     |   |
+--------------------------------------------------------------------------------------------------------------------+
| Total: 3 Records            |               |              | Sum: $435,000| Avg: 42 Days | Avg: 91.3%     |   |
+--------------------------------------------------------------------------------------------------------------------+
```

### Key Grid Rules
1. **Compact Row Heights**: Standard row height is `38px` (compact) or `44px` (comfortable).
2. **Hairline Cell Dividers**: Cell borders use `--ag-border-grid` (`#EAEAE7` light, `#202024` dark). Outer wrapper has subtle 1px border with `border-radius: var(--ag-radius-l)`.
3. **Tabular Numerics**: All numeric cells (ARR, percentages, dates, IDs) **MUST** use `font-family: var(--ag-font-mono)` and `font-variant-numeric: tabular-nums;`.
4. **Interactive Hover Affordances**:
   - Hovering a row highlights the background (`--ag-surface-hover`) and reveals the checkbox and quick "Open Drawer" icon.
   - Hovering any cell shows a subtle 1px border highlight (`--ag-accent-border`).

---

## 2. Column Type System & Header Icons

Each column header in Attio displays a semantic glyph indicating its relational data type:

| Attribute Type | Header Glyph / Icon | Representation in Cell |
| :--- | :--- | :--- |
| **Object Title / Name** | `Aa` / Text icon | High-contrast bold link with favicon or company avatar |
| **Status / Single Select**| `○` / Circle Chip | Rounded capsule pill with calibrated status tint and dot |
| **Multi-Select Tags** | `🏷` / Tag icon | Multiple micro-pills with individual remove triggers |
| **User / Person** | `👤` / User avatar | 20px circular squircle avatar + first name |
| **Currency (ARR / ACV)** | `$` / Currency symbol| Right-aligned monospace figure (e.g. `$120,000`) |
| **Date / Timestamp** | `📅` / Calendar | Relative or absolute date (`Nov 14, 2026` or `In 3 days`) |
| **AI Enrichment / Score**| `✨` / Sparkle | Purple pill with confidence badge & sparkline score |
| **Relation (1:N or M:N)**| `🔗` / Link icon | Linked badge pointing to parent or child object record |

---

## 3. Cell Component Specifications

### 3.1 Status Capsule (`.ag-status-pill`)
```css
.ag-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border-radius: var(--ag-radius-pill);
  font-size: 12px;
  font-weight: 500;
  border: 1px solid transparent;
  white-space: nowrap;
}

.ag-status-pill[data-status="won"] {
  background: var(--ag-status-won-tint);
  color: var(--ag-status-won);
  border-color: rgba(16, 185, 129, 0.25);
}

.ag-status-pill[data-status="proposal"] {
  background: var(--ag-status-proposal-tint);
  color: var(--ag-status-proposal);
  border-color: rgba(139, 92, 246, 0.25);
}

.ag-status-pill[data-status="demo"] {
  background: var(--ag-status-demo-tint);
  color: var(--ag-status-demo);
  border-color: rgba(245, 158, 11, 0.25);
}
```

### 3.2 AI Confidence Chip (`.ag-ai-chip`)
```css
.ag-ai-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px;
  border-radius: var(--ag-radius-s);
  background: var(--ag-ai-tint);
  color: var(--ag-ai-primary);
  border: 1px solid var(--ag-ai-border);
  font-family: var(--ag-font-mono);
  font-size: 11px;
  font-weight: 600;
}
```

---

## 4. View Switching: Table ↔ Kanban Board

Users can switch the same object dataset between a spreadsheet grid and a Kanban board with zero data reload:

- **Kanban Columns**: Grouped by stage (`Discovery`, `Demo`, `Proposal`, `Negotiation`, `Closed Won`).
- **Column Header Summary**: Contains stage name, deal count badge, and aggregated ARR sum (`font-mono`).
- **Kanban Card (`.ag-kanban-card`)**:
  - Top: Company logo + deal name + quick context menu (`···`).
  - Middle: Expected close date + AI win-probability bar.
  - Bottom: Assigned owner avatar + bold currency value (`$95,000`).
