export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  location: string
  current?: boolean
  highlights: string[]
  stack: string[]
}

export interface LeadershipItem {
  organization: string
  role: string
  period: string
  summary: string
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "gogogrow",
    company: "Go..Go! Grow",
    role: "Senior Frontend Developer",
    period: "Mar 2026 – Present",
    location: "New Cairo, Egypt",
    current: true,
    highlights: [
      "Built Thruoo, a next-generation enterprise CRM platform with Meta integrations and full sales/finance workflows, designing the UI from scratch with an animated landing experience in Next.js, shadcn/ui, and TanStack Query.",
      "Built Primotel, a multi-location Saudi hotel group platform featuring room booking, payment checkout, and an AI booking assistant (Next.js, Axios, Zod, Tailwind CSS).",
      "Engineered Primotel's internal hotel management dashboard enabling staff to operate across branches, configure member RBAC permissions, and edit dynamic content through a custom CMS.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "shadcn/ui",
      "TanStack Query",
      "Tailwind CSS",
      "Zod",
    ],
  },
  {
    id: "taeyen",
    company: "Taeyen — تعيين",
    role: "Full-Stack Developer",
    period: "Sep 2025 – Mar 2026",
    location: "Cairo, Egypt",
    highlights: [
      "Developed and maintained a production HR services web platform using Next.js and NestJS across Admin, Client, and Worker portals for end-to-end hiring operations.",
      "Architected scalable GraphQL APIs with Prisma and PostgreSQL for job orders, applications, and user data; refactored the entire worker portal for maintainability and speed.",
      "Built AI-powered worker matching search, hiring assistant chatbots, and automated CV & Iqama document-scanning pipelines; integrated Yeastar telecom CRM and Twilio OTP verification.",
      "Improved organic discoverability and page speed through Next.js SSR strategies, structured metadata, and route optimization.",
    ],
    stack: [
      "Next.js",
      "NestJS",
      "GraphQL",
      "Prisma",
      "PostgreSQL",
      "Twilio",
      "Yeastar",
    ],
  },
  {
    id: "somnia",
    company: "Somnia Solutions Egypt",
    role: "Embedded Software Engineer",
    period: "Nov 2022 – Sep 2025",
    location: "New Cairo, Egypt",
    highlights: [
      "Designed and implemented industrial-grade embedded systems from the ground up with C/C++ firmware and custom PCB layouts.",
      "Engineered an ESP-NOW IoT communication platform connecting 10+ capacitive touchpads to a central ESP32 microcontroller for low-latency, real-time HMI input.",
      "Optimized firmware logic and telemetry pipelines to cut system response latency by 40%, bridging physical hardware into live web dashboards.",
    ],
    stack: [
      "C / C++",
      "ESP32",
      "ESP-NOW",
      "WebSockets",
      "Custom PCB",
      "Web Dashboards",
    ],
  },
  {
    id: "facktorem",
    company: "Facktorem / Attempt (Startup)",
    role: "Mechanical Department Head",
    period: "Jul 2019 – Feb 2022",
    location: "Cairo, Egypt",
    highlights: [
      "Led mechanical R&D and prototyping across 10+ 3D-printer system iterations from concept to functional hardware.",
      "Engineered a redesigned print-head assembly that reduced mechanical vibration by 35%, directly improving print surface quality and reliability.",
      "Managed cross-functional engineering sprints with CAD simulation to deliver prototypes within 85% of planned budget.",
    ],
    stack: ["Mechatronics", "CAD Simulation", "3D Printing R&D", "Team Lead"],
  },
]

export const LEADERSHIP: LeadershipItem[] = [
  {
    organization: "Engineering For Kids — Egypt",
    role: "Technology & Robotics Instructor",
    period: "Sep 2023 – Jun 2024",
    summary:
      "Designed hands-on robotics, electronics, and Arduino workshops for students aged 7–14, turning complex STEM concepts into competitive project challenges.",
  },
  {
    organization: "Tots College",
    role: "Summer Camp Mentor",
    period: "Jun 2021 – Jun 2023",
    summary:
      "Guided young learners across science, tech, and creative programs while coordinating daily camp operations with fellow mentors.",
  },
  {
    organization: "Astronomy Club — BUE",
    role: "Academic Head",
    period: "2019 – 2021",
    summary:
      "Organized technical workshops, observation sessions, and student-led academic initiatives.",
  },
]
