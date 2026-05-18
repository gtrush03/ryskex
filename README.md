<div align="center">

# RYSKEX — Digital Risk Exchange

### Parametric risk transfer for institutional capital — *Veritas ex Machina*

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Live on Vercel](https://img.shields.io/badge/Live_on-Vercel-000000?logo=vercel&logoColor=white)](https://ryskex-v2.vercel.app)

</div>

![RYSKEX](.github/assets/banner.png)

## Overview

The institutional marketing website for **RYSKEX** — operator of the **Digital Risk Exchange (DREX)**, the structuring and execution layer for data-driven, parametric risk transfer. The platform connects captive structures, insurance and reinsurance markets, and institutional capital markets, settling parametric claims within a 48-hour SLA.

This repository contains the public-facing site: a single-page application built for an institutional audience, with a restrained design system, brand-graded AI imagery, and a cinematic intro — pitched in a Munich Re / Lloyd's register.

> **Live site** — **[ryskex-v2.vercel.app](https://ryskex-v2.vercel.app)**

## Features

- **Institutional design system** — a disciplined, token-driven visual language (`src/lib/tokens.ts`) with Geist and Geist Mono typography, built for an underwriting and capital-markets audience.
- **The DREX four-layer architecture** — the platform page presents the exchange across four layers: Risk Structuring, Data & Triggers, Risk Transfer, and the Capital Layer.
- **AI-generated, brand-graded imagery** — a curated set of generated visuals, colour-graded to a consistent brand palette.
- **Cinematic loading intro** — an animated `LoadingIntro` sequence on first load.
- **Motion throughout** — scroll-reveal sections, page transitions, and ornamental visuals powered by `framer-motion`.
- **Fully responsive** — rebuilt mobile-first, verified down to iPhone 8 viewports.
- **Five focused routes** — Home, Platform, How it works, About, and Contact, served as a single-page app.

## Screenshots

<div align="center">

**Home — desktop**

![RYSKEX home page](.github/assets/home-desktop.jpg)

**Platform — desktop**

![RYSKEX platform page](.github/assets/platform-desktop.jpg)

**Mobile**

<img src=".github/assets/mobile.jpg" alt="RYSKEX on mobile" width="320" />

</div>

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 |
| Language | TypeScript 5.7 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Animation | framer-motion 11 |
| Routing | react-router-dom 7 |
| Typography | Geist & Geist Mono (`@fontsource-variable`) |
| Hosting | Vercel |

## Project structure

```
ryskex-v2/
├── public/                 Static assets served as-is
├── src/
│   ├── pages/              Route components — Home, Platform, HowItWorks, About, Contact
│   ├── sections/           Page sections, grouped by route (home, platform, how-it-works, about, contact)
│   ├── components/         Shared UI — layout, brand elements, ornaments, visuals, primitives
│   ├── lib/                Content, design tokens, motion presets, asset maps
│   ├── assets/             Brand marks and generated, brand-graded imagery
│   ├── styles/             Global CSS
│   ├── App.tsx             Route definitions
│   └── main.tsx            Application entry point
├── index.html
├── vite.config.ts
└── package.json
```

All site copy lives in a single source of truth — `src/lib/content.ts` — so the page components stay presentational.

## Getting started

**Prerequisites:** Node.js 20+ and npm.

```bash
# Clone the repository
git clone https://github.com/<owner>/ryskex-v2.git
cd ryskex-v2

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The dev server runs on the default Vite port — visit the URL printed in the terminal (typically `http://localhost:5173`).

### Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production (`tsc -b && vite build`) |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run a type-only check (`tsc -b --noEmit`) |

## Deployment

The site is deployed on **[Vercel](https://vercel.com)**. Vercel runs `npm run build` and serves the static output from `dist/`. As a client-routed SPA, all paths are rewritten to `index.html` so deep links resolve correctly.

---

<div align="center">

**RYSKEX** — Digital Risk Exchange · *Veritas ex Machina*

</div>
