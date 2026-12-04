import type { Metadata, Viewport } from "next"
import { Geist, JetBrains_Mono } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { SITE } from "@/data/site"
import { SITE_URL, SITE_URL_OBJECT } from "@/lib/site-url"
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

const SITE_DESCRIPTION =
  "Senior Frontend & Full-Stack Software Engineer in New Cairo shipping production TypeScript platforms with Next.js, NestJS, GraphQL, AI/MCP workflows, and ESP32 embedded systems."

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05080E" },
    { media: "(prefers-color-scheme: light)", color: "#FAFCFE" },
  ],
  colorScheme: "dark light",
}

export const metadata: Metadata = {
  metadataBase: SITE_URL_OBJECT,
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: `${SITE.name} Portfolio`,
  authors: [{ name: SITE.fullName, url: SITE_URL }],
  creator: SITE.fullName,
  publisher: SITE.fullName,
  alternates: {
    canonical: "/",
  },
  category: "technology",
  keywords: [
    "Omar Temsah",
    "Omar Tarek Temsah",
    "Senior Frontend Developer",
    "Full-Stack Software Engineer",
    "Next.js",
    "NestJS",
    "GraphQL",
    "TypeScript",
    "AI Workflows",
    "MCP Server",
    "Embedded Systems",
    "ESP32",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${SITE.name} (${SITE.monogram})`,
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE_DESCRIPTION,
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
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
