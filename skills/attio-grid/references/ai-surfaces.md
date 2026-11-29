# Attio AI-Native Surfaces & Intelligence (`ai-surfaces.md`)

Unlike traditional enterprise software that tacks on an isolated AI chat sidebar, Attio treats AI as a **first-class ambient copilot** embedded directly into the workspace.

---

## 1. The Three AI Archetypes in Attio

1. **Ambient Auto-Enrichment**:
   - Web agent automatically scrapes company funding, headcount, tech stack, and LinkedIn profiles upon record creation.
   - Cells show an AI confidence badge (`94%`) with a subtle shimmer during sync.
2. **Call & Meeting Intelligence**:
   - Automatically synchronizes call recordings, parses speaker transcripts, and extracts key action items and objections.
3. **Ask Attio (Command Palette & Natural Language Copilot)**:
   - Activated via `⌘K` or `/` hotkey.
   - Allows operators to ask natural language questions across the entire dataset (e.g., *"Show me all enterprise deals over $50k that haven't been contacted in 7 days"*).

---

## 2. Real-Time Thinking State Specifications

When an AI operation is executing, Attio uses a distinct **Thinking State** with a breathing gradient shimmer and subtle animated dots:

```html
<div class="ag-ai-thinking-card">
  <div class="ag-ai-thinking-header">
    <div class="ag-ai-sparkle-spin">✨</div>
    <span class="ag-ai-thinking-label">Thinking</span>
    <span class="ag-ai-thinking-pulse"></span>
  </div>
  <p class="ag-ai-query-echo">"How do I win my deal with GreenLeaf?"</p>
  <div class="ag-ai-thinking-stream">
    <div class="ag-ai-skeleton-bar" style="width: 85%;"></div>
    <div class="ag-ai-skeleton-bar" style="width: 65%;"></div>
  </div>
</div>
```

```css
.ag-ai-thinking-card {
  background: var(--ag-surface-well);
  border: 1px solid var(--ag-ai-border);
  border-radius: var(--ag-radius-l);
  padding: 16px;
  position: relative;
  overflow: hidden;
}

.ag-ai-thinking-card::after {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(124, 58, 237, 0.08) 50%,
    transparent 100%
  );
  animation: ag-shimmer 1.8s infinite cubic-bezier(0.4, 0, 0.6, 1);
}

@keyframes ag-shimmer {
  0% { transform: translateX(0); }
  100% { transform: translateX(200%); }
}

.ag-ai-sparkle-spin {
  display: inline-flex;
  animation: ag-spin 6s linear infinite;
  color: var(--ag-ai-primary);
}

@keyframes ag-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

---

## 3. Web Agent Auto-Enrichment Pill

```html
<span class="ag-enrichment-tag" title="Enriched by Web Agent 2m ago">
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
  Auto-Enriched
  <span class="ag-confidence-score">96%</span>
</span>
```
