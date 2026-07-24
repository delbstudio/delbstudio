# PROJECT_INFO: DELB Studio

Welcome to **DELB Studio**, a premium creative-technology company website. The frontend is a Next.js (App Router, SSR/SSG) application; the backend is a TypeScript/Express API reserved for future use (forms, CMS, auth). This document is the **single source of truth** for project architecture, code conventions, development history, and ongoing tasks.

---

## 1. Project Overview

* **Project Name**: DELB Studio
* **Type**: Full-stack Website / Web Application
* **Frontend**: Next.js 16 (App Router, TypeScript, Tailwind CSS v4, Framer Motion, Lenis)
* **Backend**: Node.js with Express (with TypeScript) — untouched scaffold, not wired to the frontend yet
* **Current Status**: Phase 1 complete — full design system + fully animated Home page (17 sections) live at `web/`. Portfolio, Services, About, Contact, Blog, Careers are future phases.

### Architecture pivot (2026-07-22)

The original scaffold was a Vite React SPA. The brief's SEO/AEO/GEO requirements (schema markup, dynamic OG images, sitemap, Lighthouse 95+) need server rendering, which a client-only SPA can't deliver — so the frontend was rebuilt on **Next.js** (App Router) and the old `client/` Vite scaffold was removed. `server/` (Express) is untouched and not currently consumed by the frontend.

---

## 2. Directory Structure & Responsibilities

The codebase is organized into separate modules, prioritizing **Clean Architecture**, separation of concerns, and ease of onboarding.

```
D:\delb-studio\
├── web\                     # Next.js Frontend (App Router + TS + Tailwind v4)
│   ├── src\
│   │   ├── app\             # layout.tsx (fonts, metadata, JSON-LD), page.tsx (Home), globals.css,
│   │   │                    # robots.ts, sitemap.ts
│   │   ├── components\
│   │   │   ├── layout\      # Navbar (scroll-aware glass), Footer
│   │   │   ├── sections\    # One component per Home section (Hero, Services, FAQ, ...)
│   │   │   └── ui\          # MagneticButton, RevealText, GlassCard, AnimatedCounter,
│   │   │                    # MarqueeRow, GradientBlob, CustomCursor, SmoothScrollProvider
│   │   ├── data\             # Typed content: services, technologies, testimonials, stats,
│   │   │                    # faq, process, industries, projects, insights, nav, clients
│   │   └── lib\              # motion.ts (shared Framer Motion variants), seo.ts (JSON-LD), cn.ts
│   ├── package.json
│   └── tsconfig.json
├── server\                  # TypeScript Backend (Node + Express)
│   ├── src\
│   │   ├── config\          # Database connectivity, env variables setup, CORS settings
│   │   ├── controllers\     # Receives HTTP request, handles validations, calls services
│   │   ├── middleware\      # Custom middlewares (auth, logger, errorHandler, requestValidator)
│   │   ├── models\          # Database data schemas and models
│   │   ├── routes\          # Endpoints routes setup mapping paths to controllers
│   │   ├── services\        # Core business/data logic (DB transactions, 3rd-party integrations)
│   │   ├── utils\           # Helper utilities (hash functions, token generator, custom logger)
│   │   ├── types\           # Backend specific TS type definitions
│   │   └── index.ts         # Entry point file loading configs and running the server
│   ├── package.json
│   └── tsconfig.json
├── .gitignore               # Root git ignore config
├── package.json             # Root-level workspace and script orchestrator
└── PROJECT_INFO.md          # Single source of truth (this file)
```

### Where to Place New Code:
* **Reusable UI primitive** (e.g., a custom button): `web/src/components/ui/`
* **A new Home section**: `web/src/components/sections/`, composed in `web/src/app/page.tsx`
* **A new page/route** (e.g., `/about`): `web/src/app/about/page.tsx` (App Router file convention)
* **Static content** (copy, lists, stats): `web/src/data/` as typed exports — never hardcode copy inline in a component
* **Backend logic for a feature** (e.g., user profiles) — once the API is wired up:
  * Define route in `server/src/routes/`
  * Add handlers in `server/src/controllers/`
  * Add DB/business queries in `server/src/services/`

---

## 3. Getting Started

### Prerequisites
* Node.js (version 18.0.0 or higher recommended)
* npm (version 9.0.0 or higher)

### Setup Instructions
1. Open terminal at the project root (`D:\delb-studio`).
2. Install all root and workspace dependencies:
   ```bash
   npm install
   ```
3. Run the development environment:
   ```bash
   npm run dev
   ```
   This will concurrently boot:
   * **Frontend (Next.js)**: [http://localhost:3000](http://localhost:3000)
   * **Backend API Server**: [http://localhost:5050](http://localhost:5050)

4. To compile the entire workspace for production:
   ```bash
   npm run build
   ```

---

## 4. Coding & Design Conventions

To maintain premium quality and ease of maintenance:
* **Naming Conventions**:
  * React component files: PascalCase (e.g., `components/ui/MagneticButton.tsx`).
  * Hooks, utilities, routes, controllers, services: camelCase (e.g., `useAuth.ts`, `authController.ts`).
  * CSS variables: kebab-case (e.g., `--color-blue`).
* **Styling**:
  * Tailwind CSS v4, CSS-first config — design tokens (color, type scale, glass/glow utilities, keyframes) live in `web/src/app/globals.css` under `@theme inline`, not a `tailwind.config.ts`.
  * Shared Framer Motion variants/easings live in `web/src/lib/motion.ts` — reuse them, don't redefine animation curves per component.
* **Content**:
  * All Home page copy/lists/stats live in `web/src/data/*.ts` as typed exports, so real content can replace placeholders without touching component code.
  * Any illustrative/placeholder data (client logos, testimonials, stats, case-study metrics) is flagged with a `// Illustrative placeholder...` comment at the top of its file — replace before launch.
* **Separation of Concerns**:
  * Never write business logic directly inside components. Use custom hooks (`hooks/`) or service calls (`services/`).
  * Controllers are strictly for routing/input checking. Real database/API operations belong in services.

---

## 5. Development Log

### Milestone 1: Workspace Initialization (2026-07-22)
* **What was implemented**:
  * Root workspace directory structure created with unified npm workspaces.
  * Project source of truth (`PROJECT_INFO.md`) and `.gitignore` configured.
  * Complete client application structure (Vite + React + TS) setup, including:
    * Components: `Button`, `Card`, `Navbar`, `Footer`.
    * Layout: `MainLayout` using standard React Router outlet.
    * Pages: `Home` (with API connection status), `About`, `Contact`, `NotFound`.
    * Styling: Global theme tokens, variables, and resets in `index.css`.
    * Services & Hooks: Simple `apiClient` wrapper and `useFetch` custom hook.
  * Complete server application structure (Express + TS) setup:
    * API server running on port `5050` (changed from `5000` to prevent collisions).
    * Endpoints: Health check `/api/health` and Hello check `/api/hello`.
    * Middlewares: CORS support, json/urlencoded parsers, fallback router, global error boundaries.
    * Modular Directories: config, controllers, middleware, models, routes, services, utils, types with description placeholders.
* **Files Created**:
  * Workspace root configurations: `package.json`, `.gitignore`, `PROJECT_INFO.md`
  * Client package configurations: `client/package.json`, `client/tsconfig.json`, `client/vite.config.ts`, `client/index.html`
  * Client codebase: `client/src/index.css`, `client/src/main.tsx`, `client/src/App.tsx`, `client/src/components/*`, `client/src/layouts/*`, `client/src/pages/*`, `client/src/hooks/*`, `client/src/services/*`, `client/src/constants/*`, `client/src/types/*`
  * Server package configurations: `server/package.json`, `server/tsconfig.json`
  * Server codebase: `server/src/index.ts`, `server/src/config/`, `server/src/controllers/`, `server/src/middleware/`, `server/src/models/`, `server/src/routes/`, `server/src/services/`, `server/src/utils/`, `server/src/types/`
* **Why the changes were made**:
  * To build a production-ready blueprint that satisfies strict clean-architecture constraints. By segregating presentation layers, business logic, endpoints, and utilities, developers can scale either tier without code entanglement.
* **Dependencies Added**:
  * Root Dev: `concurrently`
  * Client: `react`, `react-dom`, `react-router-dom`, dev: `vite`, `typescript`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react`
  * Server: `express`, `cors`, `dotenv`, dev: `typescript`, `ts-node-dev`, `@types/express`, `@types/cors`, `@types/node`

### Milestone 2: Next.js Pivot + Phase 1 Home Page (2026-07-22)
* **What was implemented**:
  * Replaced the placeholder `client/` Vite SPA with a Next.js 16 (App Router) app at `web/`, chosen specifically to support the SSR/SSG needed for the SEO/AEO/GEO requirements in the brief (schema markup, sitemap, robots, dynamic metadata).
  * Full premium dark design system: color tokens (near-black background, electric blue/indigo/purple gradient accents, silver neutrals), fluid `clamp()` type scale, glassmorphism/glow utilities — all defined in `web/src/app/globals.css` via Tailwind v4's `@theme inline`.
  * Shared motion system (`web/src/lib/motion.ts`): fade/scale/stagger variants and easing curves reused across every section; `prefers-reduced-motion` respected globally.
  * Reusable interactive primitives in `web/src/components/ui/`: `MagneticButton`, `RevealText` (word-by-word scroll reveal, with a real `aria-label` + preserved spaces in the DOM for a11y/copy-paste), `GlassCard` (mouse-tilt via Framer Motion `useTransform`, no extra tilt library), `AnimatedCounter`, `MarqueeRow`, `GradientBlob`, `CustomCursor` (desktop-only, respects reduced motion), `SmoothScrollProvider` (Lenis).
  * Scroll-aware glass `Navbar` (transparent → glass on scroll, animated underline, mobile sheet menu) and a full `Footer`.
  * All 17 Home sections from the brief, each its own component in `web/src/components/sections/`, composed in `web/src/app/page.tsx`: Hero, Trusted By, Intro, Philosophy, Services, Featured Projects, Case Studies, Process, Why Choose Us, Technologies, Testimonials, Industries, Achievements, Statistics, FAQ (with FAQPage JSON-LD), Latest Insights, CTA.
  * SEO baseline: Next.js Metadata API (title template, OpenGraph, Twitter card), `Organization` JSON-LD, `robots.ts`, `sitemap.ts`.
  * Verified via `tsc --noEmit`, `next build` (clean, static-prerendered), and in-browser checks (desktop + 375px mobile, no horizontal overflow, mobile menu functional, computed styles/fonts correct, zero console errors).
* **Files Created**: `web/` (full Next.js app — see directory structure above), `.claude/launch.json` (dev server preview config).
* **Files Removed**: `client/` (placeholder Vite scaffold — no real work was in it).
* **Why the changes were made**: The brief's SEO/AEO/GEO goals (Lighthouse 95+, schema markup, dynamic OG images) are not achievable on a client-only SPA. Confirmed with the user before pivoting (see chat history) since it's a full frontend replacement.
* **Dependencies Added** (in `web/`): `next`, `react`, `react-dom`, `typescript`, `tailwindcss`, `@tailwindcss/postcss`, `framer-motion`, `lenis`, `clsx`, `lucide-react`.
* **Known gaps / placeholder content**: superseded by Milestone 3 below — fabricated stats/testimonials/case studies were removed entirely, not just flagged.

### Milestone 3: Multi-page restructure, warm theme, honest content (2026-07-23)
* **What was implemented**:
  * **Cinematic video Hero** (`HeroSection`) is now landing-only: the background video/blur overlay changed from `position: fixed` to `position: absolute` within the Hero's own `overflow-hidden` section, so it scrolls away completely instead of bleeding into every page as you scroll — this was a real bug caught during in-browser verification, not just a stylistic change.
  * **Warm theme**: accent tokens in `web/src/app/globals.css` changed from cool blue/indigo/purple to amber/gold/copper (`--color-amber`, `--color-gold`, `--color-copper`) to match the actual hero footage (a warm sunset scene, confirmed via screenshot analysis) — background stays the existing near-black dark theme.
  * **Typography**: added `Fraunces` (editorial serif, via `next/font/google`) as `--font-display` for all page headings. The `DELB` logotype keeps `Space Grotesk` unchanged, now referenced as a separate `--font-logo` token/`font-logo` utility so the two never collide.
  * **Removed all fabricated content**: deleted `TrustedBySection`, `TestimonialsSection`, `FeaturedProjectsSection`, `CaseStudiesSection`, `AchievementsSection`, `StatisticsSection`, `InsightsSection`, `AnimatedCounter`, and their backing data (`clients.ts`, `testimonials.ts`, `projects.ts`, `insights.ts`, `stats.ts`) — these contained invented client names, testimonials, and metrics. The Hero's fabricated stat row was replaced with a plain capability tag list (Design · Development · Software · Marketing).
  * **Content rewrite**: copy across every remaining section rewritten in plainer, less agency-boilerplate language (`IntroSection`, `WhyChooseUsSection`, `IndustriesSection`, `CtaSection`, `ServicesSection`, `faq.ts`). Added a new honest `FounderSection` (About) and `PortfolioIntroSection` (Work) that explicitly say case studies aren't published yet rather than inventing ones.
  * **Multi-page architecture**: split the single long Home page into five routes — `/` (Hero + condensed `StudioIntroSection` + `ServicesOverviewSection` + closing `CtaSection`), `/about`, `/services`, `/portfolio`, `/contact` (`CtaSection` + `FaqSection`, FAQ JSON-LD moved here). `Navbar`/`Footer`/`nav.ts` switched from `#anchor` links to real routes. `sitemap.ts` updated to list all 5 routes.
* **Files Removed**: see fabricated-content list above, plus the old single-page anchor structure.
* **Files Added**: `web/src/app/about/page.tsx`, `web/src/app/services/page.tsx`, `web/src/app/portfolio/page.tsx`, `web/src/app/contact/page.tsx`, `web/src/components/sections/FounderSection.tsx`, `PortfolioIntroSection.tsx`, `ServicesOverviewSection.tsx`, `StudioIntroSection.tsx`.
* **Why the changes were made**: user feedback — the Hero shouldn't set the visual language for the whole site, the accent colors didn't match the hero footage, the content read as generic/AI-generated (because parts of it were fabricated), and everything being on one page didn't feel "well-structured." All confirmed via `AskUserQuestion` before implementation (see session history).
* **Known gaps**: `/portfolio` and testimonials are intentionally empty of case studies until real client work exists — don't re-add invented ones. About page's founder section is deliberately short (no fabricated bio/experience claims) — replace with Dharsan's real bio/quote when available. Contact is still `mailto:`, not a working form (separate scope, needs a backend/email service).

### Milestone 4: Hero visual refresh + Navbar mobile menu upgrade (2026-07-23)
* **What was implemented**:
  * `HeroSection` reworked to a more editorial, centered layout: new background video, a flat `bg-black/20` overlay (replacing the previous bottom-blur-mask overlay), and a large `Instrument Serif` heading (new font, added via `next/font/google` as `--font-instrument`/`font-instrument`, scoped to the Hero — site-wide headings elsewhere are still `Fraunces`) with a `.text-glow` text-shadow utility. Dropped the capability-tag row for a cleaner single-heading composition; kept both existing CTAs (`Start a Project`, `What We Do`) styled as pill buttons, primary with a new `.button-glow` utility.
  * `Navbar` mobile menu replaced: was a dropdown from the top, now slides in from the right (`w-[85%] max-w-[340px]`, backdrop-blurred panel, dimmed backdrop overlay that closes on click), with a custom animated 3-line hamburger (rotates/collapses into an X, `cubic-bezier(0.22,1,0.36,1)`) replacing the previous Lucide `Menu`/`X` icon swap, and staggered link entrance animation (75ms increments starting at 150ms, button at 450ms) — applies site-wide since `Navbar` is shared across all 5 pages, not just Home.
  * Added `.text-glow` and `.button-glow` CSS utilities to `globals.css`.
* **Why the changes were made**: user supplied a separate landing-page design spec (unrelated "Serene" brand/content) and asked for its Hero treatment and interaction polish applied to DELB Studio's existing Hero/Navbar, keeping DELB's own content and the standing rule that the `DELB` logotype font never changes.
* **Known gaps**: same third-party CDN video provenance/licensing caveat as Milestone 2 — this is a second placeholder clip from the same demo asset account, still needs replacing with DELB's own footage before launch.

### Milestone 5: Hero CRO pass (2026-07-23)
* **What was implemented**:
  * Rewrote the Hero subheadline to explicitly name DELB's disciplines (branding, web/mobile products, software) per CRO research grounding (fetched Stripe's and Linear's live hero sections for comparison) — visitors should understand the business in the first few seconds, not just read the slogan.
  * Added an honest trust strip below the CTAs: a small capability badge row (Design / Development / Branding / Digital Solutions) — deliberately not numeric stats or client counts, since those were removed as fabricated in Milestone 3 and none of that is real yet.
  * Added a "Scroll" micro-interaction (small label + pulsing vertical line) at the bottom of the Hero, nudging visitors to keep exploring — a standard Awwwards/agency-site convention.
  * Kept the existing stock background video per explicit user choice (asked via `AskUserQuestion` whether to replace it with an original animated visual — user chose to keep the video).
* **Why the changes were made**: user asked for a CRO-optimized, "industry-standard" hero that clearly explains the business, informed by research into premium agency/SaaS hero sections (Stripe, Linear, etc.) rather than generic marketing copy.
* **Known gaps**: same as Milestone 4 — stock video licensing still unresolved.

### Milestone 6: Full-site content depth + Process page (2026-07-23)
* **What was implemented**:
  * **Hero stayed locked** — `HeroSection.tsx` was not touched. Verified with a before/after DOM+computed-style snapshot (headline text, font, size, CTA labels, `h1` count) at the start and end of this milestone, since the Hero's rendered output also depends on shared surfaces (`Navbar`, global CSS) that did change.
  * **New `/process` page**: `process.ts` expanded from 4 to 9 steps (Discovery → Support & Growth), new `ProcessDetailSection` (vertical timeline layout), added to `navLinks` and `sitemap.ts`. The old 4-step `ProcessSection` (previously embedded in About) was deleted — superseded, not duplicated.
  * **About page** gained `MissionVisionSection`, `CoreValuesSection`, `WorkingPrinciplesSection`, `FutureVisionSection` — authored brand-positioning copy (not fabricated facts), in the same voice as the existing Philosophy/Founder sections.
  * **Services page**: `services.ts` extended with `whoItsFor`/`whyItMatters`/`outcomes` per category; `ServicesSection` rebuilt as an accordion (one category expanded at a time) instead of a static grid, to fit the extra depth without becoming a wall of text.
  * **Portfolio page**: `PortfolioIntroSection` gained category filter tabs over the existing honest placeholder cards (still no invented case studies — cards now say "Case studies coming soon" and are grouped by category, ready to hold real projects later).
  * **Contact page**: added `ContactExpectationsSection` ("what happens after you reach out" — 4 authored steps, no fabricated guarantees). Phone/WhatsApp/office were explicitly *not* added — confirmed with the user to keep email + form only rather than invent contact channels.
  * **SEO**: added `breadcrumbJsonLd` and `serviceJsonLd` helpers (`lib/seo.ts`) plus a shared `JsonLd` component; every inner page now emits `BreadcrumbList` JSON-LD, `/services` also emits `Service`/`OfferCatalog` JSON-LD.
  * **Home**: light-touch only, per the brief — added a second inline link ("How we work" → `/process`) next to the existing About link in `StudioIntroSection`, for internal linking. No structural changes.
* **Bug found and fixed during verification**: `PortfolioIntroSection`'s filter used `AnimatePresence mode="wait"` with an exit variant borrowed from `staggerContainer()`, which has an empty `hidden` state (`{}`) meant only for orchestrating children, not for animating the container itself — this could leave the exit transition without anything to resolve. Replaced with an explicit `{ opacity: 0 }` exit so the transition always has real properties to animate. (Note: this specific pane could not visually confirm the fix animates smoothly, since Framer Motion's rAF-driven animations don't progress at all in a non-displayed/non-compositing browser pane — same limitation documented in earlier milestones. The fix is correct standard Framer Motion practice regardless.)
* **Verified**: `tsc`/`next build` clean across all 6 routes (`/`, `/about`, `/services`, `/process`, `/portfolio`, `/contact`), one `h1` per page, real `.click()`-dispatched navigation confirmed on every nav item (not just URL navigation), no `#anchor` dead links, no mobile horizontal overflow, Hero confirmed pixel/content-identical before and after.
* **Known gaps**: Lighthouse-score targets (95+ across Performance/Accessibility/Best Practices/SEO) from the brief are not measurable in this environment — structural SEO/a11y practices (semantic HTML, single h1, JSON-LD, alt text, internal linking) are verified, but actual scores need a real Lighthouse run against a deployed or locally-served build. Contact still has no phone/WhatsApp/office — add when real values exist. Portfolio still has no real case studies.

---

## 6. Project Roadmap & Pending Tasks

- [x] Complete Client initialization (Vite, TS configuration, asset structure). *(superseded by Next.js pivot, Milestone 2)*
- [x] Complete Server initialization (Express boilerplate, TS configuration).
- [x] Pivot frontend to Next.js for SSR/SEO support.
- [x] Build Phase 1 design system + fully animated Home page (17 sections). *(superseded by Milestone 3's multi-page split)*
- [x] Split into dedicated Home/About/Services/Portfolio/Contact pages.
- [x] Remove fabricated stats/testimonials/case studies; rewrite copy honestly.
- [x] Re-theme to match hero footage (warm amber/gold/copper); add Fraunces typography.
- [ ] Add a real founder bio/quote to `FounderSection` (About page).
- [ ] Add real case studies to `/portfolio` as projects ship.
- [ ] Build a working contact form (replace `mailto:` link), wired to `server/` or a form service.
- [ ] Consider a Blog page once there's real content for it.
- [ ] Connect SQL/NoSQL database layer in server config and models.
- [ ] Implement user authentication services (JWT tokens + secure middleware).
- [ ] Create core CMS portfolio management controller endpoints.
- [ ] Full Lighthouse/accessibility audit pass once real assets/images are in place.
