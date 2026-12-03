import type { Metadata } from "next"
import { Geist, JetBrains_Mono } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { SITE } from "@/data/site"
import { cn } from "@/lib/utils"
import "./globals.css"

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.role}`,
  description:
    "Full-Stack Software Engineer in New Cairo specializing in Next.js, NestJS, GraphQL, TypeScript, AI workflows, and ESP32 embedded systems.",
  keywords: [
    "Omar Temsah",
    "Omar Tarek Temsah",
    "Full-Stack Software Engineer",
    "Senior Frontend Developer",
    "Next.js",
    "NestJS",
    "GraphQL",
    "TypeScript",
    "Embedded Systems",
  ],
  openGraph: {
    title: `${SITE.name} — ${SITE.role}`,
    description:
      "Chaotic curiosity. Systematic execution. Full-stack TypeScript, NestJS, GraphQL, and embedded IoT engineering.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontSans.variable, jetbrainsMono.variable)}
    >
      <body className="min-h-svh bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <TooltipProvider delayDuration={250}>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
