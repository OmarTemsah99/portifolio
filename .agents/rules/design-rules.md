# Design Rules — Single-Page Portfolio

> Aesthetic Direction: **Technical Editorial** — dark-first obsidian slate canvas paired with Logo Cobalt Blue and Electric Cyan/Aqua accents, crisp hairline structure, intentional typography, and disciplined GSAP choreography.

## 1. Visual Identity & Brand Anchor

- **Logo Anchor**: `public/logo.webp` (cobalt blue `#006EC6` stylized crocodile `"OTT"`). Every visual decision should feel cohesive with its sharp geometric silhouette and electric blue energy.
- **Editorial Restraint**: Favor generous negative space, crisp `1px` hairline borders (`border-border`), subtle tonal surface shifts, and clear typographic hierarchy over heavy drop shadows, rainbow gradients, floating background blobs, or excessive glassmorphism.
- **Single-Page Flow**: Design as one continuous narrative with clear section anchors (`#hero`, `#about`, `#projects`, `#experience`, `#skills`, `#contact` or equivalent) rather than disconnected cards floating in a void.

## 2. Color System & Token Usage

All colors live as OKLCH CSS variables in `app/globals.css`. **Never hardcode hex, `rgb()`, or raw Tailwind palette classes** (like `bg-blue-500`, `text-cyan-400`, `#006ec6`) in components — always use semantic design tokens.

### Brand & Surface Tokens

| Token | Dark Mode (Default) | Light Mode | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `oklch(0.135 0.014 255)` (`#05080E`) | `oklch(0.990 0.003 250)` (`#FAFCFE`) | Page canvas |
| `--card` | `oklch(0.180 0.018 255)` (`#0C1219`) | `oklch(1 0 0)` (`#FFFFFF`) | Elevated surface / cards |
| `--foreground` | `oklch(0.975 0.005 250)` (`#F4F7FA`) | `oklch(0.145 0.015 255)` (`#060A10`) | Primary ink & headings |
| `--muted-foreground` | `oklch(0.710 0.018 252)` (`#9AA2AD`) | `oklch(0.460 0.020 255)` (`#515963`) | Secondary copy & metadata |
| `--primary` | `oklch(0.675 0.165 249)` (`#309BF7`) | `oklch(0.536 0.160 252)` (`#006EC6`) | Logo Cobalt — primary CTAs, active links, focus rings |
| `--brand-secondary` | `oklch(0.785 0.135 208)` (`#00D0E6`) | `oklch(0.525 0.120 212)` (`#007B92`) | Electric Cyan — status badges, section indices, accent rules |
| `--secondary` | `oklch(0.235 0.020 252)` | `oklch(0.950 0.008 245)` | Neutral shadcn secondary button/chip fill |
| `--border` | `oklch(0.975 0.008 250 / 10%)` | `oklch(0.905 0.010 250)` | Hairline dividers & card frames |

### Color Budget & Contrast Rules

- **85–90% Neutrals**: Canvas, cards, borders, and body ink carry the page.
- **8–12% Primary Cobalt (`primary`)**: Reserved for primary action buttons, active navigation states, key inline links, and focus rings.
- **2–5% Brand Secondary Cyan (`brand-secondary`)**: Reserved for high-signal accents — availability indicator, section index markers (`01 //`), subtle horizontal highlights, and interactive hover accents.
- **WCAG AA Minimum**: Maintain `>= 4.5:1` contrast for normal text and `>= 3:1` for large headings, icons, and UI borders in **both** dark and light modes. Do not put white text on dark-mode `--primary` (`#309BF7`) or `--brand-secondary` (`#00D0E6`); always pair them with `text-primary-foreground` / `text-brand-secondary-foreground`.

## 3. Typography (Technical Editorial)

- **Primary Face (`font-sans`, Geist)**: Default for all headings (`--font-heading`), paragraphs, navigation, and buttons.
  - Display & section headings: `font-semibold` or `font-bold`, `tracking-tight`, `text-balance`, fluid scale (e.g., hero `clamp(2.5rem, 6vw, 4.75rem)` with `leading-[1.04]`).
  - Body prose: `text-base` to `text-lg`, `leading-relaxed`, constrained to `max-w-[65ch]` for comfortable reading.
- **Technical Face (`font-mono`, JetBrains Mono)**: Used intentionally, never as body prose:
  - Section index markers (`01 // SELECTED WORK`)
  - Stack tags, dates/durations, metrics (`tabular-nums`), and keyboard shortcut hints (`kbd`)
  - Styled crisp and compact (`text-xs uppercase tracking-wider`).

## 4. Single-Page Layout & Spacing

- **Container**: Centered `max-w-6xl mx-auto px-6 md:px-10`.
- **Section Cadence**: Generous vertical breathing room (`py-24 md:py-32`) separated by clean hairline rules or clear tonal shifts.
- **Anchor Offset**: Every `<section id="...">` must include `scroll-mt-24` so sticky header navigation lands cleanly above the section heading.
- **Sticky Navigation**: Single compact top bar with brand mark (`public/logo.webp`), section anchor links with active state, primary CTA or resume link, and visible theme toggle alongside the `d` keyboard shortcut.
- **Horizontal Safety**: Use `overflow-x-clip` on horizontal wrappers if needed. **Never** put `overflow-x: hidden` on `html` or `body` — it breaks `position: sticky` and GSAP `ScrollTrigger` pinning.

## 5. GSAP Motion Choreography & Restraint

- **Purpose Over Decoration**: Every animation must clarify spatial entry, hierarchy, or user feedback. Never animate elements endlessly at rest unless it is a subtle ambient status pulse.
- **Hero Entrance**: One coordinated `gsap.timeline()` completing within `~0.8s–1.0s` total. Hero copy and primary CTA must reach readable state quickly without blocking initial interaction.
- **Scroll Reveals**: Use clean directional entrances (`y: 20–32`, `opacity: 0 -> 1`, `power3.out`, `stagger: 0.06–0.1`), triggered once per visit (`toggleActions: "play none none none"`) at `top 82%` unless an element is explicitly scroll-scrubbed.
- **Micro-Interactions**: Use fast CSS transitions (`150ms–220ms`) for button presses, link underlines, and card border highlights. Reserve GSAP for timelines, staggers, and scroll-linked choreography.
- **Reduced Motion**: Mandatory `gsap.matchMedia()` check for `(prefers-reduced-motion: no-preference)`. When reduced motion is active, all content renders immediately visible at full opacity with zero spatial displacement.

## 6. Accessibility & Polish Checklist

Before completing any UI work, verify:
1. Skip-to-content link at top of `<body>` targeting `<main id="main-content">`.
2. Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`) and exactly one `<h1>` per page.
3. Visible `focus-visible` outlines on every interactive control; full keyboard navigation for drawers, dialogs, and tabs.
4. Both **Dark Mode** (default) and **Light Mode** checked visually across desktop (`1440px`) and mobile (`390px`) viewports.
