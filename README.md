# Modern ERP Design Skill Hub

A modular design system skill repository engineered to hold multiple modern, high-density design systems for enterprise applications, ERPs, workflow automation platforms, and mission-critical ops consoles.

> 📖 **Read the Master Guide:** [SKILLS.md](file:///home/gowdaman/Projects/personal/portfolio/Modern%20ERP%20Design%20Skill/SKILLS.md) for the complete design catalog, selection matrix, prompt recipes, and architectural specification.

---

## ⚡ Quick Install

Install any skill directly into your project:

```bash
# Install Mullion into your current project (.agents/skills/mullion)
./install.sh -s mullion -p .

# Or install directly via curl from GitHub:
curl -fsSL https://raw.githubusercontent.com/gowdaman-dev/ERP-Modern-Design-Skills/main/install.sh | bash -s -- -s mullion -p .
```

---

## Registered Design Skills & Enhancers

| Skill Label | Skill Name | Archetype & Aesthetic | Primary Domain |
| :--- | :--- | :--- | :--- |
| **`mullion`** | **Mullion Ops Design System** | Neo-Industrial Hardware, Tactile Multi-layer Elevation, 3D Bevels & Chiclet Keys | Workflow engines, queue telemetry, incident consoles, B2B ERPs |
| **`animated-icons`** | **Enterprise Animated Icons Engine** | Interactive Micro-Motion (Hover, Click, Loop, State) across Next.js, React, HTML | Enhancer for navigation rails, approval buttons, step nodes, telemetry |

---

## 1. Mullion Design System (`mullion`)

> **Skill Label:** `mullion` (or `mullion-design`)  
> **Reference Origin:** DIXI Agency Mullion Dashboard Kit (`https://www.dixi.agency/kit/preview`)  
> **Skill Definition:** [skills/mullion/SKILL.md](file:///home/gowdaman/Projects/personal/portfolio/Modern%20ERP%20Design%20Skill/skills/mullion/SKILL.md)  
> **Project Discovery:** [.agents/skills/mullion](file:///home/gowdaman/Projects/personal/portfolio/Modern%20ERP%20Design%20Skill/.agents/skills/mullion)

### Core Features

1. **Dual Generic Themes**:
   - **Frost** (light mode, default): Clean, tactile light gray (`#DADDE1` ground, `#E3E6E9` stage, `#F8F9FA` card, `#131416` ink).
   - **Graphite** (dark mode): Deep obsidian carbon (`#0E0F11` ground, `#141518` stage, `#202226` card, `#F2F3F5` ink).
2. **4 Functional Industrial Accents**:
   - **Lime (`#D4F54A`)**: Signature electric ops accent for live states, active workflows, and execution signals.
   - **Mint (`#9BE8C8`)**: Calibrated green for completed runs and healthy telemetry.
   - **Amber (`#FFC46B`)**: Industrial alert for queued items, retries, and manual approvals.
   - **Periwinkle (`#B9C6FF`)**: Auxiliary cool accent for folders, integrations, and categories.
   - **Signal Ember (`#FF5B3D`)**: High-contrast error red for failed executions.
3. **The Three Signature Graph Architectures**:
   - **Halftone (`halftone`)**: Dot-matrix / stipple density map (48 intervals across 24h) with solid done dots and queued ghost rings.
   - **Ridgelines (`ridgelines`)**: Stacked Joyplot area curves displaying multi-pipeline concurrency with hatched queue deficits.
   - **Skyline (`skyline`)**: 3D faceted extruded building columns with roof caps and side shadows.
4. **Tactile Hardware Components**:
   - 76px Navigation Rail with squircle items and glowing indicator pills.
   - Secondary Sidebar with integrated `⌘K` command field and badge counters.
   - Beveled hardware buttons with 3-stop vertical gradients and bottom strike shadows.
   - Chiclet keycaps (`<kbd>`) with 3D drop-edge highlights.
   - Approval cards with 135° diagonal micro-hatching and 6-dot mechanical drag grips.

---

## 2. Test Suite & Local Workbench (`test/`)

All design skills in this repository are developed and validated locally in the [`test/`](file:///home/gowdaman/Projects/personal/portfolio/Modern%20ERP%20Design%20Skill/test/) directory:

- **[test/workflow-detail.html](file:///home/gowdaman/Projects/personal/portfolio/Modern%20ERP%20Design%20Skill/test/workflow-detail.html)**:
  100% identical standalone replica of the inspiration iframe (`iframe#kp-frame` from `https://www.dixi.agency/kit/preview?screen=workflow-detail`) with official fonts, SVGs, and live theme/accent switcher.
- **[test/test-charts.html](file:///home/gowdaman/Projects/personal/portfolio/Modern%20ERP%20Design%20Skill/test/test-charts.html)**:
  Dedicated visual testbed comparing all three graph architectures (Halftone, Ridgelines, Skyline) side-by-side.
- **[test/index.html](file:///home/gowdaman/Projects/personal/portfolio/Modern%20ERP%20Design%20Skill/test/index.html)**:
  Interactive multi-screen harness testing Overview, Queued, Integrations, and Mobile console views.
- **[test/verify-mullion.py](file:///home/gowdaman/Projects/personal/portfolio/Modern%20ERP%20Design%20Skill/test/verify-mullion.py)**:
  Automated headless test runner validating 39/39 token, contrast, and SVG def assertions.

### Running Verification Tests

```bash
cd "/home/gowdaman/Projects/personal/portfolio/Modern ERP Design Skill"
python3 test/verify-mullion.py
```
