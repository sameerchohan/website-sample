# Roof Cleaning & Power Washing Website Template

A sample marketing website for a fictional roof cleaning, power washing, and pressure washing company (Katy/Houston,
TX area). **No real business, owner, phone number, or contact info** — every identifying detail lives in one file
([`frontend/src/lib/siteConfig.ts`](frontend/src/lib/siteConfig.ts)) so this can be reskinned for a real client in
minutes. Built as a monorepo with a Next.js frontend and an Express API backend, structured so it's straightforward
to point at a real domain and deploy to AWS.

## Stack

| | |
|---|---|
| **Frontend** | Next.js 16 (App Router), TypeScript, Tailwind CSS v4 |
| **Backend** | Express 5, TypeScript, Zod validation |
| **Local orchestration** | npm workspaces + `concurrently`, optional Docker Compose |

Site content (services, service areas, FAQs, certifications, etc.) lives in
[`frontend/src/lib/siteConfig.ts`](frontend/src/lib/siteConfig.ts) and
[`frontend/src/lib/content/`](frontend/src/lib/content/) — the single source of truth for reskinning this per client.

## Why this stack

- **Next.js App Router** — every marketing page prerenders to fully static HTML at build time (confirmed via
  `npm run build`), which is what you want for a local-service SEO site: fast TTFB, works great behind a CDN, and
  every route gets its own `<title>`/meta description via the Metadata API.
- **Decoupled Express API** — the contact form doesn't depend on the frontend's hosting model. It can move to
  AWS Lambda (API Gateway), ECS/Fargate, or a plain EC2 box without touching the frontend, and CORS is already
  configured for a cross-origin setup if you ever split the domains.
- **Next.js rewrite proxy** (`frontend/next.config.ts`) — in dev and in production, the browser only ever talks to
  `/api/*` on the frontend's own origin. Next.js forwards that to `BACKEND_URL` server-side, so there's no CORS
  configuration needed in the browser and no API URL hardcoded into client JS.

## Getting started

Requires Node.js 20+.

```bash
npm install          # installs both workspaces from the repo root
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
npm run dev           # runs frontend (:3000) and backend (:4000) together
```

Or run them separately:

```bash
npm run dev:frontend   # http://localhost:3000
npm run dev:backend    # http://localhost:4000
```

Other useful commands (run from the repo root, or inside `frontend/` / `backend/`):

```bash
npm run lint        # frontend ESLint
npm run typecheck   # tsc --noEmit, both workspaces
npm run build        # production build, both workspaces
```

### Docker

Dockerfiles exist for both services (`frontend/Dockerfile`, `backend/Dockerfile`) using multi-stage builds — the
frontend produces a Next.js `standalone` output, the backend a compiled `dist/`. Try it locally with:

```bash
docker compose up --build
```

> **Note:** the Docker build wasn't runnable in the environment this was built in (no Docker daemon available), so
> the Dockerfiles are reviewed-correct but not build-verified end-to-end. Run `docker compose up --build` once and
> fix forward if anything doesn't match your local Docker version.

## Project structure

```
frontend/
  src/app/               Next.js App Router pages (one folder per route)
  src/components/         Shared UI (Header, Footer, ContactForm, etc.)
  src/lib/siteConfig.ts   Business info, NAP, phone, socials, certifications — single source of truth
  src/lib/content/        Service areas, FAQ content, gallery categories
  src/app/sitemap.ts       Generates /sitemap.xml
  src/app/robots.ts        Generates /robots.txt

backend/
  src/routes/contact.ts    POST /api/contact — validated, honeypot spam protection, rate-limited
  src/routes/newsletter.ts POST /api/newsletter
  src/routes/health.ts     GET /api/health
  src/lib/notify.ts        Notification abstraction (console log today; swap in SES/SMTP later)
  src/lib/submissionStore.ts  In-memory store (dev only — see "Before going live" below)
```

## SEO decisions worth knowing about

- **Consolidated Service Areas page** instead of dozens of near-duplicate city/subdivision pages. Older sites in
  this industry often have a separate page per city, county, and subdivision (dozens of them, repeated per service)
  with nearly identical text — that's a "thin/duplicate content" pattern search engines have penalized for years.
  All of that same geographic coverage is instead on one well-structured
  [`/service-areas`](frontend/src/app/service-areas/page.tsx) page plus an `areaServed` list in the
  `HomeAndConstructionBusiness` JSON-LD in the root layout. If you specifically want standalone landing pages for a
  few high-value cities later (e.g. a dedicated `/roof-cleaning/katy-tx` page with genuinely unique content), that
  can be added deliberately rather than templated 60+ times.
- **Structured data**: `HomeAndConstructionBusiness` (root layout), `FAQPage` (FAQ + service pages), and
  `BreadcrumbList` (every interior page) are all wired up and validated against real page content.
- **Metadata**: every route has a unique `<title>`/description via the Metadata API; canonical URLs are set;
  `sitemap.xml` and `robots.txt` are generated from the same route list.

## Reusing this for a real client

Every piece of business identity lives in [`frontend/src/lib/siteConfig.ts`](frontend/src/lib/siteConfig.ts) —
company name, owner name/title/quote, phone, email, socials, review profile links, certifications. All of it is
currently fake/blank sample data for a fictional company. To reskin for a real client:

- [ ] **Business identity** — name, legal name, tagline, founded year, description in `siteConfig.ts`
- [ ] **Owner info** — name, title, credential, quote, and `owner.photo` (leave `""` for the built-in placeholder
      avatar, or point it at a real photo in `frontend/public/images/owner/`)
- [ ] **Contact info** — phone, email, address in `siteConfig.ts`
- [ ] **Social & review links** — `social` and `reviewProfiles` in `siteConfig.ts` are blank by design; components
      only render a link when a URL is present, so filling these in is additive
- [ ] **Portfolio content** — `frontend/src/lib/content/gallery.ts` still has sample before/after photos and video
      IDs from a real reference business (flagged with `TODO (sample data)` comments in that file); swap for the
      real client's own project photos and YouTube videos
- [ ] **Service areas** — `frontend/src/lib/content/serviceAreas.ts` (cities/counties/subdivisions)
- [ ] **The production domain**, set via `NEXT_PUBLIC_SITE_URL`
- [ ] **A real favicon/logo** — `frontend/src/app/favicon.ico` is still the Next.js default

## Path to production on AWS

Nothing here is locked into a specific host — a few reasonable options once you're ready:

1. **Frontend**: since every page prerenders to static HTML/JSON (confirmed via `next build`), the simplest path is
   **S3 + CloudFront** for the static assets, or **AWS Amplify Hosting** if you want built-in CI/CD from GitHub. If
   you later add anything dynamic (e.g. personalized content), the existing `output: "standalone"` Docker build
   drops straight into **App Runner** or **ECS/Fargate** instead.
2. **Backend**: the Express app is a plain Node server, so it maps cleanly onto **ECS/Fargate** or **App Runner**
   behind an ALB. It could also be adapted to **Lambda + API Gateway** (e.g. via `@vendia/serverless-express`) if
   you want to go fully serverless — the route handlers themselves wouldn't need to change.
3. **Contact form email**: `backend/src/lib/notify.ts` is a single choke point for outbound notifications. Today
   `EMAIL_PROVIDER=none` just logs submissions; flip it to `ses` and wire in `@aws-sdk/client-sesv2` once you have
   a verified SES domain, and every form on the site starts emailing the business without any other code changes.
4. **Submission storage**: `backend/src/lib/submissionStore.ts` is in-memory (submissions vanish on restart) — swap
   it for DynamoDB or RDS before relying on it for real leads.
5. **Domain/DNS**: point Route 53 at CloudFront (frontend) and the ALB/API Gateway (backend), or put both behind a
   single CloudFront distribution with a `/api/*` origin behavior if you want one domain end-to-end.

## Branching & CI/CD

`main` is production, `dev` is the integration branch, and day-to-day work happens on short-lived `feature/*` /
`fix/*` branches cut from `dev`. PRs target `dev`; `dev` periodically gets PR'd into `main` to ship. Full details,
including the one-time GitHub branch protection setup, are in [CONTRIBUTING.md](CONTRIBUTING.md).

CI (`.github/workflows/ci.yml`) runs lint, typecheck, and build for both `frontend` and `backend` on every push and
PR to `main` or `dev`.

## GitHub repo

Remote is set to `https://github.com/sameerchohan/website-sample.git` and everything is committed locally, but the
push is currently rejected: `refusing to allow a Personal Access Token to create or update workflow
.github/workflows/ci.yml without workflow scope`. Add the `workflow` scope to the token/credential being used
(classic PAT: https://github.com/settings/tokens → edit → check "workflow"), then push — no other changes needed.
