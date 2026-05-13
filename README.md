# منصور القابضة — Corporate Homepage

A pixel-faithful recreation of the [Mansour Holding](https://mansour.takaml.sa/) corporate website. Built as a fully static, RTL Arabic single-page application.

---

## Tech Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, static export) |
| UI | React 19 |
| Styling | Tailwind CSS v3 + custom CSS (globals.css) |
| Animations | Framer Motion |
| Font | Cairo (Google Fonts — Arabic + Latin) |
| RTL | `tailwindcss-rtl` plugin, `dir="rtl"` on root |

---

## Project Structure

```
app/
  layout.js        # Root layout — Cairo font, RTL html tag, metadata
  page.js          # Page composition — section order
  globals.css      # All custom styles (no external CSS framework)

components/
  layout/
    Header.jsx     # Sticky navigation with scroll-aware styling
    Footer.jsx     # 3-column RTL footer — brand, links, contact
    MobileMenu.jsx # Fullscreen mobile drawer
  sections/
    HeroVideo.jsx       # Full-viewport MP4 background hero
    CompanyIntro.jsx    # Company overview with value grid
    GrowthSection.jsx   # Sustainable growth — dual image + marquee
    StatsBar.jsx        # Animated counters (50+ companies, 1.9B+ revenue)
    SectorsGrid.jsx     # 5 business sector cards
    Timeline.jsx        # Interactive history slider 1981→2025
    LeadershipWords.jsx # Chairman & CEO carousel
    MediaCenter.jsx     # Featured articles + news card slider
    BrandsMarquee.jsx   # Infinite logo marquee — subsidiary brands

hooks/
  useCountUp.js    # Intersection Observer + rAF counter animation

data/
  navigation.js    # Nav links and social links (used by Header, MobileMenu)

public/
  assets/          # All images, SVGs, icons, video organized by category
```

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Build

```bash
npm run build
```

Outputs a fully static site to `out/` — no server required. Deploy to any static host (Vercel, Netlify, S3, etc.).

---

## Key Design Decisions

- **RTL-first** — the entire layout is `direction: rtl`. All spacing uses logical properties (`padding-inline`, `margin-inline-start`) instead of left/right.
- **Single CSS file** — all styles live in `globals.css`. No CSS modules, no styled-components, no Tailwind for section-level layout (Tailwind is used only in layout components).
- **Arabic typography** — Cairo variable font with tatweel characters (`ـ`) preserved exactly as designed for decorative heading stretching.
- **Static export** — `output: 'export'` in `next.config.mjs` for zero-dependency deployment.
- **No router** — single page, all navigation uses `#anchor` links.

---

## Page Section Order

```
Header          sticky, z-index 995
HeroVideo       full viewport, MP4 background
CompanyIntro    ornament, heading, value grid, CTA
GrowthSection   sustainable growth split layout
StatsBar        3 animated stat counters
SectorsGrid     5 sector cards
Timeline        horizontal drag/click history slider
LeadershipWords Chairman + CEO message carousel
MediaCenter     featured articles + scrollable news cards
BrandsMarquee   infinite auto-scrolling logo strip
Footer          3-column contact + links + social
```
