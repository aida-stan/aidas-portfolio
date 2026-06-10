# Figma to Next.js — Learnings

Project-specific corrections discovered during implementation. Append entries here when the agent repeats a mistake.

## Format

```md
### YYYY-MM-DD — Short title
**Don't:** what went wrong
**Do:** what to do instead
```

---

### 2026-06-10 — Section shell missing on desktop
**Don't:** put `lg:px-*` on `<section>` and drop the inner max-width with `lg:max-w-none` — content stretches edge-to-edge on wide screens.
**Do:** three layers — `<section>` (bg + vertical padding only) → `mx-auto max-w-xl px-4 lg:max-w-6xl lg:px-10` → layout flex/grid.
