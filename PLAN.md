# PLAN.md — Pixel Portfolio Implementation Roadmap

> Single source of truth: [SKILL.md](file:///Users/rohit/Desktop/Portfolio/SKILL.md)
> Status: **Phase 0 complete · Phase 1 in progress (awaiting visual approval before Phase 2+)**

---

## 1. Repository Audit (Phase 0 Findings)

### Existing files
- `SKILL.md` — Master design, engineering, content, and QA specification (note: prompt referred to `.agent/skills/pixel-portfolio/SKILL.md`; actual location is the repository root `/Users/rohit/Desktop/Portfolio/SKILL.md`).
- `references_rawdata/day_pc_art.jpeg` — 736×920 JPEG (4:5 portrait), grainy illustrated day meadow + CRT desk reference (note: `SKILL.md` refers to `day_pc_art.webp`; actual file is JPEG in `references_rawdata/`).
- `references_rawdata/night_pc_art.jpeg` — 735×490 JPEG (3:2 landscape), moody illustrated multi-monitor night desk reference (note: `SKILL.md` refers to `night_pc_art.webp`; actual file is JPEG in `references_rawdata/`).

### Existing tooling & repo state
- Node.js `v24.19.0`, npm `11.17.0` available.
- No existing app scaffold (`package.json`, `astro.config.*`, `src/`, `public/`) yet.
- No `.git` repository detected inside `/Users/rohit/Desktop/Portfolio` (or sandbox blocked parent check); confirm git init preference before Phase 3.
- Image-generation capability available via `image-generator` subagent (used for Phase 1 original concepts).
- Reference image rights: **Unconfirmed** — `references_rawdata/` images are strictly internal inspiration and must **not** be shipped in `public/` unless the owner confirms licensing rights.

---

## 2. Proposed Architecture & Technical Defaults

> All choices below follow `SKILL.md` §9 and are **proposed** — confirm before Phase 3 scaffolding.

| Layer | Proposed Choice | Rationale |
|---|---|---|
| Framework | Astro + TypeScript (static-first) | Fast zero-JS-by-default HTML, ideal for content-rich portfolio + pixel-art LCP target (≤2.5s) |
| Interactive islands | React islands only where needed | Reserve client JS for theme switcher, command palette, project filters, GitMap tooltip, optional terminal |
| Styling | Semantic CSS custom properties + modular CSS (or Tailwind CSS v4 if preferred) | Zero-flash theme tokens switching Day/Night/System cleanly via `data-theme` attribute |
| Content | Git-backed MDX content collections with Zod schema validation | Type-safe Blog, Projects, Research, Books, Lab, and Now pages; drafts excluded from prod/RSS/sitemap |
| Math & code | Shiki (built-in Astro highlighting) + KaTeX (`remark-math`/`rehype-katex`) | Clean code highlighting and ML/eval math rendering for blog/lab posts |
| Animations | CSS keyframes & `steps()` sprite animations first | Honors `prefers-reduced-motion`; avoids heavy runtime libraries (GSAP/PixiJS deferred unless justified) |
| GitMap data | Server-side cached fetch (edge function / build-time fallback) | Protects any GitHub token, handles API failures gracefully, never exposes secrets client-side |
| Hosting | Cloudflare Pages (or compatible static + edge functions host) | Fast CDN caching for crisp WebP/PNG sprites and optional `/api/gitmap` function |
| SEO & feeds | `@astrojs/sitemap`, `@astrojs/rss`, `robots.txt`, Open Graph, JSON-LD | Full discovery and share metadata per route |

### Proposed directory layout
```text
/
├── public/
│   ├── assets/
│   │   ├── concepts/      # Phase 1 unapproved hero concepts (not bundled to prod later)
│   │   ├── day/           # Approved day scene layers & overlays
│   │   ├── night/         # Approved night scene layers & overlays
│   │   ├── shared/        # Character sprites, common objects
│   │   ├── projects/      # Project screenshots & theme-aware thumbnails
│   │   ├── icons/         # Crisp pixel-art UI icons (never emoji substitutes)
│   │   └── books/         # Licensed covers or original generic pixel illustrations
│   ├── resume.pdf         # Owner-supplied accessible PDF
│   └── robots.txt
├── src/
│   ├── components/        # Header, Footer, ThemeToggle, HeroScene, Cards, etc.
│   ├── content/           # Zod-validated MDX: projects, blog, research, books, lab, now
│   ├── layouts/           # BaseLayout, ArticleLayout
│   ├── pages/             # Routes below + 404.astro
│   └── styles/            # tokens.css, global.css, pixel.css
├── SKILL.md
├── PLAN.md
├── PROGRESS.md
├── ASSETS.md
└── DESIGN_SYSTEM.md
```

### Planned routes
- `/` — Home (hero scene, headline, intro, verified availability, CTAs, featured work preview, GitMap snapshot)
- `/about` — Biography, education, experience, timeline, skills grouped by proficiency, social links
- `/projects` — Featured work & archive with status/tag filters (completed / experimental / planned)
- `/projects/[slug]` — Case study (problem, architecture, stack, trade-offs, measured outcomes, screenshots, links)
- `/blog` — Index, tags, search, draft exclusion in prod
- `/blog/[slug]` — Post view (date, reading time, ToC, Shiki code, KaTeX math, canonical URL, share metadata)
- `/research` — Papers by status (`Reading` / `Read` / `Implemented` / `Authored`)
- `/books` — Reading log with verified selections and licensed or original illustrated covers
- `/lab` — Experiments, inference/eval benchmarks, reproducible configs, failed attempts & lessons
- `/now` — Currently building, learning, and reading with last-updated date
- `/contact` — Accessible email/social links + optional validated contact form with spam protection
- `/404` — Custom themed pixel-art 404 with return-home CTA

---

## 3. Missing Real Content & Owner Inputs Needed

> No fabricated data will be added. All items below require verified input or explicit placeholder approval before launch.

### Identity & links
- [ ] Confirmed tagline/headline (draft: *"Building intelligence. One experiment at a time."*)
- [ ] Short bio (1–2 paragraphs) & long biography for `/about`
- [ ] Verified availability status (e.g., open to roles / collaborating / not looking)
- [ ] Contact email address
- [ ] GitHub username (required for GitMap) & social URLs (LinkedIn, X, Google Scholar, DEV, etc.)
- [ ] Accessible downloadable `resume.pdf`
- [ ] Copyright name/year & optional domain URL (for canonical URLs, RSS, sitemap)

### Experience & education
- [ ] Education entries (institution, degree, dates, relevant coursework/highlights)
- [ ] Work / internship / open-source experience entries (role, org, dates, factual outcomes)
- [ ] Skills grouped honestly by proficiency level

### Projects, research, books & lab
- [ ] **PastePop** details: status, repo/demo URLs, stack, problem, architecture, trade-offs, screenshots, measured outcomes (if any)
- [ ] Additional actual projects (completed, experimental, planned)
- [ ] Research papers (`Reading` / `Read` / `Implemented`; `Authored` only for genuine publications)
- [ ] Verified books list + cover strategy (licensed covers vs original generic pixel illustrations)
- [ ] Lab experiments / eval benchmarks with real reproducible configs & lessons learned
- [ ] Initial `/now` content & last-updated date
- [ ] Footer motivational quotes (verified attributions or original unattributed copy)

### Technical & legal decisions
- [ ] Confirm Astro + TypeScript + CSS variables (vs Tailwind CSS)
- [ ] Confirm hosting target (Cloudflare Pages recommended)
- [ ] Confirm whether to initialize a git repo here
- [ ] Confirm whether contact page should be links-only or include a form (e.g. Cloudflare Turnstile / form endpoint)
- [ ] Confirm rights/licensing status of `references_rawdata/` images (keep internal-only by default)

---

## 4. Phased Implementation Roadmap

- [x] **Phase 0: Discovery & Audit** — Audit repo, inspect reference images, confirm tooling, inventory real vs missing content, write `PLAN.md`, `PROGRESS.md`, `ASSETS.md`, `DESIGN_SYSTEM.md`.
- [ ] **Phase 1: Art Direction & Hero Concepts** *(in progress — awaiting approval)* — Generate distinct 16:9 day and night pixel-art hero scene concepts on cohesive limited palettes with intentional negative space; present for owner approval. **Gate: do not scaffold website or generate full asset library until approved.**
- [ ] **Phase 2: Layout, Typography & Component Design** — Define responsive wireframes (360 / 768 / 1024 / 1440 px), final font pairing, component states, theme switch UX, and motion spec; obtain mockup approval.
- [ ] **Phase 3: Core Shell & Theme System** — Scaffold Astro + TypeScript, implement `tokens.css`, Day/Night/System persistence (no FOUC), header/navigation, hero scene integration, footer, and custom 404.
- [ ] **Phase 4: Core Portfolio Pages** — Implement `/projects`, `/projects/[slug]`, `/about`, downloadable `/resume.pdf` link, and `/contact`.
- [ ] **Phase 5: Content Collections & Knowledge Pages** — Implement typed MDX collections and pages for `/blog`, `/blog/[slug]`, `/research`, `/books`, `/lab`, and `/now`, plus RSS and draft filtering.
- [ ] **Phase 6: GitMap Integration** — Server-side cached GitHub contribution calendar, recent public activity, selected PRs, accessible labels, and graceful offline/error state.
- [ ] **Phase 7: Motion & Optional Interactions** — Approved layered sprite animations (clouds, birds, rain, monitor bars, mug steam), optional parallax, Cmd/Ctrl+K palette, digital garden / safe terminal / ambient audio (strictly muted-by-default).
- [ ] **Phase 8: Verification & QA** — Audit WCAG AA contrast, keyboard nav, screen reader labels, 360/768/1024/1440 screenshots, `prefers-reduced-motion`, LCP/CLS/INP lab proxies, SEO/RSS/sitemap, security, link check, and content accuracy (zero placeholder claims).
- [ ] **Phase 9: Deployment & Handoff** — Final screenshot approval, docs/maintenance guide, production build & deploy only after explicit owner approval.
