---
name: attio-grid
description: Build, style, and review modern AI-native CRM data grids, fluid object databases, pipeline kanbans, and slide-over inspection drawers inspired by Attio. Features Warm Canvas & Onyx Slate dual themes, multi-attribute filter pills, 540px slide-over drawers, AI thinking states, auto-enrichment badges, and tabular numeric financial rigor. Cross-stack support across Next.js, React, and Plain HTML/CSS.
---

# Attio Fluid Object Engine & CRM Grid Design Skill (`attio-grid`)

The **`attio-grid`** skill guides AI agents and design engineers in building **modern, high-density, object-relational data interfaces**. Inspired directly by [Attio](https://attio.com), this design system bridges the gap between the speed of Notion and the structured power of enterprise databases and CRM platforms.

---

## 1. Core Visual DNA & Design Philosophy

Attio departs radically from clunky legacy enterprise CRMs (Salesforce, SAP, Siebel) by introducing:
1. **Warm Modern Cleanliness**: Instead of harsh cold pure whites or pitch blacks, Attio uses a calibrated **Warm Canvas** (`#FBFBFA`) in Light mode and an **Onyx Slate** (`#0F0F11` / `#161619`) in Dark mode.
2. **Object-Relational Flexibility**: Data tables behave like living spreadsheets where any cell can be an avatar, currency figure, multi-select tag, or linked relational record.
3. **Slide-Over Spatial Navigation**: Clicking any record slides in a 540px deep drawer from the right, ensuring operators never lose their place or filter state in the table.
4. **Ambient AI-Native Surfaces**: AI is not an isolated chat gimmick; it is woven directly into cells as auto-enrichment tags, win-probability scores, real-time thinking states, and `⌘K` queries.
5. **Fluid View Transitions**: Instant, zero-reload switching between **Data Grid (Table)**, **Pipeline Kanban**, and **Timeline**.

---

## 2. Design Tokens & Dual Themes

All components **MUST** bind directly to `--ag-*` CSS custom properties defined in [`skills/attio-grid/references/tokens.css`](references/tokens.css):

### 2.1 Surfaces & Canvas Tokens
| CSS Token | Warm Canvas (Light) | Onyx Slate (Dark) | Semantic Role |
| :--- | :--- | :--- | :--- |
| `--ag-canvas` | `#FBFBFA` | `#0F0F11` | Root page background |
| `--ag-surface-card` | `#FFFFFF` | `#161619` | Table container, drawer, Kanban cards |
| `--ag-surface-panel`| `#F7F7F6` | `#1C1C20` | Left sidebar, toolbar, table headers |
| `--ag-surface-well` | `#F2F2F0` | `#232328` | Filter pills, nested callouts, inputs |
| `--ag-surface-hover`| `#F0F0EE` | `#29292F` | Hover state for rows and list items |
| `--ag-border-grid` | `#EAEAE7` | `#202024` | Table cell grid lines |
| `--ag-border-subtle`| `rgba(26,25,24,0.06)` | `rgba(255,255,255,0.07)`| Hairline card and header borders |
| `--ag-ink` | `#1C1B1A` | `#F5F5F7` | Primary text and headings |
| `--ag-ink-muted` | `#787672` | `#94949C` | Secondary metadata and labels |
| `--ag-accent` | `#3168E0` | `#4B7DF3` | Primary action and selected states |
| `--ag-ai-primary` | `#7C3AED` | `#A78BFA` | AI copilot, enrichment, and thinking |

---

## 3. High-Density Data Grid Architecture

### 3.1 Table Header & Type Icons
Every column header features a semantic glyph signaling its underlying data structure:
- **Title (`Aa`)**: Primary record name with company logo/favicon.
- **Stage (`○`)**: Single-select capsule pill.
- **Owner (`👤`)**: Squircle avatar + name.
- **ARR / Value (`$`)**: Right-aligned monospace currency.
- **AI Score (`✨`)**: Purple badge with confidence metric.
- **Close Date (`📅`)**: Relative or absolute calendar date.

### 3.2 Numeric & Financial Rigor
All financial and numeric values (ARR, percentages, record counts, dates) **MUST** use:
```css
font-family: var(--ag-font-mono);
font-variant-numeric: tabular-nums;
```

---

## 4. Slide-Over Record Drawer (`540px`)

Clicking any row or card slides open the 540px drawer from the right side of the screen:
- **Overlay**: Soft backdrop blur with `--ag-surface-overlay`.
- **Header**: Back/Close button (`Esc`), record avatar, editable title, and quick action bar (`Copy Link`, `···`).
- **Tab Bar**: `Overview`, `Attributes`, `AI Insights ✨`, `Activity (14)`.
- **AI Executive Summary**: Real-time generative deal status and recommended next actions.
- **Activity Feed**: Chronological log of emails, recorded calls, notes, and web agent auto-enrichment events.

---

## 5. AI-Native Surfaces & Real-Time Thinking

### 5.1 Real-Time Thinking Card
When an AI query is executing, display the pulsing shimmer thinking card:
```html
<div class="ag-ai-thinking-card">
  <div class="ag-ai-thinking-header">
    <span class="ag-ai-sparkle-spin">✨</span>
    <span class="ag-ai-thinking-label">Thinking</span>
  </div>
  <p class="ag-ai-query-echo">"Analyzing deal momentum with GreenLeaf..."</p>
</div>
```

### 5.2 Auto-Enrichment Badges
Mark fields populated autonomously by AI with:
```html
<span class="ag-enrichment-tag">
  Auto-Enriched
  <span class="ag-confidence-score">96%</span>
</span>
```

---

## 6. Supercharging with the `animated-icons` Sub-Skill

To make Attio interfaces responsive and living, wire in the companion **`animated-icons`** skill:
- **View Toggles (Table ↔ Kanban ↔ Timeline):** Micro-animate the view icons on hover and toggle.
- **Filter Chips (`[ + Filter ]`):** Add subtle scale-spring on opening the filter builder.
- **AI Sparkles (`✨`):** Use `<SparklesIcon trigger="loop">` or `"pulse"` during active thinking states.
- **Record Drawer Close / Actions:** Trigger checkmark or dismiss micro-confirmations on click.
- See [`skills/animated-icons/references/ui-integration.md`](../animated-icons/references/ui-integration.md) for full Next.js, React, and Plain HTML recipes.

---

## 7. Anti-Patterns & Strict "Zero-Slop" Rules

- ❌ **No generic purple radial background blobs**: Background must remain a clean, warm canvas (`#FBFBFA` or `#0F0F11`).
- ❌ **No decorative dot pills**: Avoid default green/pulsing status dots; use calibrated capsule status chips (`.ag-status-pill`).
- ❌ **No modal takeovers for records**: Always use the **slide-over drawer** (`.ag-drawer`) so table context is preserved.
- ❌ **No proportional numerals in tabular columns**: Never omit `tabular-nums` on financial sums, dates, or metrics.
- ❌ **No isolated AI chatbots**: Embed AI directly into the data model and workflow context.

---

## 8. Verification Checklist

1. [ ] **Dual-Theme Fidelity**: Both `[data-theme="warm-canvas"]` and `[data-theme="onyx-slate"]` render with proper contrast and border hairlines.
2. [ ] **Grid & Column Types**: Table has proper header type glyphs and editable cell affordances.
3. [ ] **View Switcher**: Table ↔ Kanban switcher works seamlessly with matching record counts.
4. [ ] **Slide-Over Drawer**: 540px drawer opens smoothly on row click and closes on overlay click or `Esc`.
5. [ ] **AI-Native Surfaces**: Real-time thinking animation and auto-enrichment badges render with proper tokens.
6. [ ] **Tabular Numerics**: Monospace font with `tabular-nums` applied to all currency and dates.
