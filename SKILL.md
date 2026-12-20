---
name: pixel-portfolio
description: Design, build, test and maintain Rohit Satre's immersive day/night pixel-art engineering portfolio. Use for all portfolio design, assets, features and implementation tasks.
---

# Pixel Portfolio — Master Skill

## 1. Mission
Build a memorable, accessible personal internet space that demonstrates engineering ability, learning, open-source work and personality. Prioritize evidence of work over decoration. The site must feel like an explorable 16-bit world, not a generic dashboard or game that obstructs navigation.

## 2. Agent operating rules
- Inspect the repository, existing assets and conventions before changing anything.
- Maintain `PLAN.md`, `PROGRESS.md` and `ASSETS.md` with tasks, decisions, asset provenance and verification results.
- Work in small phases. Present the plan, then obtain approval for the art direction before implementing it. Do not silently replace approved artwork or architecture.
- Use available image-generation tools for original assets. If unavailable, report the blocker and request assets; never pretend generation succeeded.
- Preserve existing working features. Run relevant tests after each phase. Report changed files, commands, results and unresolved issues.
- Never publish, purchase services, expose secrets or make destructive changes without approval.

## 3. Identity and content
- Name: Rohit Satre. Positioning: software engineer exploring AI engineering, LLM inference and evaluation systems.
- Suggested headline: “Building intelligence. One experiment at a time.”
- Include verified education, experience, skills, projects, resume, contact and social links.
- Feature PastePop and other actual projects where relevant; distinguish completed, experimental and planned work.
- Do not invent contribution counts, stars, benchmarks, publications, credentials, favorite books or contact details. Use clearly marked placeholders until supplied.

## 4. Art direction
Authentic 16-bit-inspired pixel art, nostalgic retro computing, coherent limited palettes, crisp edges, expressive environments. Use readable modern typography for body text and pixel typography selectively for headings and UI accents. Avoid excessive borders, crowded dashboards and full-screen visual noise.

### Day world
Reference: `day_pc_art.webp`. A programmer using a vintage CRT computer at a wooden desk in a green meadow under a spacious blue sky. Peaceful, nostalgic, open-air atmosphere. Optional distant hills, drifting clouds, birds, grass, flowers and butterflies. Cream UI surfaces, deep green text, sky-blue accents.

### Night world
Reference: `night_pc_art.webp`. A cozy, dark workstation with multiple glowing monitors, a seated programmer, cables, books and warm desk lighting. Optional rainy window, animated monitor content and coffee steam. Deep navy/charcoal UI surfaces, soft white text, restrained cyan and amber accents.

These are distinct compositions, not recolored copies. Preserve consistent character silhouette and pixel density. Reference images are inspiration; confirm rights before using originals publicly.

### Asset pipeline
- Generate two wide hero scene concepts first, with intentional negative space for text. Approve before producing derivatives.
- Generate backgrounds, foregrounds, character sprites and moving objects separately where animation requires it. Prefer a flat background plus a few independent overlays over unnecessary layer complexity.
- Use transparent PNG for sprites and lossless WebP/PNG for crisp backgrounds; test compression visually.
- Choose a consistent base pixel grid (e.g. 640×360 scene canvas), integer scaling where practical, and `image-rendering: pixelated` for appropriate sprites.
- Keep text and UI out of generated artwork. Use actual HTML controls and text.
- Validate sprite alignment, transparency, frame dimensions and mobile cropping. Record prompt, source, license, dimensions and theme in ASSETS.md.
- Suggested directories: `public/assets/day/`, `night/`, `shared/`, `projects/`, `icons/`, `books/`.

## 5. Theme behavior
- Day, Night and System modes; persist explicit choice locally. System follows prefers-color-scheme; optional local-time automatic mode is a later feature.
- Switch scene, palette, decorative icons and footer art together. Keep content, URL, focus and scroll position stable.
- Preload only critical current-theme assets; load alternate theme when appropriate. Avoid flashes and layout shifts.
- Use short crossfade or pixel dissolve; disable nonessential motion under prefers-reduced-motion.

## 6. Information architecture and feature checklist
- [ ] Home: name, headline, short introduction, availability (verified), resume, work and contact CTAs; scene artwork.
- [ ] About: biography, education, experience, timeline, skills grouped by proficiency, social links.
- [ ] Projects: featured work and archive; filters, screenshots, problem, architecture, stack, trade-offs, measured outcomes, source and demo links where available.
- [ ] GitMap: real GitHub contribution calendar, accessible date/count labels, recent public activity, selected open-source PRs; cached server-side data and graceful unavailable state. Never expose API tokens.
- [ ] Blog: index, tags, search, individual posts, drafts, publish workflow, dates, reading time, table of contents, code highlighting, math rendering, RSS, canonical URLs and share metadata.
- [ ] Research: Reading / Read / Implemented / Authored statuses; authors, paper link, date, summary, personal notes, implementation link, reproducibility and actual results. Authored only for genuine work.
- [ ] Books: cover, title, author, reading status, optional personal rating and review; use verified selections and licensed covers or original generic illustrations.
- [ ] Lab: experiments, inference/eval benchmarks, reproducible configurations, failed experiments and lessons; no fabricated metrics.
- [ ] Now: currently building, learning and reading; last-updated date.
- [ ] Contact: accessible email/social links; optional contact form with validation, spam protection and clear privacy behavior.
- [ ] Footer: rotating motivational quotes, verified attribution or original unattributed copy, themed scene, navigation, RSS and copyright.
- [ ] Resume: downloadable accessible PDF supplied by owner.
- [ ] Custom 404 with themed art and return-home link.

## 7. Blog and content administration
Default to Git-backed Markdown/MDX with typed content collections. Provide documented create/edit/preview/publish workflow. Drafts must not appear in production, RSS or sitemap. Do not add a database or admin authentication merely for basic blogging. If browser-based publishing is required, propose a protected CMS with preview, draft, edit, publish and delete controls before implementation. Validate content schema and sanitize untrusted input. Keep credentials server-side.

## 8. Interaction ideas (optional, after MVP)
- [ ] Gentle clouds, birds, grass and monitor animations using CSS or sprite sheets.
- [ ] Pointer-responsive parallax on desktop, with static fallback.
- [ ] Keyboard-accessible command palette (Ctrl/Cmd+K).
- [ ] Digital garden for short technical notes.
- [ ] Interactive terminal with safe predefined commands (help, about, projects, contact); never execute arbitrary shell input.
- [ ] Pixel pet, hidden Easter eggs, reading progress, optional muted-by-default ambient sound with explicit playback control.
- [ ] Theme-aware project thumbnails and seasonal decorations.

## 9. Technical defaults (proposed; confirm against existing repository)
Astro + TypeScript, React islands only where needed, Tailwind or existing CSS system, MDX content collections, CSS animations first, GSAP/PixiJS only when justified, Cloudflare Pages or compatible hosting. Prefer static rendering; use a server-side function for protected GitHub requests if needed. Avoid adding frameworks, databases and dependencies without a concrete need.

Suggested routes: `/`, `/about`, `/projects`, `/projects/[slug]`, `/blog`, `/blog/[slug]`, `/research`, `/books`, `/lab`, `/now`, `/contact`.

## 10. Quality requirements
- Responsive at 360, 768, 1024 and 1440 CSS pixels; no unintended horizontal overflow.
- Semantic HTML, keyboard navigation, visible focus, meaningful alt text, decorative art hidden from assistive technology, WCAG AA contrast targets.
- Content remains usable with animation disabled, images unavailable or GitHub API failing.
- Optimize images, lazy-load below-fold art, avoid excessive JS, reserve media dimensions. Aim for LCP ≤2.5s, CLS ≤0.1 and INP ≤200ms at the 75th percentile when field data becomes available; use lab tests as proxies before launch.
- SEO: unique titles/descriptions, sitemap, robots, Open Graph, semantic headings, appropriate structured data, RSS.
- Test theme persistence, navigation, links, drafts, keyboard access, mobile layout, API failure and reduced motion. Run build, typecheck and lint; use browser screenshots and accessibility checks where available.

## 11. Strict do / do not
DO: use original coherent art, meaningful whitespace, readable text, real data, reusable theme tokens, progressive enhancement and clear CTAs.
DO NOT: turn the whole site into a terminal; use emoji as substitute artwork; use blurry upscaled sprites; generate UI text inside images; autoplay audio; hijack scrolling; require a game to access content; overuse neon, glassmorphism, gradients or animation; fabricate accomplishments; expose secrets; ship broken links; add unnecessary infrastructure; copy reference artwork without permission.

## 12. Implementation roadmap
- [ ] Phase 0: audit repo, confirm stack, inventory real content and reference assets, define plan.
- [ ] Phase 1: generate day/night hero concepts and palette; obtain approval.
- [ ] Phase 2: design responsive layout, typography, components and theme tokens; approve mockups.
- [ ] Phase 3: implement shell, theme switch, hero, navigation and footer.
- [ ] Phase 4: implement projects, about, resume and contact.
- [ ] Phase 5: implement blog, research, books, lab and now pages with typed content.
- [ ] Phase 6: integrate GitMap, caching and error states.
- [ ] Phase 7: add approved sprite animations and optional interactions.
- [ ] Phase 8: verify accessibility, responsiveness, performance, SEO, security and content accuracy.
- [ ] Phase 9: prepare deployment, documentation and maintenance instructions; deploy only after approval.

## 13. Definition of done
All MVP checkboxes implemented or explicitly deferred by owner; both themes visually coherent and usable; actual content verified; no placeholder claims published; tests and build pass; known limitations documented; owner approves final screenshots and deployment.

## 14. Master kickoff command
Read this SKILL.md in full. Inspect the existing repository and the day/night reference images. Create PLAN.md, PROGRESS.md and ASSETS.md. Identify missing content, tools and assets. Propose the architecture and implementation sequence. Begin Phase 1 by generating two distinct original pixel-art hero concepts inspired by the references, if image generation is available. Present the concepts and palette for approval. Stop before implementing the website or generating the full asset library. Do not fabricate data or claim work that has not been performed.
