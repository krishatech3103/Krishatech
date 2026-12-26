# Krishatech Website & DRM Audit Studio — Design Plan

Applied guidance: `SKILL.md` (`frontend-design`) and Modern Web Guidance.

## Pass 1 — Token System & Layout Concept

- **Audience**: Owners of hotels, lodges, yatri niwas stays, clinics, restaurants, retail showrooms, and local service businesses in Maharashtra & across India — plus Sandeep generating 1-page Google Maps audits on mobile or desktop.
- **Palette**:
  - Midnight Sapphire `#0b1e38` (hero & footer anchor)
  - Royal Indigo `#2721a8` (DRM Audit studio & report CTA accent)
  - Emerald Teal `#087d72` / `#0ea596` (primary service & WhatsApp actions)
  - Frosted Porcelain `#f4f8fc` + Translucent White `rgba(255, 255, 255, 0.72–0.88)` (glassmorphism planes over soft sapphire/mint light washes)
  - Report Amber `#c96a08` on `#fbfbe6` (strictly for rating/website attention states inside the audit report)
- **Typography**:
  - Zero-network system stack (`"Plus Jakarta Sans", "Trebuchet MS", system-ui, "Segoe UI", sans-serif`) for instant 0ms font rendering, sentence-case headings, `tabular-nums` for prices, ratings, and review counts.
- **Layout**:
  - Persistent frosted-glass header with 1-click `Profile Audit` pill (`/drm/`).
  - Asymmetric hero (`1.08fr 0.92fr`) with a frosted glass bezel framing the business-discovery map preview.
  - Dedicated `/drm/` studio: two-column workspace (`Controls & industry presets | Sticky 1-page live report sheet`) that exports a `1720px`-wide 2x Retina PNG via zero-dependency HTML5 Canvas 2D.

```
Header (Frosted Glass): Brand | Services | Google Maps & DRM | [Profile Audit] | Portfolio | About | Contact
/drm/ Studio:           Compact Hero -> [Left: Preset Chips + Business Inputs | Right: Live 1-Page Audit Sheet + PNG Export] -> DRM Plans
```

## Pass 2 — Critique & Revisions Against `SKILL.md`

1. **Codebase consistency fixes**: Removed leftover `"3D Demos"`, `"3D Menu"`, `"digital powerhouse"` sales filler, emoji card icons, and `'→'` link suffixes from `portfolio.html`, `about.html`, and `js/category-studio.js`. Added missing stylesheet rules for `.demo-notice`, `.mini-list`, `.legal-doc`, and `.legal-card`. Removed dead `js/webgl-3d.js` and `js/particles.js` files.
2. **Restrained, readable glassmorphism**: Kept translucent frosted panels above `7:1` text contrast, paired with `prefers-reduced-transparency` fallbacks and lighter mobile blur radius (`10px`) with `background-attachment: scroll` on viewports `<= 900px` to preserve smooth 60fps scrolling. Kept the inner 1-page Audit Report Sheet pure white (`#ffffff`) inside a frosted glass outer bezel so screen preview, print, and PNG export match the physical/WhatsApp report layout faithfully.
3. **Speed & instant navigation**: Compressed the navbar logo from `18.6 KB` PNG to `1.2 KB` WebP (`<picture>` with PNG fallback), enabled Cross-Document View Transitions (`140ms`), added Speculation Rules (`prefetch` + `prerender`) with a lightweight hover/touch prefetch fallback for non-Chromium browsers, removed bfcache-blocking `Cache-Control: no-store`, added Brotli/Gzip compression to `dev-server.js`, and applied `content-visibility: auto` to below-the-fold sections.
