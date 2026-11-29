# AnimateIcons Integration Guide (Primary Icon Engine)

**AnimateIcons** (`https://animateicons.in`) is the primary animated micro-icon engine for the ERP Modern Design Skills Hub. It provides over 1,500 hand-crafted animated icons across **Lucide** and **HugeIcons** with full compatibility for **React, Next.js, Vue, Angular, and Plain HTML/CSS/JS**.

---

## 1. Installation Across Stacks

### 1.1 Next.js (App Router) & React (Vite / CRA)

#### Option 1: Full NPM Package
```bash
npm install @animateicons/react
# or
pnpm add @animateicons/react
```

#### Option 2: Shadcn CLI (Zero extra dependency, component copy)
You can pull individual animated icons straight into your `components/ui/` directory:
```bash
# Add Home icon
pnpm dlx shadcn add https://animateicons.in/r/home-01.json

# Add Checkmark icon
pnpm dlx shadcn add https://animateicons.in/r/check.json

# Add Refresh / Sync icon
pnpm dlx shadcn add https://animateicons.in/r/refresh.json

# Add Alert icon
pnpm dlx shadcn add https://animateicons.in/r/alert-triangle.json
```

---

### 1.2 Plain HTML / CSS / Vanilla JS (Zero-Dependency)

In vanilla environments or iframe-embedded consoles, AnimateIcons provides pure SVG path definitions with CSS keyframes:

```html
<!-- Interactive Bell with Shake Animation on Hover -->
<span class="anim-icon-wrap" data-trigger="hover">
  <svg class="anim-icon icon-bell" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path class="bell-body" d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path class="bell-clapper" d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
</span>

<style>
  .anim-icon-wrap {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .anim-icon-wrap:hover .bell-body {
    animation: anim-bell-swing 600ms cubic-bezier(0.2, 0.8, 0.2, 1);
    transform-origin: 50% 0%;
  }
  @keyframes anim-bell-swing {
    0%, 100% { transform: rotate(0deg); }
    20% { transform: rotate(14deg); }
    40% { transform: rotate(-12deg); }
    60% { transform: rotate(8deg); }
    80% { transform: rotate(-4deg); }
  }
</style>
```

---

## 2. Trigger Modes & Parameter Reference

When using AnimateIcons in React/Next.js:

```tsx
<Home01Icon 
  size={20}                // Pixel size (default: 24)
  color="var(--m-ink)"     // Uses design system color token
  duration={0.8}           // Animation cycle duration in seconds
  trigger="hover"          // "hover" | "click" | "loop" | "state"
  active={isOpen}          // Boolean control for "state" mode
/>
```

### Trigger Breakdown:
1. **`hover` (Micro-delight)**:
   - Triggers one animation cycle when user hovers over the parent control.
   - Ideal for navigation rail icons, header links, and table row action menus.
2. **`click` (Interaction feedback)**:
   - Triggers an instant animation cycle on pointer press.
   - Ideal for `Approve ↵`, `Decline Esc`, toggle switches, and bookmark stars.
3. **`loop` (Asynchronous live status)**:
   - Continues animating indefinitely.
   - Ideal for active data syncs, queue retries, and network connectivity checks.
4. **`state` (Controlled mode)**:
   - Synchronizes icon animation to a reactive boolean or state transition (e.g. accordion open/close, modal visibility).
