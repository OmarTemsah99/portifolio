"use client"

import * as React from "react"

import { useLenis } from "@/components/editorial/lenis-provider"
import { AnimateIcon } from "@/components/motion/animate-icon"
import {
  AnimatedArrowDownRightIcon,
  AnimatedDownloadIcon,
  CircuitSvgIcon,
  FrontendCraftIcon,
  HardwareGearIcon,
  TerminalSvgIcon,
} from "@/components/motion/animated-icons"
import { AnimatedLogo } from "@/components/motion/animated-logo"
import { DecryptedText } from "@/components/motion/decrypted-text"
import { EditorialButton } from "@/components/motion/editorial-button"
import { SITE } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"

const STACK_STAGE_ICONS = [
  HardwareGearIcon,
  CircuitSvgIcon,
  TerminalSvgIcon,
  FrontendCraftIcon,
] as const

export function EditorialHero() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const logoWrapRef = React.useRef<HTMLDivElement>(null)
  const { scrollTo } = useLenis()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = sectionRef.current
        if (!root) return

        const lines = root.querySelectorAll("[data-hero-line]")
        const meta = root.querySelectorAll("[data-hero-meta]")
        const cells = root.querySelectorAll("[data-hero-cell]")
        const metrics = root.querySelectorAll("[data-hero-metric]")

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } })

        if (meta.length > 0) {
          tl.fromTo(
            meta,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.05,
              clearProps: "transform,opacity",
            },
            0.05
          )
        }

        if (lines.length > 0) {
          tl.fromTo(
            lines,
            { yPercent: 108, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            0.12
          )
        }

        if (cells.length > 0) {
          tl.fromTo(
            cells,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
            0.35
          )
        }

        if (metrics.length > 0) {
          tl.fromTo(
            metrics,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
            0.45
          )
        }

        const logoWrap = logoWrapRef.current
        const isFinePointer = window.matchMedia(
          "(hover: hover) and (pointer: fine)"
        ).matches

        if (!logoWrap || !isFinePointer) return

        const moveX = gsap.quickTo(logoWrap, "x", {
          duration: 0.45,
          ease: "power3.out",
        })
        const moveY = gsap.quickTo(logoWrap, "y", {
          duration: 0.45,
          ease: "power3.out",
        })

        const onPointerMove = (event: PointerEvent) => {
          const rect = root.getBoundingClientRect()
          const normX = (event.clientX - rect.left) / rect.width - 0.5
          const normY = (event.clientY - rect.top) / rect.height - 0.5
          moveX(normX * 22)
          moveY(normY * 16)
        }

        const onPointerLeave = () => {
          moveX(0)
          moveY(0)
        }

        root.addEventListener("pointermove", onPointerMove, { passive: true })
        root.addEventListener("pointerleave", onPointerLeave)

        return () => {
          root.removeEventListener("pointermove", onPointerMove)
          root.removeEventListener("pointerleave", onPointerLeave)
        }
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="editorial-hero-title"
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-between border-b border-border bg-background"
    >
      {/* Top Swiss architectural meta rail */}
      <div className="grid grid-cols-1 border-b border-border md:grid-cols-12">
        <div
          data-hero-meta
          className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3 font-mono text-[11px] tracking-widest uppercase md:col-span-8 md:border-r md:border-b-0 md:px-10"
        >
          <span className="text-muted-foreground">
            {SITE.fullName} — {SITE.role}
          </span>
          <span className="hidden text-primary sm:inline">
            <DecryptedText
              text="PORTFOLIO // 2026"
              animateOn="hover"
              effect="flip"
              speed={35}
              scrambleColor="var(--brand-secondary)"
            />
          </span>
        </div>

        <div
          data-hero-meta
          className="flex items-center gap-2.5 px-5 py-3 font-mono text-[11px] tracking-wider text-foreground md:col-span-4 md:px-8"
        >
          <span
            aria-hidden="true"
            className="size-2 shrink-0 animate-pulse rounded-full bg-brand-secondary"
          />
          <span className="truncate">{SITE.availability}</span>
        </div>
      </div>

      {/* Main monumental Swiss spread */}
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-between px-5 py-8 md:px-10 lg:col-span-8 lg:border-r lg:border-border lg:py-10 xl:py-14">
          <div className="space-y-5 xl:space-y-6">
            <p
              data-hero-meta
              className="font-mono text-xs tracking-widest text-brand-secondary uppercase"
            >
              <DecryptedText
                text={`00 // ${SITE.subtitle}`}
                animateOn="inViewHover"
                effect="scramble"
                sequential
                speed={22}
                hoverRadius={85}
                maxIterations={8}
                scrambleColor="var(--brand-secondary)"
              />
            </p>

            <h1
              id="editorial-hero-title"
              className="font-sans font-bold text-foreground uppercase"
              style={{
                fontSize: "clamp(2.25rem, 7.6vw, 7.75rem)",
                lineHeight: 0.92,
                letterSpacing: "-0.04em",
              }}
            >
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  CHAOTIC
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  CURIOSITY.
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block text-primary">
                  SYSTEMATIC
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  EXECUTION.
                </span>
              </span>
            </h1>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-6 border-t border-border pt-6 sm:flex-row sm:items-end">
            <p
              data-hero-meta
              className="max-w-[54ch] text-sm leading-relaxed text-muted-foreground md:text-base"
            >
              {SITE.hero.lead}
            </p>

            <div
              data-hero-meta
              className="flex shrink-0 flex-wrap items-center gap-3"
            >
              <EditorialButton
                variant="primary"
                size="md"
                href="#projects"
                onClick={(event) => {
                  event.preventDefault()
                  scrollTo("#projects")
                }}
                label="Selected Work"
                iconRight={<AnimatedArrowDownRightIcon />}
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
            </div>
          </div>
        </div>

        {/* Right architectural cell: OTT Crocodile Monogram + 4-stage progression */}
        <div className="flex flex-col justify-between border-t border-border lg:col-span-4 lg:border-t-0">
          <div className="bg-engineering-grid relative flex flex-1 items-center justify-center overflow-hidden px-8 py-12">
            <div
              ref={logoWrapRef}
              data-cursor="OTT"
              className="w-full max-w-[280px] will-change-transform md:max-w-[320px]"
            >
              <AnimatedLogo variant="hero" className="w-full max-w-none" />
            </div>

            <span className="pointer-events-none absolute right-5 bottom-3 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
              FIG. 01 — OTT MARK
            </span>
          </div>

          <div className="border-t border-border">
            <div className="border-b border-border px-5 py-2.5 font-mono text-[10px] tracking-widest text-muted-foreground uppercase md:px-8">
              STACK TRACE // HARDWARE TO CLOUD
            </div>
            <div className="divide-y divide-border">
              {SITE.hero.stackProgression.map((step, idx) => {
                const StageIcon = STACK_STAGE_ICONS[idx] ?? FrontendCraftIcon
                return (
                  <AnimateIcon
                    key={step.layer}
                    animateOnHover
                    animateOnView
                    data-hero-cell
                    className="group flex items-start gap-3.5 px-5 py-3.5 transition-colors duration-150 hover:bg-card/40 md:px-8"
                  >
                    <StageIcon className="mt-0.5 size-5 shrink-0" />
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-[11px] font-medium tracking-wider text-brand-secondary uppercase">
                        <DecryptedText
                          text={step.layer}
                          animateOn="hover"
                          effect="scramble"
                          hoverRadius={70}
                          speed={35}
                          maxIterations={8}
                          scrambleColor="var(--primary)"
                        />
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {step.summary}
                      </span>
                    </div>
                  </AnimateIcon>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom hairline metrics strip */}
      <div className="grid grid-cols-1 divide-y divide-border border-t border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {SITE.hero.metrics.map((metric) => (
          <div
            key={metric.label}
            data-hero-metric
            className="flex flex-row items-baseline justify-between gap-2 px-5 py-3.5 sm:flex-col md:flex-row md:px-10 md:py-4"
          >
            <span className="font-mono text-lg font-bold tracking-tight text-foreground tabular-nums sm:text-xl md:text-3xl">
              {metric.value}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase md:text-xs">
              {metric.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
