# Sai Tarun Parasa — Portfolio

**Software Engineer & Data Engineer** · Hyderabad, India

> 3 years building software, 2 years turning data into real-world products.

My personal developer platform — a marketing-quality home page, project explorer,
coding-profile dashboard, blog, timeline, resume and a graceful-degradation backend,
built with a premium dark + neon aesthetic.

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=nextdotjs" />
  <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" />
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/sai-tarun-parasa-b37164216/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
  <a href="https://github.com/saitarun18"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white" /></a>
  <a href="https://calendar.app.google/8R9NgkHmxcfx8b3R9"><img alt="Book a call" src="https://img.shields.io/badge/Book%20a%20call-Google%20Calendar-34A853?style=for-the-badge&logo=googlecalendar&logoColor=white" /></a>
  <a href="mailto:saitarunparasa096@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-Get%20in%20touch-EA4335?style=for-the-badge&logo=gmail&logoColor=white" /></a>
</p>

---

## 🔗 Links

- **Live demo:** _deploying to Vercel soon_ — run locally at `http://localhost:3000`
- **LinkedIn:** https://www.linkedin.com/in/sai-tarun-parasa-b37164216/
- **GitHub:** https://github.com/saitarun18
- **Book a 30-min call:** https://calendar.app.google/8R9NgkHmxcfx8b3R9

---

## ⭐ Featured Projects

### Appliance Scheduling Optimization · AI/ML · 2023
Metaheuristic scheduling for smart homes. Benchmarks **BPSO**, **Differential Evolution**
and **Harmonic Memory Search** to optimize residential appliance scheduling for cost,
comfort and load balancing — BPSO won with the best Peak-to-Average Ratio (**1.090**).
`Python` · `NumPy` · `BPSO` · `Differential Evolution` · `Harmonic Search`

### Automatic Speech Recognition System · AI/ML · 2023
Speaker-recognition system built on the **Kaldi** toolkit, extracting **i-vectors** and
**x-vectors** from the IMSV dataset and evaluating robustness via Equal Error Rate across
noise levels (x-vector EER **11.38%**).
`Kaldi` · `Python` · `Linux` · `i-vector` · `x-vector`

### React Weather App · Web · 2022
Full-stack weather app on the **OpenWeather API** with **JWT** authentication, saved
favorite locations, real-time conditions and a 7-day forecast.
`React` · `Node.js` · `Express` · `MongoDB` · `OpenWeather API`

> Full case studies (problem → solution → architecture) live in the **Projects** section of the site.

---

## ✨ Site Features

- **Premium design system** — Tailwind v4 `@theme`, neon-glow utilities, aurora background, glassmorphism, spotlight cards.
- **Motion & interaction** — Framer Motion reveals, animated counters, typing text, tech marquee, Lenis smooth scroll, custom cursor.
- **⌘K Command Palette** — instant keyboard-first navigation (cmdk).
- **Coding-profile dashboard** — GitHub / LeetCode / CodeChef / HackerRank aggregation with a contribution heatmap.
- **Contact form** — Zod-validated API that appends submissions to **Google Sheets** (plus optional email), with graceful degradation.
- **SEO & PWA** — dynamic `sitemap.ts`, `robots.ts`, `manifest.ts`, dynamic OpenGraph image, rich metadata.
- **DevOps** — multi-stage `Dockerfile` (standalone output), GitHub Actions CI, `vercel.json`.

---

## 🧱 Tech Stack

| Layer      | Choice                                            |
| ---------- | ------------------------------------------------- |
| Framework  | Next.js 15 (App Router, RSC, standalone output)   |
| UI         | React 19 + TypeScript 5                           |
| Styling    | Tailwind CSS v4 (`@theme inline`, CSS variables)  |
| Motion     | Framer Motion, GSAP, Lenis                        |
| Components | Custom primitives, cmdk, sonner, lucide-react     |
| Backend    | Next.js Route Handlers                            |
| Validation | Zod                                               |
| Tooling    | ESLint 9, Prettier                                |

---

## 🚀 Quick Start

> Requires **Node ≥ 18.18** (Node 20 recommended; a Volta pin is committed in `package.json`).

```bash
npm install
cp .env.example .env   # all vars optional for local dev
npm run dev
```

Open **http://localhost:3000**. The site runs immediately — no database required.

---

## 📜 Scripts

| Script              | Description                |
| ------------------- | ------------------------- |
| `npm run dev`       | Start the dev server      |
| `npm run build`     | Production build          |
| `npm run start`     | Serve the production build |
| `npm run lint`      | ESLint                    |
| `npm run typecheck` | `tsc --noEmit`            |
| `npm run format`    | Prettier write            |

---

## 🗂️ Project Structure

```
src/
├── app/            # App Router: pages, layouts, API routes, SEO & PWA files
│   ├── api/        # contact, github, stats
│   └── …           # about, projects, blog, dashboard, contact, resume, …
├── components/     # ui/, layout/, sections/, shared/
├── config/site.ts  # ⭐ single source of truth (name, role, socials, calendar)
├── data/           # typed content (projects, skills, experience, …)
├── lib/            # utils, validations
└── types/          # shared TypeScript types
```

---

## 🎨 Customization

1. **Identity** — `src/config/site.ts` (name, role, tagline, socials, availability, calendar link).
2. **Content** — the typed files in `src/data/` (projects, skills, experience…).
3. **Theme** — palette & neon utilities in `src/app/globals.css` (`@theme inline`).
4. **Navigation** — `src/constants/navigation.ts`.

---

## ☁️ Deployment (Vercel)

1. Import this repo into Vercel.
2. (Optional) add env vars — e.g. `GOOGLE_SHEETS_WEBHOOK_URL` for the contact form, `NEXT_PUBLIC_SITE_URL` for absolute URLs.
3. Deploy — `vercel.json` sets the build command and security headers.

CI (`.github/workflows/ci.yml`) runs lint → typecheck → build on every push/PR.

---

## 📬 Contact

- **Email:** saitarunparasa096@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/sai-tarun-parasa-b37164216/
- **Book a 30-min call:** https://calendar.app.google/8R9NgkHmxcfx8b3R9

---

<p align="center"><sub>Designed & developed by Sai Tarun Parasa · Built with Next.js 15</sub></p>
