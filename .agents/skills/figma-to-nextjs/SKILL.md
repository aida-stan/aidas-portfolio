---
name: figma-to-nextjs
description: Implement Figma sections and components as responsive Next.js code with Tailwind. Use when writing or updating components/sections/, components/ui/, or page files after reading and understanding a Figma frame — not for pushing code to Figma or exploring designs without writing code.
---

# Figma to Next.js

Implements understood Figma frames as production Next.js code. Load **after** design context is gathered (`get_design_context`, screenshot, metadata).

Domain terms: [CONTEXT.md](../../../CONTEXT.md). Project-specific corrections: [LEARNINGS.md](LEARNINGS.md).

## Input handling

From `get_design_context`, keep:

- Node hierarchy and content (text, labels, links)
- Colors and typography intent
- Asset download URLs
- Screenshot for visual reference

**Discard** all layout and CSS from the reference output. Rebuild layout from scratch using the rules below.

## Output structure

| What | Where |
|------|-------|
| Page-level Figma frame | `components/sections/<SectionName>.tsx` |
| Reusable UI block | `components/ui/<Name>.tsx` |
| SVG icon | `components/ui/icons/<Name>.tsx` |
| Raster image | `public/images/<descriptive-name>.{webp,png,jpg}` |

Wire sections into pages via `app/page.tsx` or route files.

## Layout

- **Always responsive.** Prefer flex or grid over width percentages or static sizing unless the prompt says otherwise.
- **No pixel-chasing.** Snap Figma values to the nearest Tailwind class unless the difference exceeds ~100px.
- **No static Figma dimensions.** Figma's fixed widths/heights are authoring convenience — translate to:
  - CSS grid with proportional columns (`grid-cols-[1fr_2fr_1fr]`, `1-2-1`, `5-6`, etc.)
  - Flexbox with proportional shares (`flex-1`, `flex-2`, etc.)
  - `w-full` + `max-w-*` for containers — only when grid/flex can't express the constraint; prefer existing Tailwind `max-w-*` values
- **Section shell:** full-width outer `<section>` (backgrounds, bleed imagery) + inner centered container. **Always nest three layers:** `<section>` → inner container → layout (flex/grid). No site-wide desktop max-width.

```tsx
<section className="bg-gray-50 py-16">
  <div className="mx-auto w-full max-w-xl px-4 lg:max-w-6xl lg:px-10">
    <div className="flex flex-col gap-9 lg:flex-row">{/* content */}</div>
  </div>
</section>
```

- **Inner container carries horizontal padding** (`px-4`, `lg:px-10`) — not the `<section>`.
- **Never `lg:max-w-none`** on the inner container. Desktop still needs a capped width; snap the Figma content frame width to the nearest Tailwind `max-w-*` (e.g. 1120px → `max-w-6xl`).

## Responsiveness

Figma provides **mobile** (narrow frame) and **desktop** (wide frame) only — no in-between breakpoints.

- **Mobile-first:** base styles match the mobile frame.
- **Desktop at `lg:`** — add `lg:` overrides only where the desktop frame differs.
- **Inner container:** `mx-auto max-w-xl px-4` below `lg`; at `lg:` bump to a wider `max-w-*` that matches the desktop content frame (usually `lg:max-w-6xl`).
- Compare frames element-by-element; don't duplicate entire layouts at breakpoints.

## Assets

Download via Figma MCP **as you implement each section** — not a whole-file scan upfront.

1. Check `public/images/` and `components/ui/icons/` for an existing asset before downloading (match by Figma node name or stable slug).
2. **Raster:** save to `public/images/`, use `next/image` with appropriate `width`/`height` or `fill` + `sizes`.
3. **SVG:** download from Figma — never recreate by hand. Convert to a React component in `components/ui/icons/`. Replace fill/stroke colors with `currentColor`; apply color via Tailwind (`text-gray-600`, etc.).
4. If an SVG can't be downloaded, use a placeholder `src` and note it.

## Colors and typography

- **Colors:** use named theme tokens (`gray-*`, `accent-*`) from `globals.css`. Snap Figma colors to the nearest token. If none fits, **add a new token to `globals.css`** — never leave one-off hex in class names.
- **Typography:** `font-sans` (Satoshi) is the default. Snap sizes/weights to Tailwind's type scale (`text-sm`, `font-medium`, etc.). Skip redundant defaults (`font-normal`, `font-style: normal`). Omit line-height unless clearly intentional.
- Repeated color or type patterns (2+ uses) → **type/color style tokens** via `@apply` in `globals.css`.

## Classes and abstraction

- Apply only classes that change appearance from the default. No verbose redundancy.
- **2+ identical class lists on the same element type** → `@apply` style token in `globals.css`.
- **2+ identical markup patterns with children** → React component in `components/ui/`.

## Workflow checklist

1. Read Figma context for the target section (mobile + desktop if both provided).
2. Download assets for that section; dedupe against existing files.
3. Create `components/sections/<Name>.tsx` with section shell + responsive layout.
4. Extract reusable pieces to `components/ui/` as they emerge.
5. Map colors/types to tokens; add new tokens to `globals.css` when needed.
6. Import section into the page; verify at mobile and `lg+` widths.
