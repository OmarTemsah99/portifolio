"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Download, Menu } from "lucide-react"

import { ThemeToggle } from "@/components/layout/theme-toggle"
import { ChaosSparkIcon } from "@/components/motion/animated-icons"
import { AnimatedLogo } from "@/components/motion/animated-logo"
import { ScrollProgress } from "@/components/motion/scroll-progress"
import { useChaosMode } from "@/components/providers/chaos-mode-provider"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { SITE } from "@/data/site"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const pathname = usePathname()
  const { notesMode, toggleNotesMode } = useChaosMode()
  const [activeId, setActiveId] = React.useState<string>("")
  const [sheetOpen, setSheetOpen] = React.useState(false)

  const isProjectPage = pathname.startsWith("/projects")

  React.useEffect(() => {
    if (pathname !== "/") {
      return
    }

    const sectionIds = SITE.navItems.map((item) => item.href.replace("#", ""))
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
  }, [pathname])

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <AnimatedLogo variant="compact" />
          <span className="text-sm font-semibold tracking-tight text-foreground">
            {SITE.name}
          </span>
          <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
            / {SITE.monogram}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {SITE.navItems.map((item) => {
            const id = item.href.replace("#", "")
            const isActive = isProjectPage ? id === "projects" : activeId === id
            return (
              <Link
                key={item.href}
                href={`/${item.href}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "font-medium text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant={notesMode ? "secondary" : "ghost"}
                size="sm"
                aria-pressed={notesMode}
                onClick={toggleNotesMode}
                className={cn(
                  "hidden font-mono text-xs sm:inline-flex",
                  notesMode &&
                    "border border-brand-secondary/50 text-brand-secondary"
                )}
              >
                <ChaosSparkIcon active={notesMode} data-icon="inline-start" />
                Notes
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <span>Engineer margin notes</span>
              <kbd className="rounded bg-background/20 px-1 py-0.5 font-mono text-[10px]">
                N
              </kbd>
            </TooltipContent>
          </Tooltip>

          <ThemeToggle />

          {SITE.resumeUrl && (
            <Button
              variant="outline"
              size="sm"
              asChild
              className="hidden sm:inline-flex"
            >
              <a href={SITE.resumeUrl} download>
                <Download data-icon="inline-start" />
                Resume
              </a>
            </Button>
          )}

          <Button size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/#contact">Get in Touch</Link>
          </Button>

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                className="md:hidden"
                aria-label="Open navigation menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-6 p-6">
              <SheetHeader className="p-0 text-left">
                <SheetTitle className="flex items-center gap-2.5">
                  <AnimatedLogo variant="compact" />
                  <span>{SITE.name}</span>
                </SheetTitle>
                <SheetDescription>{SITE.role}</SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1"
              >
                {SITE.navItems.map((item, idx) => (
                  <Link
                    key={item.href}
                    href={`/${item.href}`}
                    onClick={() => setSheetOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      0{idx + 1}
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-2">
                <Button
                  type="button"
                  variant={notesMode ? "secondary" : "outline"}
                  aria-pressed={notesMode}
                  onClick={toggleNotesMode}
                >
                  <ChaosSparkIcon active={notesMode} data-icon="inline-start" />
                  {notesMode ? "Notes Mode: ON" : "Notes Mode: OFF"}
                </Button>
                {SITE.resumeUrl && (
                  <Button variant="outline" asChild>
                    <a
                      href={SITE.resumeUrl}
                      download
                      onClick={() => setSheetOpen(false)}
                    >
                      <Download data-icon="inline-start" />
                      Download Resume
                    </a>
                  </Button>
                )}
                <Button asChild>
                  <Link href="/#contact" onClick={() => setSheetOpen(false)}>
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <ScrollProgress />
    </header>
  )
}
