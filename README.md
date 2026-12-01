# ValidMVPs

Marketing site for [ValidMVPs](https://www.validmvps.studio) — a fast-execution studio that turns founder ideas and vibe-coded prototypes (Lovable, Replit, Bolt) into production-ready, investor-ready MVPs.

## Stack

- [Astro 6](https://astro.build) with file-based routing
- Tailwind CSS 4
- Vercel adapter (`@astrojs/vercel`)
- MongoDB for gated-guide email capture

## Project structure

```text
/
├── public/                 # Static assets (favicon, images, IndexNow key)
├── src/
│   ├── components/         # Shared UI (Navbar, Hero, Services, Footer, …)
│   ├── content/blog/       # Markdown posts rendered via /blog/[...slug]
│   ├── data/posts.ts       # Blog index metadata
│   ├── layouts/Layout.astro
│   ├── pages/              # Routes (services, geo pages, blog, API)
│   └── styles/global.css
├── astro.config.mjs
└── package.json
```

## Commands

| Command | Action |
| :------ | :----- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Production build + IndexNow ping |
| `npm run build:dev` | Production build only |
| `npm run preview` | Preview the production build |

## Environment

Copy any local secrets into `.env`. The contact-guide API expects:

```
MONGODB_URI=
```

## Deploy

Pushes to Vercel. Site URL: `https://www.validmvps.studio` (trailing slashes required).
