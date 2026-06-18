# PAGE_TOPOLOGY.md — Creght "Design Love Things"

Single long-scroll landing page. Smooth scroll via Lenis. Total live height ~16300px @1440.
Global fixed header overlays everything (mix-blend-difference color flip). Custom cursor overlays.

## Page layout
- `<body>` → one scroll container. Lenis wraps `<html>`/`<body>`.
- Fixed header (z high), fixed custom cursor (z highest).
- Sections stack vertically in flow order. Background alternates dark/light:

| # | Component | bg | scrollY (live) | Interaction |
|---|-----------|----|----------------|-------------|
| Header | `SiteHeader` | transparent (blend) | fixed | label updates per section |
| 01 | `HeroSection` | photo + gradient | 0 | entrance fade-up |
| 02 | `WhoWeAreSection` | dark #262626 | 1044 | scroll reveal |
| 03 | `FeaturesPills` | dark #1c1f23 | 1794 | scroll-staggered blur-in cloud |
| 04 | `PreviewIntro` | white→dark panel | 4494 | expanding panel + word reveal |
| 05 | `ProjectsShowcase` | full-bleed imgs | 7194 | scroll-pinned 5-panel sequence |
| 06 | `ServicesSection` | white | 12594 | columns reveal, vertical dividers |
| 07 | `CtaSection` | dark/black | 13583 | rotating vinyl disc |
| 08 | `HowWeDoSection` | white | 14483 | scroll reveal (inverted of 02) |
| 09 | `SiteFooter` | white | 15383 | static + link hovers |

## Assembly order in page.tsx
SiteHeader (fixed) → Hero → WhoWeAre → FeaturesPills → PreviewIntro → ProjectsShowcase → ServicesSection → CtaSection → HowWeDoSection → SiteFooter → CustomCursor (fixed).

## Fonts
- **Montserrat** (Google, weights 400–700): headings, wordmark, pills, big display.
- **Inter** (sans fallback stack): body / small text. Live body computed `Inter, system-ui, ...`.

## Colors
- White `#ffffff`, near-white `#f9f8f8` / `#fffffb`.
- Dark text/bg black `#000`, panel darks `#0b0a0a`, `#1c1f23`, `#262626`.
- Muted gray `#999`, `rgba(28,31,35,0.8)`.
- Brand accent blue (from weave vars) `#3370ff` (used sparingly / not prominent on this page).
- Hero gradient streak: orange `#ff7a3c`-ish → pink/red `#ff3d6e`-ish (extract from hero image; the streak is part of the photo asset).

## Dependencies / libs to install
- `lenis` (smooth scroll)
- (animations via CSS + IntersectionObserver; no GSAP required)

## Notes / out of scope
- CMS promo badge ("由 Creght 制作" / weave-adv) — EXCLUDE.
- Hero is a 2-slide carousel live; clone slide 1 only, keep "1 / 2" counter static.
- Scroll-scrubbed timings approximated with enter-view transitions.
