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

## Media interaction

**Carousel**:
A horizontally scrollable sequence of slides — image galleries, case-study media rows, testimonial strips. Implemented with Swiper in client components (`"use client"`).
_Avoid_: Slider, slideshow, image slider

**Lightbox**:
A full-screen overlay for enlarging images and navigating between them in a gallery. Implemented with PhotoSwipe in client components (`"use client"`).
_Avoid_: Modal gallery, image popup, zoom overlay

**Swiper**:
The carousel library for all slide-based UI (`swiper` on npm). Import base styles from `swiper/css` and any module CSS (e.g. `swiper/css/navigation`, `swiper/css/pagination`) alongside the matching JS modules. Do not add alternate carousel libraries.
_Avoid_: React carousel, slick, embla

**PhotoSwipe**:
The lightbox library for all image zoom and gallery overlays (`photoswipe` on npm). Import `photoswipe/style.css` where the lightbox is initialised. Do not add alternate lightbox libraries.
_Avoid_: Fancybox, GLightbox, react-image-lightbox

## Case studies

**Case study**:
A long-form project write-up — one bespoke page per project, not a shared template. Each case study may reuse shared UI (`BentoTile`, `ImageLightboxGallery`, `Button`, etc.) but section composition and layout are decided per project.
_Avoid_: Case study template, project page template

**Case study route**:
A case study page lives at `app/work/<slug>/page.tsx` (e.g. `/work/catalina-geru`). Linked from the homepage Case Studies section via each card's `href`.
_Avoid_: `/case-studies/`, dynamic `[slug]` route

**Case study section**:
A block within a case study page — cover, problem, solution, etc. Implemented under `components/sections/<slug>/` (e.g. `catalina-geru/Cover.tsx`), not in the generic `components/sections/` root. Wired into that case study's page file only.
_Avoid_: Shared case study section, generic template section

**Case study assets**:
Raster images for a case study live under `public/images/<slug>/`, grouped by section (`cover/`, `problem/`, etc.). Each section that supports lightbox keeps display exports at the section root and full-resolution exports in a `full/` subfolder — same filenames in both.
_Avoid_: Flat `public/images/` dump, single-resolution export

**Cover section**:
The first visual block on a case study — often full-bleed imagery with no inner `max-w-*` container. May show different content at mobile vs desktop (e.g. fewer images on mobile, not just reflowed layout). Clickable images open the `full/` export in the lightbox.
_Avoid_: Case study header, banner section, intro imagery

**Hero section**:
The project overview block after the cover — logo, tags, title, overview copy, and project meta (role, timeframe, etc.). Distinct from Cover. Quick Jump follows immediately after.
_Avoid_: Intro section, project intro, case study intro

## Site chrome

**Top Nav**:
The sticky site-wide header — logo, in-page section links, and primary call-to-action on desktop; hamburger drawer on mobile. Lives in `layout.tsx` so every page shares it. Hides on scroll down and reappears on scroll up.
_Avoid_: Navbar, header, navigation bar

## Site identity

**Site title**:
The public name of the site: "Aida's Portfolio". The homepage page title is the site title alone.
_Avoid_: Aida Stan as the site name, Create Next App

**Page title**:
The title of an individual page. Inner pages are `{page name} | Aida's Portfolio`. Case studies keep a descriptive page name (e.g. "Catalina Geru Jewelry — Case Study") and do not suffix with "Aida Stan".
_Avoid_: Aida Stan suffix, dual branding in the title

**Site URL**:
The public address of the site: https://aidastan.design
_Avoid_: workers.dev, localhost as the public origin

**Favicon**:
The circular portrait of Aida used as the site icon in browser tabs and search results — the same mark as the Top Nav logo.
_Avoid_: default Next.js favicon, square uncropped photo
