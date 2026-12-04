"use client"

import * as React from "react"
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons"
import { OrbitSvgIcon } from "@/components/motion/animated-icons"
import { AnimatedLogo } from "@/components/motion/animated-logo"
import { CountUp } from "@/components/motion/count-up"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import { EngineerNote } from "@/components/providers/chaos-mode-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { SITE } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"

export function HeroSection() {
  const heroRef = React.useRef<HTMLElement>(null)
  const gridRef = React.useRef<HTMLDivElement>(null)
  const leftColRef = React.useRef<HTMLDivElement>(null)
  const dossierWrapRef = React.useRef<HTMLDivElement>(null)
  const dossierCardRef = React.useRef<HTMLDivElement>(null)
  const glowOrbRef = React.useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headlineLines =
          heroRef.current?.querySelectorAll("[data-hero-line]")
        const copyItems = heroRef.current?.querySelectorAll("[data-hero-item]")
        const stackItems =
          heroRef.current?.querySelectorAll("[data-hero-stack]")

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } })

        if (copyItems && copyItems.length > 0) {
          tl.fromTo(
            copyItems[0],
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, clearProps: "transform,opacity" }
          )
        }

        if (headlineLines && headlineLines.length > 0) {
          tl.fromTo(
            headlineLines,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.12,
              clearProps: "transform,opacity",
            },
            "<0.08"
          )
        }

        if (copyItems && copyItems.length > 1) {
          tl.fromTo(
            Array.from(copyItems).slice(1),
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            "<0.2"
          )
        }

        if (dossierWrapRef.current) {
          tl.fromTo(
            dossierWrapRef.current,
            { x: 64, scale: 0.94, opacity: 0 },
            {
              x: 0,
              scale: 1,
              opacity: 1,
              duration: 0.9,
              clearProps: "transform,opacity",
            },
            0.15
          )
        }

        if (stackItems && stackItems.length > 0) {
          tl.fromTo(
            stackItems,
            { x: -24, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.07,
              clearProps: "transform,opacity",
            },
            0.35
          )
        }

        const parallaxTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        })

        if (gridRef.current) {
          parallaxTl.to(gridRef.current, { yPercent: 18, ease: "none" }, 0)
        }
        if (leftColRef.current) {
          parallaxTl.to(
            leftColRef.current,
            { y: -55, opacity: 0.35, ease: "none" },
            0
          )
        }
        if (dossierWrapRef.current) {
          parallaxTl.to(
            dossierWrapRef.current,
            { y: -95, rotation: -1.5, ease: "none" },
            0
          )
        }
      })

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const hero = heroRef.current
          const card = dossierCardRef.current
          const orb = glowOrbRef.current
          if (!hero || !card) return

          const rotX = gsap.quickTo(card, "rotationX", {
            duration: 0.45,
            ease: "power3.out",
          })
          const rotY = gsap.quickTo(card, "rotationY", {
            duration: 0.45,
            ease: "power3.out",
          })
          const orbX = orb
            ? gsap.quickTo(orb, "x", { duration: 0.65, ease: "power3.out" })
            : null
          const orbY = orb
            ? gsap.quickTo(orb, "y", { duration: 0.65, ease: "power3.out" })
            : null

          function onPointerMove(e: PointerEvent) {
            if (!hero) return
            const rect = hero.getBoundingClientRect()
            const nx = (e.clientX - rect.left) / rect.width - 0.5
            const ny = (e.clientY - rect.top) / rect.height - 0.5

            rotY(nx * 8)
            rotX(-ny * 8)

            if (orbX && orbY) {
              orbX(e.clientX - rect.left - 180)
              orbY(e.clientY - rect.top - 180)
            }
          }

          function onPointerLeave() {
            rotX(0)
            rotY(0)
          }

          hero.addEventListener("pointermove", onPointerMove)
          hero.addEventListener("pointerleave", onPointerLeave)

          return () => {
            hero.removeEventListener("pointermove", onPointerMove)
            hero.removeEventListener("pointerleave", onPointerLeave)
          }
        }
      )
    },
    { scope: heroRef }
  )

  return (
    <section
      id="top"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border py-16 md:py-24 lg:py-28"
    >
      <div
        ref={gridRef}
        aria-hidden="true"
        className="bg-engineering-grid pointer-events-none absolute -inset-12 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_75%)] opacity-65 will-change-transform"
      />

      <div
        ref={glowOrbRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 size-[360px] rounded-full bg-primary/15 opacity-55 blur-3xl will-change-transform"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div
          ref={leftColRef}
          className="flex flex-col gap-6 will-change-transform lg:col-span-7"
        >
          <div className="flex flex-wrap items-center gap-3" data-hero-item>
            <Badge
              variant="outline"
              className="gap-2 border-brand-secondary/35 bg-card/80 px-3 py-1 font-mono text-xs text-foreground"
            >
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-secondary opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-brand-secondary" />
              </span>
              {SITE.availability}
            </Badge>
          </div>

          <div className="flex flex-col gap-3">
            <p
              data-hero-item
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-primary uppercase"
            >
              <OrbitSvgIcon />
              <span>
                {SITE.name} · {SITE.role}
              </span>
            </p>
            <h1
              id="hero-heading"
              className="text-[clamp(2.45rem,5.6vw,4.7rem)] leading-[1.01] font-bold tracking-tight text-balance text-foreground"
            >
              <span className="block overflow-hidden">
                <span data-hero-line className="block will-change-transform">
                  Chaotic curiosity.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  data-hero-line
                  className="block text-primary will-change-transform"
                >
                  Systematic execution.
                </span>
              </span>
            </h1>
          </div>

          <p
            data-hero-item
            className="max-w-[60ch] text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
          >
            {SITE.hero.lead}
          </p>

          <EngineerNote>
            Press <kbd className="font-semibold text-foreground">N</kbd> anytime
            to toggle margin notes. &ldquo;Temsah&rdquo; means crocodile in
            Arabic—hence the OTT crocodile emblem on the right.
          </EngineerNote>

          <div
            className="flex flex-wrap items-center gap-3 pt-1"
            data-hero-item
          >
            <Button size="lg" asChild>
              <a href="#projects">
                Explore Projects
                <ArrowDownRight data-icon="inline-end" />
              </a>
            </Button>

            <Button variant="outline" size="lg" asChild>
              <a href="#contact">Get in Touch</a>
            </Button>

            {SITE.resumeUrl && (
              <Button variant="secondary" size="lg" asChild>
                <a href={SITE.resumeUrl} download>
                  <Download data-icon="inline-start" />
                  Resume
                </a>
              </Button>
            )}

            <div className="flex items-center gap-1.5 pl-1">
              <Button variant="ghost" size="icon" asChild>
                <a
                  href={SITE.socials.github.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                >
                  <GitHubIcon />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a
                  href={SITE.socials.linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <LinkedInIcon />
                </a>
              </Button>
            </div>
          </div>

          <div
            data-hero-item
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-xs text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-brand-secondary" />
              {SITE.location}
            </span>
            <span>·</span>
            <span>{SITE.subtitle}</span>
          </div>
        </div>

        <div
          ref={dossierWrapRef}
          className="will-change-transform [perspective:1100px] lg:col-span-5"
        >
          <div ref={dossierCardRef} className="will-change-transform">
            <SpotlightCard>
              <Card className="border-border/80 bg-card/90 shadow-2xl shadow-primary/5 backdrop-blur-sm">
                <CardHeader className="gap-3">
                  <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-lg border border-border/80 bg-background/80 px-6 py-6">
                    <svg
                      viewBox="0 0 280 140"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 size-full text-border/70"
                    >
                      <circle
                        cx="140"
                        cy="70"
                        r="56"
                        fill="none"
                        stroke="currentColor"
                        strokeDasharray="3 4"
                      />
                      <circle
                        cx="140"
                        cy="70"
                        r="88"
                        fill="none"
                        stroke="currentColor"
                        strokeOpacity="0.45"
                      />
                      <line
                        x1="0"
                        y1="70"
                        x2="280"
                        y2="70"
                        stroke="currentColor"
                        strokeOpacity="0.45"
                      />
                      <line
                        x1="140"
                        y1="0"
                        x2="140"
                        y2="140"
                        stroke="currentColor"
                        strokeOpacity="0.45"
                      />
                    </svg>

                    <AnimatedLogo
                      variant="hero"
                      className="relative z-10 max-w-[210px]"
                    />
                    <span className="relative z-10 mt-2 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                      Hover monogram · Specimen {SITE.monogram}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div>
                      <span className="font-mono text-[11px] text-brand-secondary uppercase">
                        System Dossier
                      </span>
                      <CardTitle className="text-sm font-semibold">
                        {SITE.fullName}
                      </CardTitle>
                    </div>
                    <Badge variant="secondary" className="font-mono">
                      {SITE.monogram}
                    </Badge>
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">
                    {SITE.hero.dossierTitle}
                  </p>
                </CardHeader>

                <CardContent className="flex flex-col gap-4">
                  <Separator />

                  <div className="flex flex-col gap-2">
                    {SITE.hero.stackProgression.map((step) => (
                      <div
                        key={step.layer}
                        data-hero-stack
                        className="flex flex-col gap-0.5 rounded-lg border border-border/70 bg-background/60 px-3 py-2"
                      >
                        <span className="font-mono text-[11px] font-medium text-primary">
                          {step.layer}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {step.summary}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex flex-col gap-0.5 rounded-lg bg-muted/50 px-2.5 py-2">
                      <span className="font-mono text-base font-bold text-foreground tabular-nums">
                        <CountUp to={4} suffix="+ yrs" />
                      </span>
                      <span className="text-[11px] leading-tight text-muted-foreground">
                        {SITE.hero.metrics[0].label}
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5 rounded-lg bg-muted/50 px-2.5 py-2">
                      <span className="font-mono text-base font-bold text-foreground tabular-nums">
                        <CountUp to={40} prefix="-" suffix="%" />
                      </span>
                      <span className="text-[11px] leading-tight text-muted-foreground">
                        {SITE.hero.metrics[1].label}
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5 rounded-lg bg-muted/50 px-2.5 py-2">
                      <span className="font-mono text-base font-bold text-foreground tabular-nums">
                        <CountUp to={9} />
                      </span>
                      <span className="text-[11px] leading-tight text-muted-foreground">
                        {SITE.hero.metrics[2].label}
                      </span>
                    </div>
                  </div>

                  <a
                    href="#projects"
                    className="inline-flex items-center justify-between rounded-lg border border-border bg-background/70 px-3 py-2 font-mono text-xs text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <span>Spin 3D project showcase</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </CardContent>
              </Card>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  )
}
