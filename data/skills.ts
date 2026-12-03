export interface SkillGroup {
  category: string
  items: string[]
}

export interface CertificationItem {
  title: string
  issuer: string
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      "TypeScript",
      "JavaScript",
      "C / C++",
      "Python",
      "Java",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Frontend",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "TanStack Query",
      "Zustand",
      "GSAP",
      "HeroUI",
      "Material UI",
      "Recharts",
      "GraphQL Codegen",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "NestJS",
      "Node.js",
      "Express.js",
      "GraphQL",
      "REST APIs",
      "JWT / OAuth / NextAuth",
      "Spring Boot",
      "Twilio",
      "Multer",
    ],
  },
  {
    category: "Databases & ORMs",
    items: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Prisma ORM",
      "TypeORM",
      "Mongoose",
      "Redis",
    ],
  },
  {
    category: "Embedded & IoT",
    items: [
      "ESP32",
      "ESP-NOW",
      "WebSockets",
      "Custom PCB Design",
      "HMI & Capacitive Sensing",
      "Arduino / AVR",
    ],
  },
  {
    category: "DevOps & Quality",
    items: [
      "Git & GitHub",
      "GitHub Actions (CI/CD)",
      "Vercel",
      "Docker",
      "Jest (TDD)",
      "Zod",
      "Postman",
      "Agile / Scrum",
    ],
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "Mastering Next.js 13 with TypeScript", issuer: "Code with Mosh" },
  { title: "React.js & TypeScript", issuer: "Code with Mosh" },
  { title: "Node.js Mastery", issuer: "Code with Mosh" },
  { title: "MongoDB Developer Certificate", issuer: "MongoDB University" },
  { title: "IoT Diploma", issuer: "IMT School" },
  { title: "Embedded Systems Diploma", issuer: "IMT School" },
  { title: "Spring Boot: Mastering the Fundamentals", issuer: "Coursework" },
]
