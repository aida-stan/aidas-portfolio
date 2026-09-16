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

### 2026-06-11 — Composed bento cells
**Don't:** recreate a bento cell's internal layout in CSS from individual Figma image assets when the designer has grouped or processed them into a single frame.
**Do:** export each bento cell frame as one PNG via `download_assets` on the container node; place the image in the grid with `w-full h-auto`.

### 2026-06-11 — Lightbox needs a separate full-size export
**Don't:** point PhotoSwipe `href` at the same 1.5× grid thumbnail the page displays.
**Do:** export grid tiles at 1.5× for display; export the same Figma nodes at 2× into `public/images/<section>/full/`; wire `src` + `fullSrc` (and matching `width`/`height` + `fullWidth`/`fullHeight`) on the tile component so `data-pswp-width` reflects the full image.

### 2026-08-14 — Annotated exports need an opaque background
**Don't:** export annotated screenshot compositions with a transparent background — PhotoSwipe's dark overlay makes callout text unreadable.
**Do:** export with a white fill so callout text stays readable on PhotoSwipe’s dark overlay.

### 2026-08-25 — Horison Separator is not a Divider
**Don't:** call the dotted section-break frame Divider or add a Horison-only `Divider.tsx`.
**Do:** Figma names it Separator. Reuse `SectionSeparator` (`components/ui/SectionSeparator.tsx`) like the other case studies.

### 2026-08-27 — Design-decisions sparkle matches the unrotated local SVG
**Don't:** apply `rotate-180` / `transform:rotate(180deg)` to the shared `title-detail_icon.svg` when it sits left of the title — Figma's generated `rotate-180` wraps an already-flipped export, so doing the same to the local (unrotated) file points the rays at the title instead of away from it.
**Do:** leave the local SVG unrotated on the left of "Design decisions up close" (same as UI libraries). Compare the Figma screenshot, not the generated `rotate-180` class. Only rotate this icon when it sits to the right of the title (Final designs).

### 2026-08-27 — Replaced `next/image` PNGs need cache + dimensions
**Don't:** assume a resaved `public/` PNG will show immediately — Next.js keeps optimized copies in `.next/dev/cache/images` for 4 hours (`minimumCacheTTL: 14400`) with no invalidation.
**Do:** delete `.next/dev/cache/images`, update `width`/`height`/`fullWidth`/`fullHeight` (and same-row `fr` columns) if the export size changed, then hard-refresh.

### 2026-08-27 — Highlight spans eat the following space
**Don't:** put a literal space after `</Highlight>` and assume it renders — JSX can collapse it, producing “thoughtfulnessto” / “needsand”.
**Do:** insert `{" "}` after each Highlight, matching homepage `Testimonials.tsx`.

### 2026-09-15 — Screenshot shadow must follow PNG alpha, not the wrapper box
**Don't:** put `box-shadow` + `rounded-lg` (and a CSS border) on a wrapper around a PNG that already has transparent rounded corners. `box-shadow` tracks the wrapper; positive spread also increases the shadow's radius, so the halo doesn't match the image.
**Do:** use `drop-shadow-elevation-2` on the image so the shadow follows the PNG outline. If you need `box-shadow`, clip the image to the same radius on an inner `overflow-hidden` wrapper and keep the shadow on an equally sized outer wrapper with no extra border.
