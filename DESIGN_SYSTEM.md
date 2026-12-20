# DESIGN_SYSTEM.md — Visual Language, Palettes & Component Guidelines (v2 Vibrant Redesign)

> Single source of truth: [SKILL.md](file:///Users/rohit/Desktop/Portfolio/SKILL.md)
> Status: **Phase 1 v2 Redesign — bright, high-craft pixel-art direction awaiting owner approval**

---

## 1. Artistic Direction (v2 Upgrade)

**Target Craft Bar**: S-tier modern indie pixel art (*Eastward*, *Sea of Stars*, *Owlboy*, classic Kirokaze lighting craft) — **never** flat, sparse, or muted corporate minimal art.
- **Core qualities**:
  - Razor-crisp pixel clusters & intentional volumetric dithering (zero painterly blur or photorealistic noise).
  - **Bright, luminous, attention-grabbing color harmony** using dramatic **warm-vs-cool contrast** (golden amber & tangerine against electric cobalt, cyan & peacock-teal).
  - Dense, lived-in **environmental storytelling** (cascading waterfalls, glowing lanterns, trailing emerald ivy, marigolds, arched observatory windows, swirling starry dome, books, steaming mug, cables) while preserving clean **negative space on the left ~40%** for crisp HTML hero typography.
  - **Two Distinct Worlds (not recolored copies)**:
    1. **Day World — "Sunlit Solarpunk Terrace"**: Elevated cliffside wooden botanical desk overlooking turquoise waterfalls, emerald forested cliffs, an arched stone viaduct, glowing peach-gold & cream clouds under an electric cerulean-to-aqua sky. Lush overhanging vines, fiery tangerine/gold/coral flowers, vintage ivory-and-turquoise CRT glowing brightly.
    2. **Night World — "Starlight Electric Loft"**: Nocturnal observatory loft with a giant circular arched window revealing a luminous electric-teal starry sky, crescent moon, and diagonal cyan light shafts cutting through floating dust motes. Blazing warm amber hanging lantern & brass desk lamp, towering peacock-teal bookshelves, vivid **crimson-vermilion oversized hoodie** popping against electric cobalt-blue triple-monitor desk glow.
    3. **Knowledge / Research & Books World — "Starlight Library & Botanical Nook"**: Curved peacock-teal & walnut book stacks looking into a swirling electric-cobalt & gold starry skylight dome with warm amber lanterns, emerald vines, and open reading table.
- **Character Continuity**: Same young South Asian software engineer silhouette (messy dark hair, slim build, warm medium skin tone, 3/4 rear seated angle) with golden sunlight rim light (Day: royal-teal/indigo overshirt over cream tee) and dual cyan + amber rim light (Night: vivid crimson-vermilion hoodie).
- **Zero baked-in UI text**: Real HTML handles all headings, copy, buttons, badges, and controls. No emoji substitutes for icons.

### Reference Moodboard Mapping (`references_rawdata/` — internal inspiration only)
- `day_pc_art.jpeg` — Open-air programmer desk silhouette
- `night_pc_art.jpeg` — Multi-monitor late-night workstation perspective
- `WhatsApp Image ... 11.55.39 AM.jpeg` — Swirling Starry-Night library dome skylight + amber lamps
- `WhatsApp Image ... 11.55.40 AM.jpeg` — Turquoise waterfalls, golden-lit cliffs, viaduct bridge, rose-peach clouds
- `WhatsApp Image ... 11.55.40 AM (1).jpeg` — Circular observatory arch, twin moons, bright turquoise sky, ivy, warm sofa glow
- `WhatsApp Image ... 11.55.40 AM (2).jpeg` — Peacock-teal botanical facade, sunlit emerald vines, fiery orange flowers, amber interior
- `WhatsApp Image ... 11.55.41 AM.jpeg` — High-density layered pixel-art treehouse craft, glowing golden windows, twilight teal
- `WhatsApp Image ... 11.55.41 AM (1).jpeg` — Crisp storybook ink silhouettes & bright wildflower/collectible color pops
- `WhatsApp Video ... 11.55.39 AM.mp4` — Kirokaze lighting reference: cyan blinds rays, electric cobalt monitor splash, punchy red hoodie, subtle living loop (breathing, light motes, screen flicker) — **do not copy or ship watermarked footage**.

---

## 2. Bright Color Systems & Verified Contrast Ratios

Every foreground/background UI pairing below was computed against sRGB luminance and targets **WCAG AA (≥ 4.5:1 normal text, ≥ 3.0:1 large display text & UI elements)**.

### Day World Tokens (`[data-theme="day"]` — "Sunlit Solarpunk Terrace")

| Token | Hex | Role | Verified Contrast |
|---|---|---|---|
| `--surface-primary` | `#FFFDF6` | Page background (Sunlit Warm White) | — |
| `--surface-elevated` | `#F2FCF9` | Cards, nav bar, modals (Crisp Mint Tint) | — |
| `--surface-muted` | `#E2F3EC` | Inset panels, code blocks (Botanical Mist) | — |
| `--border-subtle` | `#B8DCD0` | Crisp teal-tinted structural border | — |
| `--border-strong` | `#2B8F82` | Active / focused card edge | — |
| `--text-primary` | `#0A2E2B` | Headings & body text (Deep Peacock Ink) | **14.34:1** on `#FFFDF6` · **13.95:1** on `#F2FCF9` · **12.70:1** on `#E2F3EC` |
| `--text-secondary` | `#1D5650` | Metadata, captions, timestamps (Teal Moss) | **8.26:1** on `#FFFDF6` |
| `--accent-primary` | `#095FA8` | Primary links, main CTA (Electric Sky Blue) | **6.42:1** on `#FFFDF6` |
| `--accent-primary-ink` | `#FFFFFF` | Text inside `--accent-primary` button | **6.53:1** on `#095FA8` |
| `--accent-secondary` | `#BF4304` | High-energy CTA / highlight (Fiery Tangerine) | **5.13:1** on `#FFFDF6` |
| `--accent-secondary-ink` | `#FFFFFF` | Text inside `--accent-secondary` CTA | **5.22:1** on `#BF4304` |
| `--accent-tertiary` | `#0E733C` | Completed tags, verified status (Lush Emerald) | **5.83:1** on `#FFFDF6` |

#### Day Art Palette (Reference for all Day sprites)
- Sky & Waterfalls: Rich Cobalt `#0E58B5` · Electric Cerulean `#1577E6` · Luminous Turquoise `#22C4D8` · Aqua Mist `#9EF0E8`
- Clouds & Sun: Cream `#FFFDF6` · Sunbeam Gold `#FFDFA8` · Rose-Peach Rim `#FFBE98`
- Foliage: Sunlit Lime-Emerald `#6ED43E` · Emerald `#1FA855` · Deep Peacock-Teal `#0C4F4A`
- Warm Pops: Tangerine `#FF7A1A` · Marigold Gold `#FFC93C` · Coral Blossom `#FF5263` · Terracotta `#C85A32`
- Timber: `#E09F5A` / `#A86430` / `#5E3018`

> **Hero Text Contrast Note (Day)**: White text on bright mid-sky `#1577E6` measures `4.36:1` (passes large display text `≥24px` or `≥18.66px` bold, slightly below `4.5:1` for small body prose). Place body copy & CTAs either directly over the deeper cobalt zenith (`#0E58B5`, **6.81:1**) or inside a crisp sunlit frosted-cream card (`rgba(255, 253, 246, 0.92)` with `#0A2E2B` ink, **>12:1**).

### Night World Tokens (`[data-theme="night"]` — "Starlight Electric Loft")

| Token | Hex | Role | Verified Contrast |
|---|---|---|---|
| `--surface-primary` | `#090F24` | Page background (Deep Royal Indigo) | — |
| `--surface-elevated` | `#111C3B` | Cards, nav bar, modals (Rich Midnight Blue) | — |
| `--surface-muted` | `#182852` | Inset panels, code blocks (Cobalt Slate) | — |
| `--border-subtle` | `#263D73` | Electric-tinted hairline border | — |
| `--border-strong` | `#2CE6FF` | Active / focused card glow edge | — |
| `--text-primary` | `#F4F8FF` | Headings & body text (Starlight White) | **17.84:1** on `#090F24` · **15.74:1** on `#111C3B` · **13.47:1** on `#182852` |
| `--text-secondary` | `#9CC2F0` | Metadata, captions, timestamps (Ice Blue) | **10.30:1** on `#090F24` · **9.09:1** on `#111C3B` |
| `--accent-primary` | `#2CE6FF` | Links, primary CTAs, focus (Electric Cyan) | **12.55:1** on `#090F24` |
| `--accent-primary-ink` | `#090F24` | Text inside `--accent-primary` button | **12.55:1** on `#2CE6FF` |
| `--accent-secondary` | `#FFBC2E` | Warm highlight, active lamps (Blazing Amber) | **11.29:1** on `#090F24` |
| `--accent-secondary-ink` | `#090F24` | Text inside `--accent-secondary` badge | **11.29:1** on `#FFBC2E` |
| `--accent-pop` | `#FF6B7C` | Focal accent, alerts, love/featured tag (Coral-Crimson) | **6.92:1** on `#090F24` |

#### Night Art Palette (Reference for all Night sprites)
- Indigo Shadows: `#090F24` · `#101E42` · `#182852`
- Electric Sky & Monitors: Cobalt `#1D5BFF` · Luminous Cyan `#2CE6FF` · Terminal Emerald `#4EF2B2`
- Golden Firelight: Blazing Amber `#FFBC2E` · Lantern Orange `#FF6F20` · Starlight Gold `#FFE77A`
- Character Focal Pop: Vivid Crimson-Vermilion Hoodie `#E83549` / `#B81F36`

### Semantic Status Tokens (Both Themes)
| Status | Day | Night |
|---|---|---|
| `completed` / `implemented` | `#0E733C` text on `#DDF7E8` | `#4EF2B2` text on `#0D2C26` |
| `experimental` / `reading` | `#095FA8` text on `#DCEEFF` | `#2CE6FF` text on `#0E283B` |
| `planned` / `draft` | `#9A3D04` text on `#FFF0D6` | `#FFBC2E` text on `#2E220D` |
| `featured` / `hot` | `#B01E35` text on `#FFE2E7` | `#FF6B7C` text on `#34131E` |

---

## 3. Typography (Proposed for Phase 2 Confirmation)

Use **expressive pixel typography selectively** for headings, badges, eyebrows, and accents — and **modern high-legibility sans/mono** for body reading.

| Role | Proposed Font | Fallbacks | Usage |
|---|---|---|---|
| Pixel Display / Accents | `Pixelify Sans` (`Silkscreen` for micro-tags) | `ui-monospace, monospace` | Hero accent words, eyebrows, badges, section stamps, 404 |
| Modern Sans (Body & Nav) | `Plus Jakarta Sans` or `Inter` | `system-ui, -apple-system, sans-serif` | Body prose, navigation, buttons, project summaries |
| Monospace | `JetBrains Mono` | `ui-monospace, SFMono-Regular, monospace` | Code blocks, benchmarks, GitMap dates, terminal |

### Type Scale
- `--text-xs`: `0.75rem` (12px) · `--text-sm`: `0.875rem` (14px) · `--text-base`: `1rem` (16px, `lh: 1.65`, `max: 65ch`)
- `--text-lg`: `1.125rem` (18px) · `--text-xl`: `1.375rem` (22px)
- `--text-2xl`: `clamp(1.5rem, 2.5vw, 2rem)` · `--text-hero`: `clamp(2.1rem, 4.8vw, 3.5rem)`

---

## 4. Pixel Grid, Motion & Layout Standards

- **Logical base grid**: `640×360` (16:9) hero scenes scaled cleanly (`1280×720` / `1920×1080` crisp output) with `image-rendering: pixelated; image-rendering: crisp-edges;` strictly on true pixel art.
- **Animation roadmap (inspired by `WhatsApp Video ... 11.55.39 AM.mp4`)**:
  - Day overlays: drifting sunlit peach-cream clouds, shimmering turquoise waterfall pixels, swaying ivy/flowers, soaring distant birds, subtle CRT glow pulse.
  - Night overlays: diagonal cyan window light motes drifting slowly, subtle monitor code/bar flicker, rising coffee mug steam wisps, warm amber lantern flicker, gentle twinkling stars & breathing shoulders sprite loop.
  - Strictly wrapped in `@media (prefers-reduced-motion: no-preference)` with crisp static fallbacks.
- **Spacing**: 4px base unit · container `max-width: 1120px` (prose `720px`) · breakpoints `360 / 768 / 1024 / 1440 px` · zero horizontal overflow.
- **Focus & UI polish**: Visible `2px` `--accent-primary` focus ring (`2px` offset); restrained crisp `2px–4px` corners; short `≤250ms` crossfade/pixel-dissolve theme transitions preserving scroll, URL, and focus. Avoid heavy neon bloom, messy borders, and glassmorphism overuse.
