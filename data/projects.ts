export type ProjectCategory =
  "production" | "full-stack" | "frontend" | "backend"

export type ProjectStatus = "live" | "archived" | "open-source"

export interface ProjectScreenshot {
  src: string
  alt: string
  caption?: string
}

export interface ProjectMedia {
  demoVideoUrl?: string
  posterImage?: string
  screenshots?: ProjectScreenshot[]
  supportsLivePreview?: boolean
}

export interface ArchitectureNote {
  title: string
  detail: string
}

export interface Project {
  id: string
  title: string
  tagline: string
  summary: string
  category: ProjectCategory
  status: ProjectStatus
  year: string
  role: string
  featured?: boolean
  liveUrl?: string
  repoUrl?: string
  metric?: string
  coverImage: string
  techStack: string[]
  highlights: string[]
  challenge: string
  solution: string
  architectureNotes: ArchitectureNote[]
  outcomes: string[]
  media?: ProjectMedia
}

export const PROJECTS: Project[] = [
  {
    id: "logyxcode",
    title: "LogyxCode_",
    tagline: "Connected engineering & AI-agent workspace",
    summary:
      "Unites BlockNote RFCs, spatial Thoughts Board architecture canvases, bidirectional knowledge graphs, Kanban sprint boards, and a 34-tool MCP server in one unified dependency graph.",
    category: "production",
    status: "live",
    year: "2026",
    role: "Creator & Full-Stack Engineer",
    featured: true,
    liveUrl: "https://logyxcode.dev",
    metric: "34-Tool MCP Server",
    coverImage: "/projects/logyxcode-poster.webp",
    techStack: [
      "Next.js",
      "NestJS",
      "GraphQL",
      "TypeScript",
      "BlockNote",
      "MCP",
    ],
    highlights: [
      "Built split-view BlockNote RFC editor with custom alert blocks, bidirectional wiki-links, and automatic reference graph synchronization.",
      "Engineered the Thoughts Board infinite spatial canvas and 2D knowledge graph connecting architectural decisions directly to sprint tickets.",
      "Shipped a NestJS + GraphQL backend paired with a 34-tool Model Context Protocol (MCP) server for AI coding agents.",
    ],
    challenge:
      "Engineering teams split RFCs, architecture sketches, Kanban tickets, and AI coding context across disconnected apps—causing architectural drift and forcing developers to re-explain system constraints to AI assistants on every prompt.",
    solution:
      "Designed a single connected workspace where BlockNote RFC documents, spatial Thoughts Board nodes, and sprint tickets share one live GraphQL dependency graph—exposed directly to Claude and Cursor via a 34-tool MCP server.",
    architectureNotes: [
      {
        title: "Split-View BlockNote Engine",
        detail:
          "Custom BlockNote schema supporting special alert blocks, bidirectional document mentions, and markdown normalization synced automatically on save.",
      },
      {
        title: "Spatial Thoughts & 2D Graph",
        detail:
          "Interactive architecture canvas linked bidirectionally to wiki-references so nodes, arrows, and tickets stay synchronized in one graph.",
      },
      {
        title: "NestJS + GraphQL Core",
        detail:
          "Modular NestJS services exposing strongly typed GraphQL queries and mutations for workspaces, folders, bookmarks, soft-delete recovery, and sprint boards.",
      },
      {
        title: "34-Tool MCP Integration",
        detail:
          "Model Context Protocol server letting AI coding agents read RFCs, traverse dependency links, and update Kanban sprint items programmatically.",
      },
    ],
    outcomes: [
      "Unified technical specs, spatial diagrams, and Kanban execution into a single live workspace.",
      "Enabled AI assistants to query project architecture and sprint context with 34 structured MCP tools.",
      "Shipped live in production at logyxcode.dev with full video walkthrough.",
    ],
    media: {
      demoVideoUrl: "/projects/logyxcode-demo.mp4",
      posterImage: "/projects/logyxcode-poster.webp",
      supportsLivePreview: true,
    },
  },
  {
    id: "thruoo",
    title: "Thruoo",
    tagline: "Next-generation enterprise CRM & operations suite",
    summary:
      "Full-scale enterprise CRM built to outperform legacy suites like Odoo and Zoho—unifying Meta lead pipelines, quotations, invoicing, project tasks, and workflow automation.",
    category: "production",
    status: "live",
    year: "2026",
    role: "Senior Frontend Developer · Go..Go! Grow",
    featured: true,
    liveUrl: "https://thruoo.com",
    metric: "Full Enterprise CRM",
    coverImage: "/projects/thruoo-poster.webp",
    techStack: [
      "Next.js",
      "TypeScript",
      "shadcn/ui",
      "TanStack Query",
      "Tailwind CSS",
      "Meta APIs",
    ],
    highlights: [
      "Designed and implemented the complete application UI from scratch alongside a custom animated product landing page.",
      "Built end-to-end commercial flows spanning Meta lead capture, quotations, invoices, customer profiles, project tasks, and workflow builders.",
      "Architected responsive data-dense interfaces with TanStack Query caching, optimistic feedback, and reusable shadcn/ui primitives.",
    ],
    challenge:
      "Traditional enterprise CRMs like Odoo and Zoho feel fragmented, slow to navigate, and painful for sales and finance teams handling high-volume Meta leads through to quotations, invoicing, and project delivery.",
    solution:
      "Built Thruoo's frontend architecture from the ground up with Next.js, shadcn/ui, and TanStack Query—connecting chat-to-lead capture, rich quotation builders, invoice payments, customer 360 profiles, and visual workflow assignment into one cohesive interface.",
    architectureNotes: [
      {
        title: "Full-Cycle Sales & Finance UI",
        detail:
          "Seamless transitions from inbound Meta chat leads to dynamic multi-currency quotations, ledger breakdowns, invoices, and payment tracking.",
      },
      {
        title: "Workflow Automation Builder",
        detail:
          "Interactive workflow creation and assignment views allowing operations teams to standardize repeatable multi-step processes.",
      },
      {
        title: "TanStack Query Data Layer",
        detail:
          "Deterministic query invalidation, optimistic UI updates, and snappy cache hydration across dense tables and split-pane customer views.",
      },
      {
        title: "Custom Brand & Landing System",
        detail:
          "Designed an animated marketing landing experience paired with a consistent shadcn/ui + Tailwind CSS component system.",
      },
    ],
    outcomes: [
      "Delivered a complete enterprise CRM suite covering Sales, Finance, Projects, Chat, and Workflows.",
      "Cut friction across the lead-to-invoice lifecycle with fast, unified navigation and keyboard-friendly quick search.",
      "Launched publicly at thruoo.com alongside a full product demo reel.",
    ],
    media: {
      demoVideoUrl: "/projects/thruoo-demo.mp4",
      posterImage: "/projects/thruoo-poster.webp",
      supportsLivePreview: true,
    },
  },
  {
    id: "primotel",
    title: "Primotel",
    tagline: "Multi-branch hospitality booking & CMS platform",
    summary:
      "Public booking platform and internal multi-branch management dashboard for a Saudi Arabia hospitality group, featuring online checkout and an AI booking concierge.",
    category: "production",
    status: "live",
    year: "2026",
    role: "Senior Frontend Developer · Go..Go! Grow",
    liveUrl: "https://primotel.com",
    metric: "Booking + Branch CMS",
    coverImage: "/projects/primotel-cover.webp",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Zod",
      "Axios",
      "Framer Motion",
    ],
    highlights: [
      "Implemented the full guest journey from brand landing pages through room availability, payment checkout, and booking confirmation.",
      "Integrated an AI chatbot guiding travelers across branches and room selection throughout checkout.",
      "Built the internal operations dashboard for multi-branch configuration, member RBAC permissions, and dynamic CMS content updates.",
    ],
    challenge:
      "A multi-location hotel group needed both a high-converting public booking storefront and an internal operational control panel so staff could manage branches, roles, and live page content without developer intervention.",
    solution:
      "Shipped a dual-surface Next.js platform pairing a Zod-validated guest booking and payment flow (assisted by an embedded AI concierge) with a role-gated multi-branch management and CMS dashboard.",
    architectureNotes: [
      {
        title: "End-to-End Booking & Checkout",
        detail:
          "Schema-validated room search, date/branch selection, and complete payment checkout built with Next.js, Zod, and Axios.",
      },
      {
        title: "AI Booking Concierge",
        detail:
          "Conversational assistant guiding guests through branch comparisons, room availability, and checkout steps.",
      },
      {
        title: "Multi-Branch RBAC & Custom CMS",
        detail:
          "Staff management panel supporting branch switching, granular member permissions, and live dynamic page content editing.",
      },
    ],
    outcomes: [
      "Unified guest booking, AI guidance, and multi-branch CMS management under one product suite.",
      "Empowered non-technical hotel staff to manage branch operations and update dynamic content safely.",
    ],
  },
  {
    id: "taeyen",
    title: "Taeyen — تعيين",
    tagline: "Three-portal HR operations & AI recruitment platform",
    summary:
      "Production recruitment and workforce operations suite supporting Admin, Client, and Worker portals—combining GraphQL APIs, telecom CRM, OTP auth, and AI document scanning.",
    category: "production",
    status: "archived",
    year: "2025 – 2026",
    role: "Full-Stack Developer",
    metric: "3 Portals + AI OCR",
    coverImage: "/projects/taeyen-cover.webp",
    techStack: [
      "Next.js",
      "NestJS",
      "GraphQL",
      "Prisma",
      "PostgreSQL",
      "Twilio",
      "Yeastar",
    ],
    highlights: [
      "Refactored the entire Worker portal and connected Admin, Client, and Worker apps to unified GraphQL + Prisma + PostgreSQL services.",
      "Integrated Yeastar telephony for tracked sales calls and Twilio OTP verification to harden onboarding security.",
      "Built AI matching search, assistant chatbots, and automated CV & Iqama OCR pipelines to cut manual entry.",
    ],
    challenge:
      "End-to-end hiring across admins, corporate clients, and workers involved heavy manual CV/Iqama data entry, fragmented telecom call logs, and growing technical debt in the worker portal.",
    solution:
      "Refactored the worker interface from the ground up, unified backend operations on NestJS + GraphQL + Prisma + PostgreSQL, and integrated Yeastar telephony, Twilio OTP verification, and AI document-extraction pipelines.",
    architectureNotes: [
      {
        title: "Three-Portal GraphQL Core",
        detail:
          "Shared NestJS GraphQL schema backed by Prisma and PostgreSQL powering Admin, Client, and Worker job-order and application workflows.",
      },
      {
        title: "AI Matching & OCR Pipelines",
        detail:
          "Smart worker-to-requirement search, guided hiring chatbots, and automated CV/Iqama scanning to auto-populate onboarding forms.",
      },
      {
        title: "Telecom & Verification Layer",
        detail:
          "Yeastar PBX/CRM integration for call tracking and sales workflows alongside Twilio OTP account verification.",
      },
      {
        title: "SSR & SEO Optimization",
        detail:
          "Refined Next.js routing, server-side rendering, and dynamic metadata for faster initial loads and stronger search visibility.",
      },
    ],
    outcomes: [
      "Significantly reduced manual onboarding entry and processing time through automated CV/Iqama parsing.",
      "Improved verification reliability and full sales-call traceability inside the platform.",
    ],
  },
  {
    id: "issue-tracker",
    title: "Issue-Tracker",
    tagline: "Collaborative engineering triage & analytics board",
    summary:
      "Full-featured Next.js issue tracker with Google OAuth, role-based assignment, real-time Chart.js status telemetry, optimistic updates, and a Markdown issue editor.",
    category: "full-stack",
    status: "open-source",
    year: "2025",
    role: "Full-Stack Engineer",
    repoUrl: "https://github.com/OmarTemsah99/issue-tracker",
    metric: "OAuth + Optimistic UI",
    coverImage: "/projects/issue-tracker-cover.webp",
    techStack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "MySQL",
      "NextAuth.js",
      "TanStack Query",
      "Chart.js",
      "Radix UI",
    ],
    highlights: [
      "Modeled relational issue, user, and assignment schemas with Prisma ORM over MySQL.",
      "Secured workflows with NextAuth Google OAuth and role-gated mutations alongside TanStack Query optimistic updates.",
      "Equipped issue creation with a rich Markdown editor, multi-column sorting, status filters, and live summary charts.",
    ],
    challenge:
      "Engineering teams need responsive triage tools where filtering, assigning owners, and inspecting issue velocity feel instantaneous without sacrificing relational data integrity or auth security.",
    solution:
      "Built a full-stack Next.js application with Prisma + MySQL, Google OAuth via NextAuth.js, optimistic mutations powered by TanStack Query, and accessible Radix UI + Tailwind primitives.",
    architectureNotes: [
      {
        title: "Relational Prisma + MySQL Schema",
        detail:
          "Clean issue, status, and user-assignment relations with server-side filtering, pagination, and multi-column sorting.",
      },
      {
        title: "Auth & Optimistic Mutations",
        detail:
          "Google OAuth session guarding paired with TanStack Query optimistic updates so status and assignee changes reflect immediately.",
      },
      {
        title: "Markdown & Live Telemetry",
        detail:
          "Rich Markdown issue descriptions paired with a real-time Chart.js status breakdown dashboard.",
      },
    ],
    outcomes: [
      "Delivered a complete collaborative issue triage workflow with zero-lag optimistic updates.",
      "Open-sourced full codebase with clean Prisma migrations and type-safe API routes.",
    ],
  },
  {
    id: "task-manager",
    title: "Task-Manager App",
    tagline: "MERN team productivity & reporting platform",
    summary:
      "Full-stack task management web app built on MERN + TypeScript featuring JWT RBAC authentication, Recharts performance analytics, file attachments, and ExcelJS exports.",
    category: "full-stack",
    status: "open-source",
    year: "2025",
    role: "Full-Stack Engineer",
    repoUrl: "https://github.com/OmarTemsah99/TASKMANAGER",
    metric: "RBAC + ExcelJS Export",
    coverImage: "/projects/task-manager-cover.webp",
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Zustand",
      "Recharts",
      "ExcelJS",
    ],
    highlights: [
      "Implemented JWT authentication and role-based access control across Express REST APIs and Zustand client state.",
      "Added Multer file upload pipelines for task deliverables and ExcelJS export generation for management reporting.",
      "Visualized team completion throughput and workload distribution using interactive Recharts views.",
    ],
    challenge:
      "Small teams often juggle task assignments in chat and deliverables in folders, making progress tracking and stakeholder reporting manual and error-prone.",
    solution:
      "Engineered a MERN + TypeScript workspace centralizing role-gated task assignment, Multer attachment handling, Recharts analytics, and one-click ExcelJS report generation.",
    architectureNotes: [
      {
        title: "JWT Role-Based Access",
        detail:
          "Express middleware enforcing admin vs member permissions backed by MongoDB models and Zustand client auth state.",
      },
      {
        title: "Attachments & ExcelJS Pipeline",
        detail:
          "Multer upload handling for task deliverables combined with formatted ExcelJS workbook exports.",
      },
      {
        title: "Interactive Analytics",
        detail:
          "Recharts visualizations tracking task status distribution and team velocity over time.",
      },
    ],
    outcomes: [
      "Centralized task tracking, deliverable uploads, and spreadsheet reporting in one full-stack MERN app.",
      "Maintained end-to-end TypeScript safety across React client state and backend contracts.",
    ],
  },
  {
    id: "game-hub",
    title: "Game-Hub",
    tagline: "Responsive multi-API game discovery explorer",
    summary:
      "Fast game discovery interface consuming public gaming APIs with instant search, platform and genre filtering, and React Query client caching.",
    category: "frontend",
    status: "live",
    year: "2024",
    role: "Frontend Engineer",
    liveUrl: "https://game-hub-zeta-lime.vercel.app",
    repoUrl: "https://github.com/OmarTemsah99/game-hub",
    metric: "Cached Multi-Facet UI",
    coverImage: "/projects/game-hub-cover.webp",
    techStack: [
      "React",
      "TypeScript",
      "Zustand",
      "TanStack Query",
      "Axios",
      "Chakra UI",
    ],
    highlights: [
      "Integrated multiple public game catalog endpoints with Axios and TanStack Query infinite pagination and caching.",
      "Managed filter, sort, and search state cleanly via Zustand without prop drilling.",
    ],
    challenge:
      "Browsing large public game catalogs with combined genre, platform, sort, and search filters easily degrades into redundant network requests and prop-drilled state.",
    solution:
      "Paired Zustand filter stores with TanStack Query's keyed caching and infinite queries over Axios, wrapped in a responsive Chakra UI grid.",
    architectureNotes: [
      {
        title: "Zustand + TanStack Query Sync",
        detail:
          "Centralized query-parameter state driving cache-aware API fetches and infinite scroll pagination.",
      },
      {
        title: "Responsive Discovery Grid",
        detail:
          "Adaptive card layout with platform icon mapping, critic score badges, and instant search filtering.",
      },
    ],
    outcomes: [
      "Eliminated redundant catalog refetches through structured React Query cache keys.",
      "Deployed live on Vercel for instant browsing across desktop and mobile.",
    ],
  },
  {
    id: "vidly-api",
    title: "Vidly Backend API",
    tagline: "TDD-tested modular Node.js rental service",
    summary:
      "RESTful backend architecture for a movie rental platform built with Express middleware pipelines, schema validation, admin authorization, and Jest test coverage.",
    category: "backend",
    status: "open-source",
    year: "2024",
    role: "Backend Engineer",
    repoUrl: "https://github.com/OmarTemsah99/vidly",
    metric: "~70% Jest TDD Coverage",
    coverImage: "/projects/vidly-api-cover.webp",
    techStack: ["Node.js", "Express", "MongoDB", "Mongoose", "Jest", "JWT"],
    highlights: [
      "Structured modular Express route handlers, error-handling middleware, and Joi/Mongoose validation layers.",
      "Applied test-driven development with Jest unit and integration suites reaching ~70% core logic coverage.",
    ],
    challenge:
      "Movie rental workflows involve interdependent inventory, customer validation, transactional rentals/returns, and role-protected admin routes that break easily without strict contracts.",
    solution:
      "Architected a layered Express + MongoDB REST API driven by Jest unit and integration tests, isolating validation, auth, and error handling into composable middleware.",
    architectureNotes: [
      {
        title: "Middleware & Auth Pipeline",
        detail:
          "Composable JWT authentication, admin authorization, ObjectId validation, and centralized async error middleware.",
      },
      {
        title: "TDD Integration Suite",
        detail:
          "Jest unit and endpoint integration tests verifying rentals, returns, permissions, and validation edge cases.",
      },
    ],
    outcomes: [
      "Achieved ~70% Jest test coverage across core rental and auth logic.",
      "Established clean, production-style Express separation of concerns.",
    ],
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.id === slug)
}

export function getAdjacentProjects(slug: string): {
  prev: Project
  next: Project
} {
  const index = PROJECTS.findIndex((project) => project.id === slug)
  const safeIndex = index === -1 ? 0 : index
  const prev = PROJECTS[(safeIndex - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(safeIndex + 1) % PROJECTS.length]
  return { prev, next }
}
