# ERP Modern Design Skills Hub: Master Guide (`SKILLS.md`)

Welcome to the **ERP Modern Design Skills Hub**. This repository is a centralized catalog and packaging engine for modern enterprise design systems. It provides AI agents (Antigravity, Gemini, Claude, Cursor, Copilot) and human developers with production-grade design principles, tokens, tactile affordances, mathematical charts, and animation engines tailored for mission-critical software.

---

## 1. Why a Multi-Design-System Hub for Enterprise?

Consumer UI design often defaults to generic low-contrast templates, excessive whitespace, and decorative "AI slop" (purposeless glowing gradients, pulsing green dots, and non-functional pills). 

Enterprise platforms—such as **Modern ERPs, workflow orchestrators, data pipelines, incident control rooms, and financial ledgers**—demand a completely different design standard:
1. **High Information Density**: Screen real estate is engineered for operators who need to monitor status, throughput, and anomalies at a glance.
2. **Tactile Hardware Affordances**: Buttons with physical micro-bevels, 3D strike shadows, and chiclet `<kbd>` caps that communicate tactile responsiveness.
3. **Tabular Numeric Rigor**: Monospace lining figures (`tabular-nums`) for all latencies, timestamps, run IDs, and ledger balances.
4. **Purpose-Built Telemetry Visualizations**: Halftone dot-matrix density maps, Joyplot ridgeline waves, and 3D isometric extruded columns instead of standard toy charts.
5. **Dual-Theme High-Fidelity**: Equal contrast and rim lighting in both Light and Dark modes.

---

## 2. Design Skills Catalog & Selection Matrix

Use this matrix to determine which design skill fits your application:

| Skill Label | Design System / Enhancer Name | Visual DNA & Archetype | Best Suited For | Key Signatures |
| :--- | :--- | :--- | :--- | :--- |
| **`mullion`** | **Mullion Ops Design System** | Neo-Industrial Hardware, Tactile Multi-layer Elevation, Extruded Bevels | Ops consoles, workflow automation, queue monitors, incident tools, ERP ledgers | Frost & Graphite dual themes, Lime/Mint/Amber/Periwinkle accents, 3D beveled buttons, chiclet keycaps, Halftone/Ridgelines/Skyline charts |
| **`attio-grid`** | **Attio Fluid Object Engine** | Modern AI-Native CRM Data Grid, Fluid Object Databases, Slide-Over Drawers | Enterprise CRM, pipeline trackers, deal flow, customer intelligence, object databases | Warm Canvas & Onyx Slate dual themes, 540px slide-over drawers, multi-attribute filter pills, AI thinking states & auto-enrichment, Table ↔ Kanban switching |
| **`animated-icons`** | **Enterprise Animated Icons Engine** | Micro-Interactive Icon States (Hover, Click, Loop, State) across Next.js, React, HTML | Enhances navigation rails, approval actions, step statuses, and telemetry | Primary: AnimateIcons (1,500+ Lucide & HugeIcons), Secondary: lucide-animated (Motion). Cross-stack Next.js, React, and Plain HTML/CSS |
| *`linear-ops`* *(Planned)* | Linear High-Density | Monochromatic keyboard-first speed, sharp hairlines, subtle glass | Issue trackers, agile project engines, sprint dashboards | Ultra-fast inline shortcuts, micro-badges, monochromatic status dots |
| *`tactical-grid`* *(Planned)* | Foundry Mission-Critical | High-contrast geospatial, tabular matrix, dark-first intelligence | Fleet management, supply chain logistics, threat monitoring | Monospace-dense grids, radar/matrix widgets, status alert amber/red stripes |

---

## 3. Installation Guide for Users & Projects

You can install any individual skill or the entire skill suite into your projects or agent configuration using the built-in installer.

### Method A: Single Command via Bash / cURL (Recommended)
Install directly into any project repository without cloning:

```bash
# Install Mullion into the current project (.agents/skills/mullion)
curl -fsSL https://raw.githubusercontent.com/gowdaman-dev/ERP-Modern-Design-Skills/main/install.sh | bash -s -- -s mullion -p .

# Install ALL available skills in this hub into your project
curl -fsSL https://raw.githubusercontent.com/gowdaman-dev/ERP-Modern-Design-Skills/main/install.sh | bash -s -- --all -p .

# Install Mullion globally for all agent conversations on your machine
curl -fsSL https://raw.githubusercontent.com/gowdaman-dev/ERP-Modern-Design-Skills/main/install.sh | bash -s -- -s mullion --global
```

### Method B: Local Checkout Installer
From within this repository:

```bash
# List available skills
./install.sh --list

# Install Mullion into a target project
./install.sh -s mullion -p /path/to/my-erp-project

# Install all skills into a target project
./install.sh --all -p /path/to/my-erp-project

# Install globally
./install.sh -s mullion --global
```

### Method C: Node / NPX CLI
```bash
# Run installer via Node
npx erp-modern-design-skills -s mullion -p .
```

---

## 4. How to Instruct AI Agents to Use These Skills (Prompt Recipes)

Once a skill is installed in your project's `.agents/skills/<skill-name>` (or globally), your AI agent will automatically detect it. Use these proven prompt recipes to get pixel-perfect results:

### Recipe 1: Building a New Workflow Screen in Mullion
> *"Use the `mullion` skill to design a workflow execution detail screen for an ERP order processing pipeline. Include the 76px navigation rail, a secondary folder sidebar with ⌘K search, an alert insight bar for queue backpressure, and a 5-step execution sequence tree with provider avatars and tabular monospace latencies. Use the Graphite dark theme with Lime electric accents."*

### Recipe 2: Adding Telemetry Graphs
> *"Implement a 24-hour job throughput section using the Mullion `halftone` dot-matrix chart and an isometric `skyline` 3D extruded column chart. Bind the SVG fills and strokes to Mullion's `mc-*` semantic tokens so it switches cleanly between Frost and Graphite themes."*

### Recipe 3: Auditing an Existing Enterprise UI
> *"Review this dashboard component against the `mullion` design system rules. Eliminate any generic AI slop (blurry purple glow blobs, pulsing status dots, flat un-beveled buttons) and re-skin it with multi-layer tactile elevation, beveled pill buttons, chiclet `<kbd>` caps, and strict `tabular-nums` formatting."*

### Recipe 4: Supercharging UI with the `animated-icons` Sub-Skill
> *"Use the `mullion` skill together with its companion `animated-icons` enhancer to design an interactive approval queue. Ensure the 76px rail navigation icons trigger subtle micro-actions on hover, the primary 'Approve' and 'Decline' actions perform animated SVG checkmarks/cancels on click, and the active step displays a rotating sync state from AnimateIcons."*

### Recipe 5: Building an AI-Native CRM Data Grid with `attio-grid`
> *"Use the `attio-grid` skill to design an enterprise deal pipeline workspace. Include the 256px sidebar with ⌘K search, an interactive object-relational table with header data type glyphs, multi-attribute filter pills, and a 540px slide-over inspection drawer that opens on row click. Embed the Ask Attio real-time thinking card and auto-enrichment badges, with instant Table ↔ Kanban switching."*

---

## 5. Specification for Contributing Future Design Skills

Every new design skill added to `skills/<skill-name>/` must follow this standardized architectural structure:

```
skills/<skill-name>/
├── SKILL.md                 # Agent manifest: frontmatter (name, description), principles, and rules
├── references/
│   ├── tokens.css           # Semantic CSS variables for Light & Dark themes, surfaces, inks, and rims
│   ├── charts.md            # Mathematical data visualization specifications and SVG templates
│   ├── motion.md            # WAAPI or CSS animation rules (keyframes, easing, loop telemetry)
│   ├── tailwind.config.js   # Tailwind CSS configuration mapping tokens and shadows
│   └── fonts/               # Necessary self-hosted font assets (e.g. woff2)
└── examples/
    ├── overview.html        # Interactive flagship dashboard preview
    └── detail.html          # Deep component drilldown screen
```

### Required Verification
Before submitting a new design skill:
1. Add test coverage in [`test/`](file:///home/gowdaman/Projects/personal/portfolio/Modern%20ERP%20Design%20Skill/test/).
2. Add assertions in [`test/verify-skills.py`](file:///home/gowdaman/Projects/personal/portfolio/Modern%20ERP%20Design%20Skill/test/verify-skills.py).
3. Verify that all tokens, SVG defs, and contrast ratios pass 100% automated verification.
