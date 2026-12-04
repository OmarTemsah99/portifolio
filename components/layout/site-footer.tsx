import { AnimatedLogo } from "@/components/motion/animated-logo"
import { Separator } from "@/components/ui/separator"
import { SITE } from "@/data/site"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <AnimatedLogo variant="compact" />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                {SITE.fullName}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {SITE.location}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <a
              href={SITE.socials.github.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href={SITE.socials.linkedin.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="transition-colors hover:text-foreground"
            >
              Email
            </a>
            <span className="hidden font-mono text-xs text-muted-foreground sm:inline-flex sm:items-center sm:gap-2">
              <span className="inline-flex items-center gap-1">
                Theme
                <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[11px] text-foreground">
                  D
                </kbd>
              </span>
              <span className="inline-flex items-center gap-1">
                Notes
                <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[11px] text-foreground">
                  N
                </kbd>
              </span>
            </span>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col justify-between gap-2 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>
            © {year} {SITE.fullName} ({SITE.monogram}). Built with Next.js,
            shadcn/ui &amp; GSAP.
          </span>
          <span>Anything is buildable.</span>
        </div>
      </div>
    </footer>
  )
}
