# Krisha Tech Website & Business Profile Health Audit — Design Plan

Applied guidance: `SKILL.md` (`frontend-design`) and Modern Web Guidance.

## Token System & Architecture

- **Brand Identity**: **Krisha Tech** (two words, no trailing period) and **Krisha Tech DRM**.
- **Optical Crystal Glassmorphism**:
  - Single composited `backdrop-filter` placed strictly on `.site-header::before` (preventing `.site-header` from creating a fixed-position containing block that clips mobile navigation drawers) and on `<dialog>::backdrop`.
  - Cards and panels use zero-lag optical glass gradients (`linear-gradient(160deg, rgba(255,255,255,0.96), rgba(255,255,255,0.82), rgba(242,248,255,0.92))`), specular `1.5px` inner white top highlights, and crisp keyline elevation shadows over soft radial light pools — eliminating GPU scroll stutter from stacked `backdrop-filter` layers and `background-attachment: fixed`.
- **Instant Navigation & Smooth Scrolling**:
  - In-memory page router in `js/main.js` pre-warms all core navigation pages during browser idle time and on `pointerenter`/`touchstart`, swapping `<main>` instantaneously (`0ms` white-flash-free switching) with full browser history (`pushState`/`popstate`) and progressive fallback.
  - Speculation Rules with `"eagerness": "immediate"` prefetching for primary routes.
- **Business Profile Health Audit (`/drm/`)**:
  - Clean single-card audit form with `Business category`, `Official website on Maps`, `Reviews replied (Yes/No)`, and `Photos updated (Yes/No)` dropdowns, hardcoded `Business Profile Health Check` report subtitle, and two focused actions: **View** (displays the exact rendered 2x Retina PNG inside a `<dialog>` modal) and **Download** (downloads the high-resolution PNG branded with **Krisha Tech DRM**).
