export interface NavItem {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
  handle: string
}

export interface StackTraceStep {
  layer: string
  summary: string
}

export interface EducationItem {
  institution: string
  degree: string
  period: string
  details?: string
}

export const SITE = {
  name: "Omar Temsah",
  fullName: "Omar Tarek Temsah",
  monogram: "OTT",
  role: "Full-Stack Software Engineer",
  subtitle: "Senior Frontend · Backend-Focused · Embedded & IoT Roots",
  availability: "Open to Full-Time Roles · New Cairo / Remote",
  location: "First Settlement, New Cairo, Egypt",
  email: "omartemsah99@gmail.com",
  phone: "+20 114 439 6699",
  phoneHref: "+201144396699",
  // Drop your updated PDF in public/Omar-Temsah-CV.pdf and set "/Omar-Temsah-CV.pdf"
  resumeUrl: null as string | null,
  socials: {
    github: {
      label: "GitHub",
      href: "https://github.com/OmarTemsah99",
      handle: "github.com/OmarTemsah99",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/omar-temsah-3869501b7",
      handle: "linkedin.com/in/omar-temsah-3869501b7",
    },
  },
  navItems: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  hero: {
    headline: "Chaotic curiosity. Systematic execution.",
    lead: "I build full-stack web products across Next.js, NestJS, GraphQL, and TypeScript—backed by years shipping C++ embedded firmware and mechatronic hardware. Give me an ambiguous problem and I will map the system, break the bottleneck, and ship it.",
    dossierTitle: "Go..Go! Grow — Senior Frontend Developer",
    stackProgression: [
      {
        layer: "01 · Hardware & R&D",
        summary: "3D printer mechanics, vibration damping, CAD",
      },
      {
        layer: "02 · Embedded IoT",
        summary: "ESP32 firmware in C/C++, ESP-NOW, custom PCBs",
      },
      {
        layer: "03 · Backend & AI",
        summary: "NestJS, GraphQL, Prisma, PostgreSQL, AI pipelines",
      },
      {
        layer: "04 · Frontend Craft",
        summary: "Next.js, TypeScript, shadcn/ui, GSAP motion",
      },
    ] satisfies StackTraceStep[],
    metrics: [
      { value: "4+ yrs", label: "Hardware to cloud" },
      { value: "-40%", label: "Firmware latency" },
      { value: "5", label: "Production systems" },
    ],
  },
  about: {
    paragraphs: [
      "I am at my best where creative chaos meets disciplined architecture: exploring bold ideas fast, testing assumptions against real constraints, and turning messy edge cases into predictable, maintainable software.",
      "My path started in mechanical design and 3D-printer R&D, moved deep into C/C++ firmware, custom PCBs, and low-latency ESP32 sensor networks, and evolved into full-stack TypeScript engineering across Next.js, NestJS, GraphQL, and PostgreSQL.",
      "That hardware-to-cloud foundation shapes how I build web software today. Whether I am crafting an interactive UI, structuring relational schemas, wiring AI workflows, or debugging telecom and payment integrations, I treat every layer as one connected system—and operate on the belief that anything is buildable.",
    ],
    education: [
      {
        institution: "The British University in Egypt (BUE)",
        degree:
          "B.Sc. in Mechanical Engineering (Mechatronics, Robotics & Automation)",
        period: "2017 – 2022",
        details: "GPA 3.04 / 4.0 · Embedded Systems, Control & Product R&D",
      },
      {
        institution: "London South Bank University (LSBU)",
        degree: "B.Eng. in Mechanical Engineering (Dual Degree)",
        period: "2017 – 2022",
      },
    ] satisfies EducationItem[],
    awards: [
      "Winner — Injaz Egypt Competition",
      "Winner — BUE Startup Competition",
      "Runner-Up — Injaz Al-Arab (Regional)",
    ],
  },
} as const
