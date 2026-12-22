# منصور القابضة · Arabic corporate homepage

I recreated the [Mansour Holding homepage](https://mansour.takaml.sa/) as a frontend study in Next.js. I wanted to work through the details of an Arabic timeline, a full-screen mobile menu and a long page with several moving sections.

The linked website is the design reference. This repository is an independent implementation of the homepage. Some navigation and social links are placeholders.

## Three places to start

1. [History timeline](components/sections/Timeline.jsx) — follow how the year buttons and previous and next controls move through the company history. Try selecting a year near either end.
2. [Mobile navigation](components/layout/MobileMenu.jsx) — open the menu at a narrow width and press Escape. The drawer uses Arabic control labels and Framer Motion transitions.
3. [Statistics](components/sections/StatsBar.jsx) — the [counter hook](hooks/useCountUp.js) starts the animation when the statistic enters the viewport and handles decimal targets.

## Layout and typography

The [root layout](app/layout.js) sets `lang="ar"` and `dir="rtl"` and loads Cairo for Arabic and Latin text. [The page](app/page.js) composes the sections. Most layout and motion styles live in [globals.css](app/globals.css), alongside Tailwind utilities in the components.

I used Next.js 16 with React 19 and chose a static export because this page has no server-side data requirements.

## Run locally

Use Node.js 24 and npm. The first build needs internet access for the Cairo font.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production export, run

```sh
npm run lint
npm run build
```

[Next configuration](next.config.mjs) writes the static site to `out/`. Serve that directory with a static web server.

## Checks before sharing a preview

- Compare the menu and section spacing on a phone and a desktop.
- Check year selection in both directions and the first and last timeline entries.
- Confirm image, video and font assets load from the exported site.
- Review placeholder destinations and asset permissions before hosting a public demo.

The original branding and media belong to their respective owners.
