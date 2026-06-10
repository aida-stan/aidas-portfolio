# Aida's Portfolio

Personal portfolio site showcasing work and identity.

## Language

**Satoshi**:
The primary typeface for all sans-serif text — body copy, headings, navigation, and UI.
_Avoid_: Main font, body font, Geist Sans

**Mono**:
The separate typeface used only for code snippets and fixed-width data, via the `font-mono` utility.
_Avoid_: Code font, monospace font

## Figma → Next.js

**Figma-to-Next.js**:
The workflow phase where a understood Figma frame becomes responsive Next.js code — sections, components, assets, and theme tokens. Governed by the `figma-to-nextjs` skill.
_Avoid_: Design-to-code, Figma implement, figma-implement

**Section**:
A page-level block from Figma — hero, footer, work grid, etc. Implemented as one file under `components/sections/`.
_Avoid_: Page, block, module

**Component**:
A smaller, reusable UI piece used inside or across sections. Lives under `components/ui/`.
_Avoid_: Widget, element, atom

**Button**:
The shared call-to-action control — `primary` (filled) or `secondary` (outlined). Renders as a link when enabled; as a disabled `<button>` when not. Icons are passed via the `icon` prop. Width and layout are controlled by the parent via `className`.
_Avoid_: CTA, link button, action

**Icon**:
An SVG from Figma, saved as a React component under `components/ui/icons/`, with fills set to `currentColor` so color comes from Tailwind classes.
_Avoid_: SVG file, glyph

**Image**:
A raster asset from Figma (PNG, WebP, JPG), saved under `public/images/`.
_Avoid_: Photo, graphic, media

**Viewport**:
The two design targets from Figma — mobile (narrow frame) and desktop (wide frame). No tablet or in-between breakpoints are designed; code bridges the gap predictably between them.
_Avoid_: Breakpoint, screen size

**Mobile container**:
On viewports below `lg`, section content is wrapped in a centered container capped at `max-w-xl` (576px — closest Tailwind value under 600px).
_Avoid_: Mobile wrapper, phone layout

**Section shell**:
A section's outer wrapper — often full-width for backgrounds or imagery, with an inner centered container constraining text and interactive content. No site-wide desktop max-width; each section decides its own bleed vs. constraint.
_Avoid_: Section wrapper, layout container

**Style token**:
A repeated pure-visual class pattern (typography, color, spacing on a single element). Abstracted via `@apply` in `globals.css` when it appears more than twice.
_Avoid_: Utility class, CSS class

**UI block**:
A repeated markup pattern with structure and children (card, nav item, tag). Abstracted as a React component under `components/ui/` when it appears more than twice.
_Avoid_: Partial, template, fragment

**Color token**:
A named color from the theme (`gray-*`, `accent-*`, etc.) defined in `globals.css`. Figma colors map to an existing token when close; if none fits, a new token is added to `globals.css` rather than using arbitrary hex in class names.
_Avoid_: Theme color, CSS variable, swatch

**Type token**:
A repeated typography pattern (size, weight, tracking on a single element). Snapped to Tailwind's type scale; abstracted via `@apply` in `globals.css` when it appears more than twice.
_Avoid_: Text style, font class, typography utility
