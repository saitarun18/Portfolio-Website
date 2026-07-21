# 🚀 Deployment Guide — Personal GitHub → Live Site

This guide takes you from the code on this machine to a **live, deployed site** using
**your personal GitHub account** and a GitHub-connected host (Vercel recommended).

> ⚠️ **Use your personal accounts only.** Do not push this to any corporate/enterprise
> GitHub org or deploy with corporate tooling. This is a personal portfolio.

---

## 📋 Prerequisites

- A **personal GitHub account** (github.com)
- A free **Vercel** account (sign in *with your personal GitHub*) — or Netlify
- Git installed (already used to make the first commit)

---

## Step 0 — Fix the commit author (recommended)

The initial commit may have been made with a work email. Point it at your **personal**
identity before pushing publicly:

```bash
cd /Users/sparasa/portfolio

git config user.name  "Your Name"
git config user.email "your-personal@email.com"   # the email on your GitHub account

# Rewrite the existing commit to use the personal identity
git commit --amend --reset-author --no-edit
```

---

## Step 1 — Personalize your content (placeholders)

The site builds and runs with dummy data, but replace these before sharing.
**See the full [Placeholder Checklist](#-placeholder-checklist) at the bottom.**

Minimum to feel "yours": edit `src/config/site.ts` (name, role, email, socials).

Commit your edits:

```bash
git add -A
git commit -m "chore: personalize content"
```

---

## Step 2 — Create a personal GitHub repository

### Option A — Web UI (safest on a work machine)

1. Go to **https://github.com/new** (signed in as your personal account).
2. Repository name: e.g. `portfolio` or `dev-ecosystem`.
3. Visibility: **Public** (or Private).
4. **Do NOT** initialize with README/.gitignore/license — this repo already has them.
5. Click **Create repository** and copy the repo URL.

### Option B — GitHub CLI

> `gh` is installed here but may be logged into a corporate GitHub. **Verify first:**
>
> ```bash
> gh auth status          # confirm it shows github.com and YOUR personal username
> ```
>
> If it points anywhere else, use Option A, or run `gh auth login` targeting
> **github.com** with your personal account in a separate terminal.

```bash
cd /Users/sparasa/portfolio
gh repo create portfolio --public --source=. --remote=origin --push
```

If you used Option B with `--push`, **skip Step 3** (it already pushed).

---

## Step 3 — Push your code

Choose **HTTPS** (uses a Personal Access Token) or **SSH** (uses an SSH key).

### HTTPS

```bash
cd /Users/sparasa/portfolio
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

When prompted for a password, paste a **Personal Access Token**
(create one at https://github.com/settings/tokens → "repo" scope).

### SSH

```bash
cd /Users/sparasa/portfolio
git remote add origin git@github.com:<your-username>/<your-repo>.git
git push -u origin main
```

Requires an SSH key on your account: https://github.com/settings/keys

Verify:

```bash
git remote -v
git log --oneline -1
```

---

## Step 4 — Deploy from GitHub

### ✅ Option A — Vercel (recommended for Next.js)

Vercel natively supports everything this app uses (SSR, API routes, dynamic OG image, ISR).

1. Go to **https://vercel.com/new** and sign in **with your personal GitHub**.
2. **Import** your repository.
3. Framework preset: **Next.js** (auto-detected). Leave defaults — `vercel.json`
   already sets the build command (`prisma generate && next build`) and security headers.
4. (Optional) Add environment variables — see [Step 5](#step-5--environment-variables).
5. Click **Deploy**. You'll get a live `*.vercel.app` URL in ~1–2 minutes.

Every future `git push` to `main` auto-deploys. PRs get preview URLs.

> After the first deploy, set `NEXT_PUBLIC_SITE_URL` to your real Vercel URL and redeploy
> so SEO/OG tags use the correct absolute URLs.

### Option B — Netlify

1. https://app.netlify.com → **Add new site → Import an existing project** → GitHub.
2. Build command: `npm run build` · Publish directory: `.next`.
3. Install the **@netlify/plugin-nextjs** (Netlify usually auto-adds it).
4. Add env vars, then **Deploy**.

### ⚠️ Not recommended — GitHub Pages

GitHub Pages only serves **static** files. This app uses server features (API routes,
dynamic OG image, ISR). To use Pages you'd have to set `output: "export"` in
`next.config.ts` and **remove the backend/API routes and dynamic OG image** — losing
core features. Prefer Vercel/Netlify.

---

## Step 5 — Environment variables

**All are optional** — the site runs fully on dummy data without any of them. Add them in
your host's dashboard (Vercel: Project → Settings → Environment Variables) only for the
live features you want. Full list in `.env.example`.

| Variable | Enables | Needed? |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Correct absolute URLs for SEO/OG | Recommended after 1st deploy |
| `NEXT_PUBLIC_GITHUB_USERNAME` | Live GitHub stats (`/api/github`) | Optional |
| `GITHUB_TOKEN` | Higher GitHub API rate limits | Optional |
| `NEXT_PUBLIC_LEETCODE_USERNAME` etc. | Coding-profile links | Optional |
| `DATABASE_URL` | Persist contact messages / analytics | Optional |
| `RESEND_API_KEY` + `CONTACT_TO_EMAIL` | Email delivery from contact form | Optional |
| `GOOGLE_SHEETS_WEBHOOK_URL` | Save contact submissions to a Google Sheet | Optional |
| `AUTH_SECRET` + `AUTH_URL` | Auth.js (scaffolded) | Optional |

> Never commit real secrets. `.env` is git-ignored; only `.env.example` (no secrets) is tracked.

---

## Step 5b — (Optional) Contact form → Google Sheets

Save every contact submission as a row in a Google Sheet — no API keys, no npm packages.
The Next.js route (`/api/contact`) POSTs each message to a Google Apps Script web app,
which appends it to your sheet.

1. Create a sheet at **[sheets.new](https://sheets.new)**. Rename the first tab to
   **Contacts** and add a header row: `Date | Name | Email | Subject | Message`.
2. In the sheet: **Extensions → Apps Script**. Replace any boilerplate with:

   ```javascript
   function doPost(e) {
     try {
       var ss = SpreadsheetApp.getActiveSpreadsheet();
       var sheet = ss.getSheetByName('Contacts') || ss.getSheets()[0];
       var d = JSON.parse(e.postData.contents);
       sheet.appendRow([d.date || new Date(), d.name, d.email, d.subject, d.message]);
       return ContentService
         .createTextOutput(JSON.stringify({ ok: true }))
         .setMimeType(ContentService.MimeType.JSON);
     } catch (err) {
       return ContentService
         .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
         .setMimeType(ContentService.MimeType.JSON);
     }
   }
   ```

3. **Deploy → New deployment → Type: Web app.** Set **Execute as: Me** and
   **Who has access: Anyone**. Deploy, authorize when prompted, and copy the
   **Web app URL** (ends in `/exec`).
4. Set it as `GOOGLE_SHEETS_WEBHOOK_URL`:
   - **Local:** add to `.env` → `GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/…/exec"`
   - **Vercel:** Project → Settings → Environment Variables → add the same key, then redeploy.

Submissions now append to the sheet in real time. Treat the `/exec` URL as a secret, and use a
**personal** Google account (not a corporate one) for a personal site.

---

## Step 6 — (Optional) Database

Only if you set `DATABASE_URL` (e.g. a free Neon/Supabase Postgres):

```bash
npx prisma migrate deploy   # apply schema to the hosted DB
npm run db:seed             # optional: seed sample rows
```

---

## ✅ Placeholder Checklist

Search the repo for `your-username`, `Your Name`, `example.com`, `yourhandle` to catch any stragglers.

### 1. Identity — `src/config/site.ts`
- `name` — "Your Name" → your full name
- `role` — your professional title
- `tagline`, `description` — your pitch
- `email` — `you@example.com`
- `location` — your city/remote
- `resumeUrl` — put a real PDF at `public/resume.pdf`
- `calendarUrl` — your Cal.com/Calendly link
- `authorTwitter` — `@yourhandle`
- `socialLinks` — github / linkedin / twitter / discord / email URLs (`your-username`)

### 2. Content data — `src/data/*.ts`
- `stats.ts` — years, projects, commits, repos, problems solved, certificates
- `projects.ts` — **6 projects**: title, description, stack, `repoUrl`/`demoUrl`, metrics, problem/solution/architecture
- `experience.ts` — **3 roles** (Vertex Labs / Nimbus / Bytewave) + **education** (school, degree, years)
- `skills.ts` — skill groups and proficiency levels
- `certifications.ts` — **4 certs**: title, issuer, `credentialId`, `verifyUrl`
- `coding-profiles.ts` — GitHub / LeetCode / CodeChef / HackerRank handles + stats
- `timeline.ts` — recent milestones
- `roadmap.ts` — learning goals
- `blog.ts` — **3 posts**: title, excerpt, content

### 3. Inline page data
- `src/app/achievements/page.tsx` — 6 achievements
- `src/app/research/page.tsx` — 3 research entries
- `src/app/open-source/page.tsx` — 4 repos (`your-username/...`)

### 4. Assets (in `public/`)
- `public/resume.pdf` — your résumé
- Project/blog cover images referenced in data (currently `/images/...` placeholders)

### 5. Environment (host dashboard — see Step 5)
- `NEXT_PUBLIC_SITE_URL` and any optional feature vars from `.env.example`

---

## 🔁 Everyday workflow after setup

```bash
# make edits, then:
git add -A
git commit -m "update: <what changed>"
git push          # auto-deploys on Vercel/Netlify
```
