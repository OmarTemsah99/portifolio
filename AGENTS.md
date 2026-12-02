<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio Project Guide

Single-page personal portfolio for **Omar Temsah**, anchored by the brand mark in `public/logo.webp` (`#006EC6` Cobalt Blue).

## Stack & Decisions

- **Framework**: Next.js `16.4.6` (App Router) + React `19.3.1` + TypeScript `5` (`strict: true`)
- **Styling & UI**: Tailwind CSS v4 (`app/globals.css`) + shadcn/ui v4 (`radix-nova`, unified `radix-ui` package) + `lucide-react` + `next-themes`
- **Animation**: GSAP (`gsap` + `@gsap/react` via `lib/gsap.ts`) — sole animation library
- **Aesthetic**: Technical Editorial — dark-first (`defaultTheme="dark"` with light mode toggle & `d` hotkey), `Geist` (`font-sans`) for headings/body + `JetBrains Mono` (`font-mono`) for technical metadata
- **Brand Palette**: Cobalt Primary (`#006EC6` light / `#309BF7` dark) + Electric Cyan Secondary (`#007B92` light / `#00D0E6` dark)

## Mandatory Rules

Always follow both workspace rule files in `.agents/rules/`:

- [Design Rules](.agents/rules/design-rules.md) — color tokens, WCAG contrast, typography, single-page layout, GSAP choreography, accessibility
- [Coding Rules](.agents/rules/coding-rules.md) — Next.js 16/React 19 patterns, folder structure, shadcn/ui v4 usage, GSAP engineering, TypeScript & build gates

## Skill Routing (`.agents/skills/`)

Load the relevant skill before non-trivial work in that domain:

| Task Domain | Installed Skill(s) |
| :--- | :--- |
| Visual direction & section craft | `frontend-design`, `emil-design-eng` |
| shadcn/ui components & theming | `shadcn` |
| Next.js & React 19 architecture | `vercel-react-best-practices`, `vercel-composition-patterns` |
| GSAP timelines, ScrollTrigger, React cleanup | `gsap-core`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance` |
| Motion & UI/accessibility audits | `animation-performance`, `review-animations`, `web-design-guidelines` |
| Discovering additional skills | `find-skills` |

## Standard Scripts

- `npm run dev` — start Next.js development server
- `npm run typecheck` — run `tsc --noEmit`
- `npm run lint` — run ESLint
- `npm run format` — run Prettier with Tailwind class sorting
- `npm run build` — verify production build
