"use client"

import * as React from "react"

import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons"
import { useLenis } from "@/components/editorial/lenis-provider"
import { REPLAY_INTRO_EVENT } from "@/components/editorial/ott-preloader"
import {
  AnimatedArrowUpRightIcon,
  AnimatedCopyCheckIcon,
  AnimatedDownloadIcon,
  AnimatedRotateIcon,
} from "@/components/motion/animated-icons"
import { AnimatedLogo } from "@/components/motion/animated-logo"
import { DecryptedText } from "@/components/motion/decrypted-text"
import { EditorialButton } from "@/components/motion/editorial-button"
import { SITE } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"

export function EditorialContact() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const [copiedField, setCopiedField] = React.useState<
    "email" | "phone" | null
  >(null)
  const { scrollTo } = useLenis()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = sectionRef.current?.querySelectorAll(
          "[data-contact-reveal]"
        )
        if (!items || items.length === 0) return

        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        )
      })
    },
    { scope: sectionRef }
  )

  async function copyValue(value: string, field: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev))
      }, 1800)
    } catch {
      // Clipboard API may be blocked in restricted contexts; direct links remain available.
    }
  }

  function handleReplayIntro() {
    scrollTo(0, { immediate: true })
    window.dispatchEvent(new CustomEvent(REPLAY_INTRO_EVENT))
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="scroll-mt-14 bg-background"
    >
      {/* Section Header Strip */}
      <div className="grid grid-cols-1 border-b border-border md:grid-cols-12">
        <div className="flex items-center px-5 py-4 md:col-span-4 md:border-r md:border-border md:px-10">
          <span className="font-mono text-xs tracking-widest text-brand-secondary uppercase">
            <DecryptedText
              text="05 // DIRECT DISPATCH"
              animateOn="inViewHover"
              effect="scramble"
              sequential
              speed={28}
              hoverRadius={80}
              scrambleColor="var(--brand-secondary)"
            />
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-4 px-5 py-4 md:col-span-8 md:px-10">
          <h2
            id="contact-heading"
            className="font-sans text-2xl font-bold tracking-tight text-foreground md:text-3xl"
          >
            Let&apos;s build something ambitious.
          </h2>
          <span className="hidden font-mono text-xs text-primary uppercase sm:inline">
            CAIRO · REMOTE
          </span>
        </div>
      </div>

      {/* Monumental Clickable Display Email */}
      <div
        data-contact-reveal
        className="border-b border-border px-5 py-16 md:px-10 md:py-24"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs tracking-widest uppercase">
          <span className="text-muted-foreground">
            CLICK TO COPY DIRECT EMAIL
          </span>
          <span className="inline-flex items-center gap-2 text-brand-secondary">
            <AnimatedCopyCheckIcon copied={copiedField === "email"} />
            {copiedField === "email" ? "COPIED TO CLIPBOARD" : "READY TO COPY"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => copyValue(SITE.email, "email")}
          data-cursor="COPY"
          aria-label={`Copy email address ${SITE.email}`}
          className="group block w-full text-left font-sans font-bold tracking-tighter break-words text-foreground transition-colors duration-150 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.995]"
          style={{
            fontSize: "clamp(1.15rem, 5.1vw, 5.25rem)",
            lineHeight: 1.04,
          }}
        >
          <DecryptedText
            text={SITE.email}
            animateOn="hover"
            effect="scramble"
            hoverRadius={120}
            speed={40}
            maxIterations={8}
            scrambleColor="var(--brand-secondary)"
            parentClassName="block"
          />
        </button>

        <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
          <EditorialButton
            variant="primary"
            size="md"
            href={`mailto:${SITE.email}`}
            label="Open Mail Client"
            iconRight={<AnimatedArrowUpRightIcon />}
            magnetic
          />

          {SITE.resumeUrl && (
            <EditorialButton
              variant="outline"
              size="md"
              href={SITE.resumeUrl}
              download="Omar-Temsah-CV.pdf"
              label="Download CV"
              iconLeft={<AnimatedDownloadIcon />}
              magnetic
            />
          )}

          <span className="font-mono text-xs text-muted-foreground">
            {SITE.availability}
          </span>
        </div>
      </div>

      {/* Clean Hairline Links Grid */}
      <div
        data-contact-reveal
        className="grid grid-cols-1 divide-y divide-border border-b border-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
      >
        <div className="flex flex-col justify-between gap-4 px-5 py-7 sm:border-r sm:border-b sm:border-border md:px-8 lg:border-r-0 lg:border-b-0">
          <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            PHONE / WHATSAPP
          </span>
          <div className="flex items-baseline justify-between gap-2">
            <a
              href={`tel:${SITE.phoneHref}`}
              className="font-mono text-sm font-semibold text-foreground tabular-nums transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {SITE.phone}
            </a>
            <button
              type="button"
              onClick={() => copyValue(SITE.phoneHref, "phone")}
              className="font-mono text-[11px] text-brand-secondary uppercase underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {copiedField === "phone" ? "COPIED" : "COPY"}
            </button>
          </div>
        </div>

        <a
          href={SITE.socials.github.href}
          target="_blank"
          rel="noreferrer"
          data-cursor="OPEN"
          className="group flex flex-col justify-between gap-4 px-5 py-7 transition-colors hover:bg-card/50 sm:border-b sm:border-border md:px-8 lg:border-b-0"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            <span className="inline-flex items-center gap-2">
              <GitHubIcon className="size-3.5 text-foreground" />
              GITHUB
            </span>
            <AnimatedArrowUpRightIcon className="size-3.5 text-muted-foreground group-hover:text-foreground" />
          </div>
          <span className="font-mono text-sm font-medium text-foreground">
            @OmarTemsah99
          </span>
        </a>

        <a
          href={SITE.socials.linkedin.href}
          target="_blank"
          rel="noreferrer"
          data-cursor="OPEN"
          className="group flex flex-col justify-between gap-4 px-5 py-7 transition-colors hover:bg-card/50 sm:border-r sm:border-border md:px-8 lg:border-r-0"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            <span className="inline-flex items-center gap-2">
              <LinkedInIcon className="size-3.5 text-primary" />
              LINKEDIN
            </span>
            <AnimatedArrowUpRightIcon className="size-3.5 text-muted-foreground group-hover:text-foreground" />
          </div>
          <span className="font-mono text-sm font-medium text-foreground">
            omar-temsah
          </span>
        </a>

        <div className="flex flex-col justify-between gap-4 px-5 py-7 md:px-8">
          <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            BASE LOCATION
          </span>
          <span className="font-mono text-sm font-medium text-foreground">
            {SITE.location}
          </span>
        </div>
      </div>

      {/* Closing Footer with Replay Intro */}
      <footer className="flex flex-col justify-between gap-6 px-5 py-8 sm:flex-row sm:items-center md:px-10 md:py-10">
        <div className="flex items-center gap-3">
          <AnimatedLogo variant="compact" />
          <div className="flex flex-col">
            <span className="font-mono text-xs font-semibold tracking-widest text-foreground uppercase">
              {SITE.fullName}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              Built with Next.js 16 · GSAP · Lenis · Semantic OKLCH
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <EditorialButton
            variant="outline"
            size="sm"
            onClick={handleReplayIntro}
            label="Replay Intro"
            iconLeft={<AnimatedRotateIcon />}
          />

          <EditorialButton
            variant="ghost"
            size="sm"
            onClick={() => scrollTo(0)}
            label="Back to Top"
            iconRight={<AnimatedArrowUpRightIcon className="-rotate-45" />}
          />
        </div>
      </footer>
    </section>
  )
}
