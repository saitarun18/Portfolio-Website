# ⚡ Developer Ecosystem

An enterprise-grade **personal developer platform** — not just a portfolio, but a full
ecosystem: a marketing-quality home page, project explorer, coding-profile dashboard,
MDX-ready blog, timeline, roadmap, resume, and a graceful-degradation backend.

Built with a modern, premium dark + neon aesthetic inspired by GitHub, Linear, Vercel,
Stripe and Apple.

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=nextdotjs" />
  <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img alt="Prisma" src="https://img.shields.io/badge/Prisma-6-2D3748?style=for-the-badge&logo=prisma&logoColor=white" />
</p>

---

## ✨ Features

- **Premium design system** — Tailwind v4 `@theme`, custom neon-glow utilities, aurora background, glassmorphism, cursor-following spotlight cards.
- **Motion & interaction** — Framer Motion reveals, animated counters, typing text, tech marquee, Lenis smooth scroll, custom cursor, scroll progress.
- **⌘K Command Palette** — instant navigation (cmdk), keyboard-first UX.
- **~19 routes** — home, about, projects (+ dynamic detail pages), experience, skills, coding profiles, certifications, timeline, roadmap, blog (+ dynamic posts), research, achievements, open source, resume, contact, dashboard.
- **Coding-profile dashboard** — GitHub / LeetCode / CodeChef / HackerRank aggregation with a contribution heatmap.
- **Backend** — Prisma + PostgreSQL schema, contact API with Zod validation, GitHub & stats API routes. **Runs fine with no database** (graceful degradation).
- **SEO & PWA** — dynamic `sitemap.ts`, `robots.ts`, `manifest.ts`, dynamic OpenGraph image (`opengraph-image.tsx`), rich metadata.
- **DevOps** — multi-stage `Dockerfile` (standalone output), `docker-compose` (app + Postgres + Redis), GitHub Actions CI, `vercel.json`.

---

## 🧱 Tech Stack

| Layer         | Choice                                                        |
| ------------- | ------------------------------------------------------------ |
| Framework     | Next.js 15 (App Router, RSC, standalone output)              |
| UI            | React 19 + TypeScript 5                                       |
| Styling       | Tailwind CSS v4 (`@theme inline`, CSS variables)             |
| Motion        | Framer Motion, GSAP, Lenis                                    |
| 3D (ready)    | three / @react-three/fiber v9 / drei v10                     |
| Components    | Custom primitives, cmdk, sonner, lucide-react                |
| Backend       | Prisma ORM, PostgreSQL, Redis (optional)                     |
| Validation    | Zod                                                          |
| Tooling       | ESLint 9, Prettier, tsx                                       |

---

## 🚀 Quick Start

> **Requires Node ≥ 18.18 (Node 20 recommended).** A [Volta](https://volta.sh) pin
> to Node 20 is already committed in `package.json`.

```bash
# 1. Install dependencies (runs `prisma generate` automatically)
npm install

# 2. Copy environment variables (all optional for local dev)
cp .env.example .env

# 3. Start the dev server
npm run dev
```

Open **http://localhost:3000**. The site works immediately with rich dummy data — no
database required.

---

## 📜 Scripts

| Script                | Description                              |
| --------------------- | ---------------------------------------- |
| `npm run dev`         | Start the dev server                     |
| `npm run build`       | Production build                         |
| `npm run start`       | Serve the production build               |
| `npm run lint`        | ESLint                                   |
| `npm run typecheck`   | `tsc --noEmit`                           |
| `npm run format`      | Prettier write                           |
| `npm run db:seed`     | Seed the database                        |
| `npm run prisma:studio` | Open Prisma Studio                     |

---

## 🗂️ Project Structure

```
src/
├── app/                # App Router: pages, layouts, API routes, SEO & PWA files
│   ├── (routes)/       # about, projects, blog, dashboard, contact, …
│   ├── api/            # contact, github, stats
│   ├── layout.tsx      # root layout: fonts, metadata, providers, chrome
│   ├── opengraph-image.tsx  # dynamic OG image
│   ├── manifest.ts · robots.ts · sitemap.ts · icon.svg
├── components/
│   ├── ui/             # button, card/glow-card, badge, container, headings…
│   ├── layout/         # navbar, footer, theme provider/toggle
│   ├── sections/       # hero, stats, featured projects, marquee, CTA…
│   └── shared/         # command palette, custom cursor, heatmap, forms…
├── config/site.ts      # ⭐ single source of truth — edit this to rebrand
├── constants/          # navigation
├── data/               # all dummy content (projects, skills, blog, …)
├── lib/                # utils, db, validations
└── types/              # shared TypeScript types
prisma/                 # schema.prisma + seed.ts
```

---

## 🎨 Customization

1. **Identity** — edit `src/config/site.ts` (name, role, tagline, socials, availability).
2. **Content** — edit the typed files in `src/data/` (projects, skills, experience, blog…).
3. **Theme** — tweak the palette and neon utilities in `src/app/globals.css` (`@theme inline`).
4. **Navigation** — `src/constants/navigation.ts`.

Palette used:

| Token       | Hex       |
| ----------- | --------- |
| Primary     | `#2563EB` |
| Secondary   | `#38BDF8` |
| Accent      | `#8B5CF6` |
| Background  | `#020617` |
| Card        | `#0F172A` |

---

## 🗄️ Database (optional)

The app runs without a database. To enable persistence (contact messages, analytics):

```bash
# point DATABASE_URL at Postgres in .env, then:
npx prisma migrate dev --name init
npm run db:seed
```

Models: `User`, `Account`, `Session`, `Project`, `Post`, `Certification`,
`TimelineEvent`, `ContactMessage`, `PageView`.

---

## 🐳 Docker

```bash
# Full stack: Next.js + Postgres + Redis
docker compose up --build
```

The image uses Next.js **standalone** output for a small production runtime.

---

## ☁️ Deployment (Vercel)

1. Push to GitHub and import the repo into Vercel.
2. Add env vars from `.env.example` (all optional).
3. Deploy — `vercel.json` sets the build command and security headers.

CI (`.github/workflows/ci.yml`) runs lint → typecheck → build on every push/PR.

---

## 🧭 What's real vs. scaffolded

- ✅ **Fully built:** all pages/UI, design system, motion, command palette, SEO/PWA files, contact API with validation & graceful degradation, Prisma schema + seed, Docker/CI.
- 🧩 **Scaffolded (wire up as needed):** Auth.js (schema is ready), live coding-profile fetching (dashboard uses dummy data + a sample GitHub route), MDX blog pipeline (content lives in `src/data/blog.ts`), Redis caching, real analytics.

---

## 📄 License

MIT — make it yours.
