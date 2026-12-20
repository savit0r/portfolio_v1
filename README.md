# Rohit Satre — Pixel-Art AI Engineering Portfolio (`portfolio_v1`)

Dual-theme (`Day` / `Night` / `System`) minimalist pixel-art engineering portfolio built with **Astro 5**, **TypeScript**, **Zod-validated MDX collections**, crisp `384×216` indexed pixel-art sprites, and zero client framework bloat.

- Master specification: [SKILL.md](SKILL.md)
- Roadmap: [PLAN.md](PLAN.md)
- Progress & QA log: [PROGRESS.md](PROGRESS.md)
- Asset inventory & provenance: [ASSETS.md](ASSETS.md)
- Colors, typography & spacing: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)

---

## Quick Commands

```bash
npm install                               # Install dependencies
npm run dev                               # Start local dev server
ASTRO_TELEMETRY_DISABLED=1 npm run check  # Strict Astro + TypeScript check
ASTRO_TELEMETRY_DISABLED=1 npm run build  # Typecheck + static build into dist/
npm run preview                           # Preview production dist/ locally
```

---

## Architecture

- **Static-first Astro 5**: 13 pre-rendered routes (`/`, `/projects`, `/projects/[slug]`, `/blog`, `/blog/[slug]`, `/research`, `/books`, `/lab`, `/now`, `/about`, `/contact`, `/404`, `/rss.xml`, plus `sitemap-index.xml`).
- **Zero-FOUC Theme System**: Inline `<head>` script updates `<meta name="color-scheme">` before paint; CSS maps it to `light-dark()` tokens (`src/styles/tokens.css`). Users can click the header Sun/Moon toggle, press **`d`**, or open **`⌘K` / `Ctrl+K`** to choose Day, Night, or System.
- **Crisp Pixel Art Pipeline** (`~96 KB` total in `public/assets/`):
  - `public/assets/day/hero-scene.png` (`384×216`, 48 colors, `26 KB`) & `avatar.png` (`88×88`, `3.2 KB`)
  - `public/assets/night/hero-scene.png` (`384×216`, 48 colors, `25 KB`) & `avatar.png` (`92×92`, `3.2 KB`)
  - `public/assets/shared/library-banner.png` (`384×216`, 52 colors, `39 KB`)
- **Interactive Sprite Stage**: Integer-grid `384×216` `<canvas>` particle layer (`HeroScene.astro`) honoring `prefers-reduced-motion`, plus subtle desktop pointer parallax and interactive `monitors · coffee · switch world` controls.
- **GitMap**: Live public GitHub REST feed for `@savit0r` (`src/components/GitMap.astro`) with 15-minute `sessionStorage` cache and graceful offline/rate-limit fallback. Optional Cloudflare Pages edge proxy included at `functions/api/gitmap.ts`.
- **Command Palette**: Native `<dialog>.showModal()` (`⌘K` / `Ctrl+K`) with keyboard navigation, `Esc`, and light-dismiss fallback (`CommandPalette.astro`).

---

## Content & Blog Publishing Workflow

All content lives in Git-backed Markdown/MDX files validated by Zod schemas in `src/content.config.ts`:

| Section | Directory | Key Frontmatter |
|---|---|---|
| Projects | `src/content/projects/*.mdx` | `title`, `summary`, `status` (`completed`/`experimental`/`planned`), `featured`, `order`, `stack`, `repoUrl`, `demoUrl`, `problem`, `architecture`, `tradeoffs`, `outcomes`, `placeholder` |
| Blog | `src/content/blog/*.mdx` | `title`, `description`, `pubDate`, `tags`, **`draft`** (`true` excludes from listings, RSS & sitemap!) |
| Research | `src/content/research/*.mdx` | `title`, `authors`, `status` (`reading`/`read`/`implemented`/`authored`), `year`, `paperUrl`, `implementationUrl`, `summary`, `placeholder` |
| Lab | `src/content/lab/*.mdx` | `title`, `summary`, `status`, `hypothesis`, `lesson`, `placeholder` |
| Books | `src/content/books/*.mdx` | `title`, `author`, `status` (`reading`/`read`/`planned`), `note`, `placeholder` |

### Publish a new blog post
1. Create `src/content/blog/my-post.mdx` with `draft: true`.
2. Preview locally with `npm run dev` (remember `draft: true` stays hidden in production routes).
3. Flip to `draft: false`, run `npm run build`, verify `dist/rss.xml` and `dist/sitemap-0.xml`, commit, and push.

### Pixelize a new `384×216` asset
```bash
magick source-concept.jpg \
  -filter box -resize 384x216! \
  -modulate 102,118,100 \
  -dither None -colors 48 \
  -strip -define png:compression-level=9 \
  public/assets/day/new-scene.png
```
Always record prompt, source, license, dimensions, and theme in [ASSETS.md](ASSETS.md).

---

## Pre-Launch Personalization Checklist

No personal metrics, credentials, stars, benchmarks, emails, or books are fabricated. Before deploying publicly, replace the honest placeholders in:

- [ ] `src/config/site.ts` — confirmed `availability`, `email`, `socials`, and final `siteUrl` (also update `astro.config.mjs` `site` & `public/robots.txt`).
- [ ] `src/pages/about.astro` — biography, education, experience timeline, and proficiency-grouped skills.
- [ ] `public/resume.pdf` — add your accessible PDF resume.
- [ ] `src/content/projects/pastepop.mdx` — real problem, architecture, stack, repo/demo URLs, and measured outcomes (plus additional projects).
- [ ] `src/content/research/`, `src/content/books/`, `src/content/lab/` — real entries only (remove `placeholder-*.mdx` once populated).
- [ ] `src/pages/now.astro` — current building/learning/reading snapshot and date.

---

## Deploying to Cloudflare Pages

1. Connect `https://github.com/savit0r/portfolio_v1` in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. Build settings:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**: `20` or `22+` (`NODE_VERSION=22`)
3. Security & cache headers in `public/_headers` apply automatically.
4. *(Optional)* To proxy GitMap at the edge, add `GITHUB_USERNAME=savit0r` (and optional read-only `GITHUB_TOKEN` secret) in Cloudflare Pages Environment Variables, then update the fetch URL in `src/components/GitMap.astro` to `/api/gitmap`.
