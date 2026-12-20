# ASSETS.md — Pixel-Art Asset Inventory & Provenance

> Single source of truth: [SKILL.md](file:///Users/rohit/Desktop/Portfolio/SKILL.md)
> Status: **Phase 1 v2 Vibrant Redesign Generated — awaiting owner approval before producing derivatives or lossless exports.**

---

## 1. Internal Reference Images & Video (`references_rawdata/` — Do NOT Ship Publicly)

| File | Dimensions | Type | Theme / Inspiration Role | License / Rights |
|---|---|---|---|---|
| [day_pc_art.jpeg](file:///Users/rohit/Desktop/Portfolio/references_rawdata/day_pc_art.jpeg) | 736×920 | JPEG | Day outdoor CRT desk silhouette | **Unconfirmed — internal only** |
| [night_pc_art.jpeg](file:///Users/rohit/Desktop/Portfolio/references_rawdata/night_pc_art.jpeg) | 735×490 | JPEG | Night multi-monitor desk perspective | **Unconfirmed — internal only** |
| [WhatsApp Image 2026-12-20 at 11.55.39 AM.jpeg](file:///Users/rohit/Desktop/Portfolio/references_rawdata/WhatsApp%20Image%202026-12-20%20at%2011.55.39%20AM.jpeg) | 560×420 | JPEG | Swirling Starry-Night library dome skylight + amber lamps | **Unconfirmed — internal only** |
| [WhatsApp Image 2026-12-20 at 11.55.40 AM.jpeg](file:///Users/rohit/Desktop/Portfolio/references_rawdata/WhatsApp%20Image%202026-12-20%20at%2011.55.40%20AM.jpeg) | 591×1280 | JPEG | Turquoise waterfalls, golden cliffs, arched viaduct, rose-peach clouds (rotated 90°) | **Unconfirmed — internal only** |
| [WhatsApp Image 2026-12-20 at 11.55.40 AM (1).jpeg](file:///Users/rohit/Desktop/Portfolio/references_rawdata/WhatsApp%20Image%202026-12-20%20at%2011.55.40%20AM%20(1).jpeg) | 736×414 | JPEG | Arched observatory window, twin moons, bright sky, emerald ivy, warm lantern | **Unconfirmed — internal only** |
| [WhatsApp Image 2026-12-20 at 11.55.40 AM (2).jpeg](file:///Users/rohit/Desktop/Portfolio/references_rawdata/WhatsApp%20Image%202026-12-20%20at%2011.55.40%20AM%20(2).jpeg) | 736×414 | JPEG | Peacock-teal botanical facade, sunlit vines, fiery orange flowers, amber interior | **Unconfirmed — internal only** |
| [WhatsApp Image 2026-12-20 at 11.55.41 AM.jpeg](file:///Users/rohit/Desktop/Portfolio/references_rawdata/WhatsApp%20Image%202026-12-20%20at%2011.55.41%20AM.jpeg) | 735×412 | JPEG | High-density modern pixel-art treehouse village, glowing golden windows, twilight teal | **Unconfirmed — internal only** |
| [WhatsApp Image 2026-12-20 at 11.55.41 AM (1).jpeg](file:///Users/rohit/Desktop/Portfolio/references_rawdata/WhatsApp%20Image%202026-12-20%20at%2011.55.41%20AM%20(1).jpeg) | 736×414 | JPEG | Crisp storybook ink silhouettes & bright wildflower/collectible color pops | **Unconfirmed — internal only** |
| [WhatsApp Video 2026-12-20 at 11.55.39 AM.mp4](file:///Users/rohit/Desktop/Portfolio/references_rawdata/WhatsApp%20Video%202026-12-20%20at%2011.55.39%20AM.mp4) | — | MP4 | Kirokaze animated desk loop — cyan blinds rays, electric cobalt screen splash, punchy red hoodie, breathing/mote motion (*contains artist watermark — inspiration only*) | **Do NOT copy or publish** |

---

## 2. Production Crisp Pixel-Art Sprites (`384×216` Lossless PNG)

> Quantized with ImageMagick `box` downscale → limited indexed palette (`-dither None`, slight vibrancy boost) → lossless PNG. Rendered in-browser with `image-rendering: pixelated; image-rendering: crisp-edges;` for genuine sharp pixel-art squares at blazing-fast file sizes!

| Asset ID | Workspace Path | Dimensions | Palette / Size | Theme | Source | Status |
|---|---|---|---|---|---|---|
| `hero-day-pixel` | [hero-scene.png](file:///Users/rohit/Desktop/Portfolio/public/assets/day/hero-scene.png) | 384×216 (16:9) | 48 colors · **26 KB** | Day | Quantized from approved `hero-day-concept-v2` | **Active (Prod)** |
| `avatar-day-pixel` | [avatar.png](file:///Users/rohit/Desktop/Portfolio/public/assets/day/avatar.png) | 88×88 (1:1) | Indexed · **3.2 KB** | Day | Cropped portrait from `hero-day-pixel` | **Active (Prod)** |
| `hero-night-pixel` | [hero-scene.png](file:///Users/rohit/Desktop/Portfolio/public/assets/night/hero-scene.png) | 384×216 (16:9) | 48 colors · **25 KB** | Night | Quantized from approved `hero-night-concept-v2` | **Active (Prod)** |
| `avatar-night-pixel` | [avatar.png](file:///Users/rohit/Desktop/Portfolio/public/assets/night/avatar.png) | 92×92 (1:1) | Indexed · **3.2 KB** | Night | Cropped portrait from `hero-night-pixel` | **Active (Prod)** |
| `library-banner-pixel` | [library-banner.png](file:///Users/rohit/Desktop/Portfolio/public/assets/shared/library-banner.png) | 384×216 (16:9) | 52 colors · **39 KB** | Both (`/research`, `/books`) | Quantized from approved `library-banner-concept-v1` | **Active (Prod)** |

---

## 3. Source Concept Renders (Local Only — Gitignored)

| Asset ID | Workspace Path | Dimensions | Format / Size | Role / Theme | Source | Status |
|---|---|---|---|---|---|---|
| `hero-day-concept-v2` | [day-hero-concept-v2.jpg](file:///Users/rohit/Desktop/Portfolio/public/assets/concepts/day-hero-concept-v2.jpg) | 1344×756 (16:9) | JPEG · 906 KB | Day Hero — "Sunlit Solarpunk Terrace" | `image-generator` (Nano Banana) | **Pending approval** |
| `hero-night-concept-v2` | [night-hero-concept-v2.jpg](file:///Users/rohit/Desktop/Portfolio/public/assets/concepts/night-hero-concept-v2.jpg) | 1344×756 (16:9) | JPEG · 690 KB | Night Hero — "Starlight Electric Loft" | `image-generator` (Nano Banana) | **Pending approval** |
| `library-banner-concept-v1` | [library-banner-concept-v1.jpg](file:///Users/rohit/Desktop/Portfolio/public/assets/concepts/library-banner-concept-v1.jpg) | 1344×756 (16:9) | JPEG · 991 KB | `/research` & `/books` banner concept | `image-generator` (Nano Banana) | **Pending approval** |

### Review Notes on Active v2 Concepts
- **`hero-day-concept-v2`**: Rich S-tier indie pixel art fusing turquoise waterfalls, arched stone bridge, golden-lit emerald cliffs, peach-cream cumulus clouds, peacock-teal wooden treehouse terrace, hanging ferns, potted tangerine/coral marigolds, vintage CRT showing abstract wave/eval graph, steaming terracotta mug, and Rohit in a vivid royal-teal overshirt with golden sunlight rim light. Wide clean cerulean-to-aqua negative space on the left ~42%. Zero text, logos, or watermarks.
- **`hero-night-concept-v2`**: Luminous arched brick observatory window revealing a bright crescent moon, stars, and distant golden-lit treehouses (linking directly to the Day world!). Diagonal dithered electric-cyan moonlight shaft with floating pixel dust motes, blazing amber hanging lantern & brass desk lamp, trailing emerald ivy, bookshelves, glowing cyan-LED PC tower, steaming coffee mug, red soda can, clean cables, and Rohit in a punchy crimson-vermilion hoodie catching dual cyan/amber rim light across three glowing monitors with abstract code/heatmap/bar-chart shapes. Clean royal-indigo shadow panels on the left ~36–38%. Zero text, logos, or watermarks.
- **`library-banner-concept-v1`**: Soaring curved peacock-teal & walnut bookshelves opening into a swirling cobalt/cyan/gold starry skylight dome, hanging warm amber lanterns, trailing ivy, cushioned window seat blooming with orange marigolds, and reading table with open blank book, steaming mug, brass astrolabe, and telescope. Zero text, logos, or watermarks.
- **Pre-production TODO (after approval)**: Re-export approved final assets as optimized lossless WebP/PNG aligned to the crisp pixel grid (`640×360` or `1280×720`) and slice separate animated overlays (clouds, waterfall shimmer, dust motes, mug steam, lantern flicker, monitor bars) for Phase 7.

---

## 3. Superseded Phase 1 v1 Concepts (Kept for History)

| Asset ID | Workspace Path | Dimensions | Size | Status |
|---|---|---|---|---|
| `hero-day-concept-v1` | [day-hero-concept-v1.jpg](file:///Users/rohit/Desktop/Portfolio/public/assets/concepts/day-hero-concept-v1.jpg) | 1344×756 | 567 KB | Superseded by `hero-day-concept-v2` (too sparse/muted vs new moodboard) |
| `hero-night-concept-v3` | [night-hero-concept-v3.jpg](file:///Users/rohit/Desktop/Portfolio/public/assets/concepts/night-hero-concept-v3.jpg) | 1344×756 | 494 KB | Superseded by `hero-night-concept-v2` (too muted/empty + cable-book overlap) |

---

## 4. Planned Production Asset Library (Blocked Until Phase 1 Approval)

| Directory | Planned Assets | Format | Target Phase |
|---|---|---|---|
| `public/assets/day/` | Approved terrace base + animated clouds, waterfall sparkle, swaying vines, birds, subtle CRT glow | Lossless WebP/PNG (sprites transparent PNG) | Phase 3 & 7 |
| `public/assets/night/` | Approved loft base + cyan dust motes, gentle monitor pulse, mug steam, lantern flicker, subtle shoulder breathing loop | Lossless WebP/PNG (sprites transparent PNG) | Phase 3 & 7 |
| `public/assets/shared/` | Starlight library banner, footer themed vignettes, Day/Night custom 404 illustrations | Lossless WebP/PNG | Phase 3 & 5 |
| `public/assets/icons/` | Crisp pixel-grid UI icons (sun, moon, system, mail, RSS, GitHub, arrow, terminal, book, flask) | Crisp SVG / transparent PNG | Phase 3 |
| `public/assets/projects/` | Real project screenshots (e.g., PastePop) & theme-aware thumbnails | WebP/PNG | Phase 4 |
| `public/assets/books/` | Licensed covers or original generic pixel illustrations | WebP/PNG | Phase 5 |
