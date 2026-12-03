"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { SITE } from "@/data/site"
import { gsap, MOTION, useGSAP } from "@/lib/gsap"

export function HeroSection() {
  const heroRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = heroRef.current?.querySelectorAll("[data-hero-item]")
        if (!items || items.length === 0) return

        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: MOTION.duration.base,
            ease: MOTION.ease.out,
            stagger: MOTION.stagger.tight,
            clearProps: "transform,opacity",
          }
        )
      })
    },
    { scope: heroRef }
  )

  return (
    <section
      id="top"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative border-b border-border py-20 md:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-engineering-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)] opacity-60"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-6 lg:col-span-7">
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

          <div className="flex flex-col gap-3" data-hero-item>
            <p className="font-mono text-xs tracking-wider text-primary uppercase">
              {SITE.name} · {SITE.role}
            </p>
            <h1
              id="hero-heading"
              className="text-[clamp(2.35rem,5.5vw,4.5rem)] leading-[1.03] font-bold tracking-tight text-balance text-foreground"
            >
              {SITE.hero.headline}
            </h1>
          </div>

          <p
            data-hero-item
            className="max-w-[60ch] text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
          >
            {SITE.hero.lead}
          </p>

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

        <div className="lg:col-span-5" data-hero-item>
          <Card className="border-border/80 bg-card/90 backdrop-blur-sm">
            <CardHeader className="gap-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-lg border border-border bg-background p-1.5">
                    <Image
                      src="/logo.webp"
                      alt={`${SITE.monogram} brand mark`}
                      width={36}
                      height={20}
                      priority
                      className="h-5 w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-xs text-brand-secondary uppercase">
                      System Dossier
                    </span>
                    <CardTitle className="text-sm font-semibold">
                      {SITE.fullName}
                    </CardTitle>
                  </div>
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

              <div className="flex flex-col gap-2.5">
                {SITE.hero.stackProgression.map((step) => (
                  <div
                    key={step.layer}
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
                {SITE.hero.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex flex-col gap-0.5 rounded-lg bg-muted/50 px-2.5 py-2"
                  >
                    <span className="font-mono text-base font-bold text-foreground tabular-nums">
                      {metric.value}
                    </span>
                    <span className="text-[11px] leading-tight text-muted-foreground">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#projects"
                className="inline-flex items-center justify-between rounded-lg border border-border bg-background/70 px-3 py-2 font-mono text-xs text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <span>Inspect LogyxCode_ &amp; Thruoo demos</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
