import type { MetadataRoute } from "next"

import { SITE } from "@/data/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — ${SITE.role}`,
    short_name: SITE.monogram,
    description:
      "Senior Frontend & Full-Stack Software Engineer in New Cairo specializing in Next.js, NestJS, GraphQL, TypeScript, AI workflows, and ESP32 embedded systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#05080E",
    theme_color: "#006EC6",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  }
}
