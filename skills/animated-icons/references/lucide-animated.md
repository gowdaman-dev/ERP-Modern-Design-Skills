# lucide-animated Integration Guide (Secondary Icon Engine)

**lucide-animated** (`https://lucide-animated.com`) is the secondary animated icon option in the ERP Modern Design Skills Hub. It is built with **Motion (Framer Motion)** and **Lucide** icons.

---

## 1. When to Use lucide-animated

Use `lucide-animated` as a secondary choice when:
1. The project is already built on **Next.js or React with Framer Motion (`motion/react`)**.
2. You prefer Shadcn-native component files in `components/ui/icons/`.
3. You need spring-physics-based icon path drawing and directional morphing.

---

## 2. Installation via Shadcn CLI

```bash
# Add animated checkmark
pnpm dlx shadcn add @lucide-animated/check

# Add animated refresh/sync
pnpm dlx shadcn add @lucide-animated/rotate-cw

# Add animated alert bell
pnpm dlx shadcn add @lucide-animated/bell

# Add animated chevron down
pnpm dlx shadcn add @lucide-animated/chevron-down
```

---

## 3. Usage in React / Next.js Components

```tsx
'use client';

import { Check } from '@/components/ui/icons/check';
import { RotateCw } from '@/components/ui/icons/rotate-cw';

export function ApprovalButton({ onApprove }: { onApprove: () => void }) {
  return (
    <button 
      onClick={onApprove}
      className="group flex items-center gap-2 px-4 py-2 rounded-full bg-mullion-raised border shadow-beveled-secondary"
    >
      <Check className="w-4 h-4 transition-transform group-hover:scale-110" />
      <span>Approve <kbd className="text-xs">↵</kbd></span>
    </button>
  );
}
```
