# PROGRESS.md — Task Completion & Development Progress

> Single source of truth: [SKILL.md](file:///Users/rohit/Desktop/Portfolio/SKILL.md)
> Last updated: `2026-12-20`
> Remote: `https://github.com/savit0r/portfolio_v1.git` (`main`)

---

## Current Phase Status

| Phase | Name | Status | Notes |
|---|---|---|---|
| Phase 0 | Discovery, Repo Audit & Documentation | **Completed** | Baseline pushed (`8370dad`) |
| Phase 1 | Art Direction, Palette & Crisp Pixel Sprites | **Completed** | v2 scenes quantized to crisp `384×216` PNGs (`5bad948`) |
| Phase 2 | Layout, Typography, Tokens & Interactive Spec | **Completed (heyalok-style)** | Tight `672px` (`max-w-2xl`) column, `Pixelify Sans`, overlapping pixel avatar, hairline timeline |
| Phase 3 | Core Shell, Theme Switch, Hero & Footer | **Completed (heyalok-style)** | Sliding nav underline, `d` shortcut theme toggle, `188px` banner strip + `3.2 KB` Day/Night avatars |
| Phase 4 | Projects, About, Resume & Contact | **Completed (MVP)** | Real `portfolio-v1` case study; honest placeholders for `PastePop` & owner bio/email/resume |
| Phase 5 | Blog, Research, Books, Lab & Now | **Completed (MVP)** | Zod MDX collections, draft exclusion verified in `/blog`, RSS & sitemap |
| Phase 6 | GitMap Integration & Error States | **Completed (Client MVP)** | Public GitHub API feed with session cache & graceful offline/rate-limit fallback |
| Phase 7 | Sprite FX & Optional Interactions | **Completed (MVP)** | Integer-grid canvas FX, clickable hotspots, pointer parallax, `⌘K` `<dialog>` command palette |
| Phase 8 | Verification & QA | **Desktop Verified (Screenshot)** | Fixed `[hidden]` override & `GitMap` `:global()` scoping; verified live `@savit0r` heatmap & `heyalok`-style polish |
| Phase 9 | Deployment & Maintenance Docs | Not started | Requires explicit owner deploy approval + real content |

---

## Verified Checks

| Check | Result |
|---|---|
| `git push origin main` | Baseline (`8370dad`), pixel sprites (`5bad948`), shell (`e084f3f`) pushed cleanly. |
| `file public/assets/{day,night,shared}/*.png` | Confirmed exact `384×216` 8-bit indexed lossless PNGs (`26 KB`, `25 KB`, `39 KB`). |
| `ASTRO_TELEMETRY_DISABLED=1 npm run build` | `astro check`: **0 errors, 0 warnings, 0 hints** (24 files). **13 pages built in 1.27s**. |
| Draft exclusion (`dist/rss.xml`, `dist/sitemap-0.xml`) | Verified `draft-llm-eval-notes` is excluded from HTML routes, RSS, and sitemap. |
| WCAG AA contrast audit | Day `5.13:1`–`14.34:1`, Night `6.92:1`–`17.84:1`, Day hero card `>12:1`. |
| Content honesty | Zero fabricated stats, stars, benchmarks, emails, books, or publications. |

---

## Next Steps (Owner Inputs Needed Before Public Launch)
1. Replace honest placeholders in:
   - [src/config/site.ts](file:///Users/rohit/Desktop/Portfolio/src/config/site.ts) (availability, verified email, socials, final canonical domain).
   - [src/content/projects/pastepop.mdx](file:///Users/rohit/Desktop/Portfolio/src/content/projects/pastepop.mdx) + additional projects & real screenshots.
   - [src/content/research/placeholder-paper.mdx](file:///Users/rohit/Desktop/Portfolio/src/content/research/placeholder-paper.mdx), `src/content/books/`, `src/content/lab/`.
   - [src/pages/about.astro](file:///Users/rohit/Desktop/Portfolio/src/pages/about.astro) & `public/resume.pdf`.
2. Preview locally (`npm run dev` / `npm run preview`) and inspect screenshots at `360`, `768`, `1024`, and `1440` px in both Day and Night modes.
3. Optional: add Cloudflare Pages server-side `/api/gitmap` cache function if you want full 365-day GraphQL contributions instead of the 30-event public REST feed.
4. Deploy only after explicit owner approval.
