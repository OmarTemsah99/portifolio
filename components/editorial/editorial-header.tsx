"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { useLenis } from "@/components/editorial/lenis-provider"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import {
  AnimatedDownloadIcon,
  AnimatedMenuIcon,
} from "@/components/motion/animated-icons"
import { AnimatedLogo } from "@/components/motion/animated-logo"
import { EditorialButton } from "@/components/motion/editorial-button"
import { ScrollProgress } from "@/components/motion/scroll-progress"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { SITE } from "@/data/site"
import { cn } from "@/lib/utils"

const EDITORIAL_NAV = [
  { index: "01", label: "ABOUT", href: "#about" },
  { index: "02", label: "CAREER", href: "#experience" },
  { index: "03", label: "WORK", href: "#projects" },
  { index: "04", label: "STACK", href: "#skills" },
  { index: "05", label: "CONTACT", href: "#contact" },
] as const

const CAIRO_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Etc/GMT-2",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
})

let clockCache = "--:--:--"
let clockInterval: number | null = null
const clockListeners = new Set<() => void>()

function updateClockCache() {
  const next = CAIRO_FORMATTER.format(new Date())
  if (next !== clockCache) {
    clockCache = next
    for (const listener of clockListeners) {
      listener()
    }
  }
}

function subscribeCairoClock(listener: () => void) {
  clockListeners.add(listener)
  if (typeof window !== "undefined") {
    if (clockCache === "--:--:--") {
      clockCache = CAIRO_FORMATTER.format(new Date())
    }
    if (clockInterval === null) {
      clockInterval = window.setInterval(updateClockCache, 1000)
    }
  }
  return () => {
    clockListeners.delete(listener)
    if (clockListeners.size === 0 && clockInterval !== null) {
      window.clearInterval(clockInterval)
      clockInterval = null
    }
  }
}

function getCairoClockSnapshot() {
  if (typeof window !== "undefined" && clockCache === "--:--:--") {
    clockCache = CAIRO_FORMATTER.format(new Date())
  }
  return clockCache
}

export function EditorialHeader() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const isProjectsRoute = pathname.startsWith("/projects")
  const { scrollTo } = useLenis()
  const [activeId, setActiveId] = React.useState<string>("")
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const cairoTime = React.useSyncExternalStore(
    subscribeCairoClock,
    getCairoClockSnapshot,
    () => "--:--:--"
  )

  React.useEffect(() => {
    if (!isHome) return

    const sectionIds = EDITORIAL_NAV.map((item) => item.href.slice(1))
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    )

    for (const el of elements) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [isHome])

  function handleNavClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    setSheetOpen(false)
    if (!isHome) return
    event.preventDefault()
    scrollTo(href, { offset: -56 })
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full items-center justify-between gap-4 px-5 md:px-10">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            onClick={(event) => {
              if (!isHome) return
              event.preventDefault()
              scrollTo(0)
            }}
            className="flex items-center gap-2.5 py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <AnimatedLogo variant="compact" />
            <span className="font-mono text-xs font-semibold tracking-widest text-foreground uppercase">
              {SITE.monogram}
            </span>
          </Link>

          <div
            aria-label="Cairo local time UTC+2"
            className="hidden items-center gap-2 border-l border-border pl-4 font-mono text-[11px] tracking-wider text-muted-foreground uppercase lg:flex"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-brand-secondary"
            />
            <span>CAIRO</span>
            <span className="text-foreground tabular-nums">{cairoTime}</span>
            <span>UTC+2</span>
          </div>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {EDITORIAL_NAV.map((item) => {
            const id = item.href.slice(1)
            const isActive =
              (isHome && activeId === id) ||
              (isProjectsRoute && id === "projects")
            const linkHref = isHome ? item.href : `/${item.href}`
            return (
              <Link
                key={item.href}
                href={linkHref}
                onClick={(event) => handleNavClick(event, item.href)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "group flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span
                  className={cn(
                    "text-[10px] transition-colors",
                    isActive
                      ? "text-brand-secondary"
                      : "text-muted-foreground/60 group-hover:text-brand-secondary"
                  )}
                >
                  {item.index}
                </span>
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {SITE.resumeUrl && (
            <EditorialButton
              variant="outline"
              size="sm"
              href={SITE.resumeUrl}
              target="_blank"
              label="CV"
              ariaLabel="Open Omar Temsah CV PDF"
              iconLeft={<AnimatedDownloadIcon className="size-3.5" />}
              className="hidden sm:inline-flex"
            />
          )}

          <ThemeToggle />

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                className="md:hidden"
                aria-label="Open navigation menu"
              >
                <AnimatedMenuIcon open={sheetOpen} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-6 p-6">
              <SheetHeader className="p-0 text-left">
                <SheetTitle className="flex items-center gap-2.5">
                  <AnimatedLogo variant="compact" />
                  <span className="font-mono text-xs tracking-widest uppercase">
                    {SITE.name}
                  </span>
                </SheetTitle>
                <SheetDescription className="font-mono text-xs">
                  CAIRO {cairoTime} UTC+2
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col border-t border-border"
              >
                {EDITORIAL_NAV.map((item) => {
                  const linkHref = isHome ? item.href : `/${item.href}`
                  return (
                    <Link
                      key={item.href}
                      href={linkHref}
                      onClick={(event) => handleNavClick(event, item.href)}
                      className="flex items-center justify-between border-b border-border py-3.5 font-mono text-xs tracking-widest text-foreground uppercase transition-colors hover:text-primary"
                    >
                      <span>{item.label}</span>
                      <span className="text-brand-secondary">{item.index}</span>
                    </Link>
                  )
                })}
              </nav>

              {SITE.resumeUrl && (
                <EditorialButton
                  variant="outline"
                  size="md"
                  href={SITE.resumeUrl}
                  download="Omar-Temsah-CV.pdf"
                  label="Download CV"
                  iconLeft={<AnimatedDownloadIcon />}
                  className="w-full"
                  onClick={() => setSheetOpen(false)}
                />
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <ScrollProgress />
    </header>
  )
}
