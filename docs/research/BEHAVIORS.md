# BEHAVIORS.md — Creght "Design Love Things" clone

Smooth scroll: **Lenis** is active (`html.lenis` class). Install `lenis` (or `@studio-freight/lenis`) and wrap the page. Default easing, ~1.0–1.2 duration feel.

Custom cursor: site has a custom cursor system (`.creght-cursor-item`, `_cursor_*`). A small dot/ring follows the mouse, scales on hover over interactive elements. Optional polish — implement a simple follower dot + ring.

## Global header (persistent, fixed, top)
- Always visible across all sections. Three zones:
  - **Left:** diamond logo glyph (stacked diamonds) + "Creght" wordmark (Montserrat, bold, ~22px)
  - **Center:** current section label + index, e.g. "Who we are  __001." with a small circled down-arrow. Footer shows "Call / Email / TIKTOK" links instead.
  - **Right:** a "+" plus/crosshair icon (thin strokes).
- **Color flip:** text/icons are WHITE over dark sections, BLACK over white sections. Implement with `mix-blend-mode: difference` on white-colored header content (white⊕dark=white, white⊕white=black). This auto-inverts and matches the live site exactly.
- Center label updates per section as it scrolls into view (IntersectionObserver on each section → set label).
- Height ~50px band, padded ~24-40px horizontally.

## Hero (section 01) — static + entrance
- Full-viewport. Background: portrait photo of a person with an orange→pink gradient horizontal light streak across the middle.
- Huge headline "DESIGN LOVE THINGS" in white, stacked on 3 lines, very large (clamp ~8–11vw), bold, slightly condensed; "THINGS" partially overlaps the light streak (the streak sits above/through the text — layered).
- Top sub-row (within hero, below the global header): center "Reasonating Reality / A full service marketing agency", right "Based in CHENGDU / CST. 2023".
- Bottom-left: "Only. / From us to you. / Always responsive." (small, white).
- Bottom-center small line: "Led by visionary founders Bysir and Merry".
- Bottom strip: "It's a lifestyle, an experience, a story. At CREGHT" + a "1 / 2" slide counter (hero is a 2-slide carousel; clone slide 1, counter static "1 / 2" is fine).
- Entrance: headline words fade/slide up on load.

## Who we are (section 02) — scroll reveal, DARK
- bg ~ `rgb(38,38,38)` / near-black `#262626`. White text.
- Centered large statement, mixes weights: "WE PROVIDE STRATEGY-FOCUSED AND VISUALLY ENGAGING SOLUTIONS," (lighter weight) + "TAILORED TO YOUR AUDIENCE, YOUR VISION, AND YOUR LEGACY." (bold). ~48-64px.
- Small note lower-right-of-center: "We are here to turn your visions into reality." (bold, small).
- Reveal: statement fades/slides up when section enters viewport (IntersectionObserver).

## Features pill cloud (section 03) — scroll-driven assembly, DARK
- Tall section (~2700px live; compress to ~1 tall viewport for clone). bg dark `#1c1f23`-ish.
- A centered CLOUD of outlined pill labels (rounded-full, 1px border ~rgba(255,255,255,.4), transparent fill, white text ~32-40px, generous padding). Rows center-aligned, wrapping:
  - High Conversion · Strategy focused · Mobile First
  - Improve Business Metrics · Animation and 3D
  - Design review · Logo & Branding
  - Social Media Management · Full Production
  - Launch New Product · Visually Rich · Website
  - Graphic Design · Reels for Instagram · Strategy-Driven
  - and moooooore  (dimmed, ~opacity .5)
- **INTERACTION:** each pill fades in from blur + slight offset as the section scrolls into view, staggered. Implement as IntersectionObserver-triggered stagger (blur(8px)+opacity0+translateY → clear), per-pill delay.

## Preview / Journeys intro (section 04) — scroll reveal, WHITE→DARK panel
- Background WHITE. A large dark rounded panel expands to fill most of the viewport.
- Inside the dark panel: light heading "NEXT, LET'S TAKE A LOOK AT SOME JOURNEYS WE ARE HONORED TO BE IN" (white, ~56-72px, left/center), revealed word-by-word.
- Small dim line lower: "We helped our clients by delivering strategy-focused and visually engaging solutions."
- **INTERACTION (live):** scroll-scrubbed panel scale-up + word reveal. **Clone approach:** on enter-view, animate the dark panel from a smaller rounded rect to near-full-viewport, fade in the heading words with stagger. Acceptable simplification of the scrub.

## Projects showcase (section 05) — scroll-pinned full-screen sequence, mixed
- Opens with a brief COLLAGE grid (3-col) of small B&W/architecture images, then transitions to per-project full-screen showcases.
- 5 projects, each a full-viewport panel with: full-bleed background image, GIANT project name (white, left, ~7-10vw), a service list (small, white, stacked, right-of-center), a date, "View Project" link, and pagination dots (●○○○○) bottom-center with a date label bottom-left.
- Projects (name → services → date → image):
  1. **SPACELAB** — E-Commerce · Creative Website Architecture · UX/UI Design · Back-end Development · WebGL Animation · Leaderboard Platform — 12.02.2024 — img: `futuristic_science_fiction_corridor.jpeg`
  2. **MERRY** — Brand Strategy · Brand Identity · Website Development · Social Media Design & Reels — 09.02.2024 — img: `serenity_in_soft_knit.jpeg`
  3. **BYSIRTEAM** — Creative Idea · Brand Identity · UX/UI Design · 3D Render Development · Social Media Design & Reels — 12.02.2024 — img: `black_and_white_photo_of_professionals_working_indoors.jpeg`
  4. **EMILY** — UX/UI Design · Website Development · Personal Brand — 09.02.2024 — img: `pexels_skylake_27574694.jpg`
  5. **YODEZEAL** — Design Review · Creative Strategy · UX/UI Design · Website Development — 12.02.2024 — img: `modern_desert_architecture.jpeg`
- **INTERACTION:** live site pins and scrubs through projects. **Clone approach:** stack 5 full-viewport `position: sticky` panels (or scroll-snap) so each holds while the next slides over; name + details fade/slide in per panel. Pagination dots reflect active index.

## Services (section 06) — scroll reveal, WHITE
- bg WHITE, black text. 4 columns separated by thin vertical divider lines (full-height, ~1px `#000`/light).
- Each column: a small circled letter (A/B/C/D, thin ring) above a service name (bold, ~36-44px), placed at STAGGERED vertical heights (A low, B lower, C mid, D lowest-right).
  - A — Branding Package · B — Content Creation · C — Digital Marketing · D — Growth PR and Events
- Header center label: "We are here for you if you are interested in __003."
- Reveal: columns/items fade-up on enter.

## CTA (section 07) — DARK
- bg dark/black. Top: huge light heading "LET'S BUILD SOMETHING EXTRAORDINARY TOGETHER." (~64-88px, thin weight, white, two lines).
- Below center: a vinyl-record style **rotating disc** (black circle). Center text "Look who just found me" (bold white). Arched text along top edge "Today is better than yesterday". Concentric curved text labels along lower-left with number gridlines (100,200,300,500,700,900):
  - streamline Workflow Processes · Launch New Products · Improve Key Business Metrics · Achieve Awards & Recognitions · Boost Onlien Presence and Create Unforgettable Brand Experience
- **INTERACTION:** disc rotates slowly (continuous CSS `animation: spin`), and/or rotation tied to scroll. Clone: continuous slow rotation. Build curved text with SVG `<textPath>` on circles.

## How we do this (section 08) — scroll reveal, WHITE
- Mirror of section 02 but inverted (white bg, black text).
- Statement: "WE BLEND STRATEGY, CREATIVITY, AND INNOVATION" (lighter) + "TO POSITION YOUR BRAND AT THE FOREFRONT OF YOUR INDUSTRY" (bold). ~48-64px centered.
- Small note lower-center-right: "Been delivering exceptional branding, memorable content, compelling storytelling, high conversion, and transformative growth. Elevating brands since 2020." (bold, small).
- Header center label: "How we do this here, together __004."

## Footer (section 09) — WHITE
- Top row links: "Call" (left, underlined), "Email" (center, underlined), "TIKTOK" (right, underlined).
- Giant "Creght" wordmark centered (black, very large ~120-160px, Montserrat bold).
- Centered B&W fashion portrait image (rounded corners) ~ `monochromatic_fashion_portrait.jpeg`.
- Below image, centered: "Visualize a path where your time and money are not just spent, but invested." (bold small).
- "技术支持：Creght" tiny support line at very bottom (keep or drop — keep small).

## Hover states
- Pills: subtle border/opacity change on hover.
- "View Project", footer links (Call/Email/TIKTOK): underline already present; cursor pointer; slight opacity on hover.
- Custom cursor scales over links.

## Responsive (1440 / 768 / 390)
- Desktop multi-column → mobile single column / stacked.
- Hero headline shrinks but stays huge (vw-based).
- Features pills wrap into more rows, smaller.
- Services 4 columns → stacked vertical list on mobile (dividers become horizontal or removed).
- Projects remain full-screen; name font scales down; service list moves under name.
- Header center label hidden on mobile (`hide-mobile` class exists on live site for top sub-row).
