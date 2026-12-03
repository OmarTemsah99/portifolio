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
  techStack: string[]
  highlights: string[]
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
    techStack: ["Node.js", "Express", "MongoDB", "Mongoose", "Jest", "JWT"],
    highlights: [
      "Structured modular Express route handlers, error-handling middleware, and Joi/Mongoose validation layers.",
      "Applied test-driven development with Jest unit and integration suites reaching ~70% core logic coverage.",
    ],
  },
]
