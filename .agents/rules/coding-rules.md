# Coding Rules — Portfolio Engineering Standards

> Locked Stack: **Next.js 16.4.6** (App Router) · **React 19.3.1** · **TypeScript 5** (`strict: true`) · **Tailwind CSS v4** · **shadcn/ui v4** (`radix-nova`, unified `radix-ui`) · **GSAP (`gsap` + `@gsap/react`)** · **next-themes**.

## 1. Next.js 16 & React 19 Architecture

- **Verify Next.js 16 APIs First**: Before using unfamiliar Next.js APIs (metadata, routing, caching, `next/image`, fonts), check `node_modules/next/dist/docs/` as required by `AGENTS.md`.
- **Server-First Components**: Keep `app/page.tsx` and layout shells as React Server Components. Push `"use client"` strictly down to interactive or GSAP-animated leaf components (`components/motion/*`, `components/layout/theme-toggle.tsx`, section animation wrappers).
- **Data / Presentation Separation**: Store all portfolio content (profile info, nav items, projects, experience, skills, social links) in strongly typed modules under `data/` (`data/site.ts`, `data/projects.ts`, etc.) rather than hardcoding copy inside JSX.
- **Images & Assets**: Use `next/image` for raster assets (including `/logo.webp`) with explicit `width` and `height` (or `fill` + `sizes`). Add `priority` on above-the-fold LCP images and descriptive `alt` text on every meaningful image.

## 2. Directory & File Conventions

Organize project source files into clear layers:

```text
app/                    # Next.js App Router entry points (layout.tsx, page.tsx, globals.css)
components/
  ui/                   # shadcn/ui primitives (managed via `npx shadcn@latest add`)
  layout/               # Site-wide chrome (site-header.tsx, site-footer.tsx, theme-toggle.tsx)
  motion/               # Reusable GSAP primitives (reveal.tsx, scroll-progress.tsx)
  sections/             # Single-page portfolio sections (hero-section.tsx, projects-section.tsx, ...)
data/                   # Typed portfolio content (site.ts, projects.ts, experience.ts, skills.ts)
lib/                    # Shared utilities (utils.ts, gsap.ts)
hooks/                  # Custom React hooks
```

- **Naming**: `kebab-case` for file and folder names (`hero-section.tsx`), `PascalCase` for React components and TypeScript types/interfaces, `camelCase` for functions/variables, `SCREAMING_SNAKE_CASE` for module constants.

## 3. Tailwind CSS v4 & shadcn/ui v4

- **Tailwind v4 Native Config**: All theme tokens, fonts, and custom utilities live in `app/globals.css` (`@import "tailwindcss"`, `@theme inline`, `:root`, `.dark`). Never create a legacy `tailwind.config.js` or `tailwind.config.ts`.
- **Use Official shadcn CLI**: Install needed primitives with `npx shadcn@latest add <component>` instead of hand-rolling accessible UI primitives (Dialog, Sheet, Badge, Card, Separator, Tooltip, Tabs).
- **Unified Radix Import**: This project uses shadcn's `radix-nova` style backed by the unified `radix-ui` package (`import { Slot } from "radix-ui"`). Never install or import legacy `@radix-ui/react-*` packages.
- **Class Merging**: Always import `cn` from `@/lib/utils` (`import { cn } from "@/lib/utils"`).
- **Icons**: Use `lucide-react` exclusively for UI icons with consistent Tailwind sizing (`className="size-4"`).
- **No Raw Palette Colors**: Reference semantic CSS variables (`bg-background`, `text-foreground`, `text-primary`, `text-brand-secondary`, `border-border`) so dark and light themes stay synchronized.

## 4. GSAP Animation Engineering

- **Single Entry Point**: Always import `{ gsap, ScrollTrigger, useGSAP, MOTION }` from `@/lib/gsap`. Never import or call `gsap.registerPlugin(...)` inside individual components.
- **Scoped Lifecycle Cleanup**: Always wrap component animations in `useGSAP(() => { ... }, { scope: containerRef })` so React 19 StrictMode double-invocations and unmounts revert cleanly without memory leaks or orphaned `ScrollTrigger` instances.
- **Mandatory Reduced Motion**: Wrap motion blocks in:
  ```ts
  const mm = gsap.matchMedia()
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // GSAP tweens / timelines / ScrollTriggers
  })
  ```
- **GPU-Composited Properties Only**: Animate only `x`, `y`, `scale`, `rotation`, `opacity`, and `clipPath`. **Never** animate layout-triggering properties (`width`, `height`, `top`, `left`, `margin`, `padding`).
- **No Library Mixing**: Do not install `framer-motion` or `motion`. GSAP (`gsap` + `@gsap/react`) + native CSS transitions/keyframes are the sole animation stack.
- **No `from()` FOUC Traps**: Ensure elements animated on scroll degrade cleanly (e.g., use `fromTo` or set initial off-screen states inside `gsap.matchMedia()` so reduced-motion users and no-JS environments never get stuck at `opacity: 0`).

## 5. TypeScript, Formatting & Quality Gates

- **Strict TypeScript**: `strict: true` is enforced. Never use `any`, `@ts-ignore`, or `@ts-expect-error`. Type component wrappers with `React.ComponentProps<"element">` or explicit prop interfaces.
- **Code Style (`.prettierrc`)**: No semicolons, double quotes (`"`), 2-space indentation, ES5 trailing commas, `prettier-plugin-tailwindcss` class sorting. Run `npm run format` when editing TypeScript/TSX files.
- **Mandatory Verification Gate**: Before finishing any implementation task, run and confirm zero errors for:
  1. `npm run typecheck` (`tsc --noEmit`)
  2. `npm run lint` (`eslint`)
  3. `npm run build` (`next build`)
