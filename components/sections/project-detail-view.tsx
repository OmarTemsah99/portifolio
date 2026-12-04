"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"

import { GitHubIcon } from "@/components/brand-icons"
import { useLenis } from "@/components/editorial/lenis-provider"
import { AnimateIcon } from "@/components/motion/animate-icon"
import {
  AnimatedArrowLeftIcon,
  AnimatedArrowRightIcon,
  AnimatedArrowUpRightIcon,
  AnimatedVideoIcon,
} from "@/components/motion/animated-icons"
import { AnimatedLogo } from "@/components/motion/animated-logo"
import { DecryptedText } from "@/components/motion/decrypted-text"
import { EditorialButton } from "@/components/motion/editorial-button"
import type { Project, ProjectStatus } from "@/data/projects"
import { SITE } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

function getStatusMeta(status: ProjectStatus) {
  switch (status) {
    case "live":
      return {
        label: "LIVE IN PRODUCTION",
        className:
          "border-brand-secondary/40 bg-brand-secondary/10 text-brand-secondary",
      }
    case "archived":
      return {
        label: "ARCHIVED",
        className: "border-border bg-muted/50 text-muted-foreground",
      }
    case "open-source":
      return {
        label: "OPEN SOURCE",
        className: "border-primary/40 bg-primary/10 text-primary",
      }
  }
}

interface ProjectDetailViewProps {
  project: Project
  prev: Project
  next: Project
  index: number
  total: number
}

export function ProjectDetailView({
  project,
  prev,
  next,
  index,
  total,
}: ProjectDetailViewProps) {
  const pageRef = React.useRef<HTMLDivElement>(null)
  const archTimelineRef = React.useRef<HTMLDivElement>(null)
  const archRailRef = React.useRef<HTMLDivElement>(null)
  const inversionSlabRef = React.useRef<HTMLDivElement>(null)
  const { scrollTo } = useLenis()

  const statusMeta = getStatusMeta(project.status)
  const caseNumber = String(index + 1).padStart(2, "0")
  const totalCount = String(total).padStart(2, "0")

  const videoUrl = project.media?.demoVideoUrl
  const externalDemoUrl = project.media?.externalDemoUrl
  const screenshots = project.media?.screenshots ?? []
  const outcomesList = [...project.highlights, ...project.outcomes]

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = pageRef.current
        if (!root) return

        // 1. Hero Entrance Timeline
        const heroMeta = root.querySelectorAll("[data-case-meta]")
        const heroLines = root.querySelectorAll("[data-case-line]")
        const heroCells = root.querySelectorAll("[data-case-cell]")

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } })

        if (heroMeta.length > 0) {
          tl.fromTo(
            heroMeta,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.05,
              clearProps: "transform,opacity",
            },
            0.04
          )
        }

        if (heroLines.length > 0) {
          tl.fromTo(
            heroLines,
            { yPercent: 108, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.09,
              clearProps: "transform,opacity",
            },
            0.1
          )
        }

        if (heroCells.length > 0) {
          tl.fromTo(
            heroCells,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
            0.24
          )
        }

        // 2. Full-bleed Media Showcase clipPath reveal + subtle parallax
        const mediaStage = root.querySelector("[data-case-media-stage]")
        if (mediaStage) {
          gsap.fromTo(
            mediaStage,
            { clipPath: "inset(3% 2% 3% 2%)", opacity: 0.4 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.9,
              ease: "expo.out",
              clearProps: "clipPath,opacity",
              scrollTrigger: {
                trigger: mediaStage,
                start: "top 88%",
                once: true,
              },
            }
          )
        }

        const parallaxMedia = root.querySelector("[data-case-parallax]")
        if (parallaxMedia) {
          gsap.fromTo(
            parallaxMedia,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: parallaxMedia,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          )
        }

        // 3. Challenge & Solution scrubbed word opacity
        const narrativeWords = root.querySelectorAll("[data-case-word]")
        if (narrativeWords.length > 0) {
          gsap.fromTo(
            narrativeWords,
            { opacity: 0.24 },
            {
              opacity: 1,
              stagger: 0.025,
              ease: "none",
              scrollTrigger: {
                trigger: root.querySelector("[data-case-narrative]"),
                start: "top 80%",
                end: "bottom 58%",
                scrub: 0.5,
              },
            }
          )
        }

        // 4. Architecture Chapter Rail + Scrubbed Index Numerals
        const archTimeline = archTimelineRef.current
        const archRail = archRailRef.current
        if (archTimeline && archRail) {
          gsap.fromTo(
            archRail,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: archTimeline,
                start: "top 75%",
                end: "bottom 75%",
                scrub: 0.4,
              },
            }
          )
        }

        const archRows = root.querySelectorAll("[data-arch-row]")
        archRows.forEach((row) => {
          const numeral = row.querySelector("[data-arch-numeral]")
          const content = row.querySelector("[data-arch-content]")

          if (numeral) {
            gsap.fromTo(
              numeral,
              { y: 20, opacity: 0.25 },
              {
                y: -10,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top 86%",
                  end: "center 45%",
                  scrub: 0.6,
                },
              }
            )
          }

          if (content) {
            gsap.fromTo(
              content,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: row,
                  start: "top 84%",
                  once: true,
                },
              }
            )
          }
        })

        // 5. Inverted Surface Outcomes & Stack Band
        const slab = inversionSlabRef.current
        if (slab) {
          gsap.fromTo(
            slab,
            { clipPath: "inset(2.5% 1.5% 2.5% 1.5%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: slab,
                start: "top 88%",
                end: "top 34%",
                scrub: 0.6,
              },
            }
          )

          const slabItems = slab.querySelectorAll("[data-inversion-item]")
          if (slabItems.length > 0) {
            gsap.fromTo(
              slabItems,
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                stagger: 0.05,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: slab,
                  start: "top 75%",
                  once: true,
                },
              }
            )
          }
        }
      })
    },
    { scope: pageRef }
  )

  return (
    <div ref={pageRef} className="bg-background text-foreground">
      {/* Top Telemetry Breadcrumb Rail */}
      <div className="grid grid-cols-1 border-b border-border md:grid-cols-12">
        <div
          data-case-meta
          className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5 md:col-span-4 md:border-r md:border-b-0 md:px-10"
        >
          <Link
            href="/#projects"
            data-magnetic
            className="group inline-flex items-center gap-2 font-mono text-xs tracking-widest text-foreground uppercase transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <AnimatedArrowLeftIcon className="size-3.5" />
            <span>Back to Work</span>
          </Link>

          <span className="font-mono text-xs text-brand-secondary tabular-nums">
            CASE {caseNumber} / {totalCount}
          </span>
        </div>

        <div
          data-case-meta
          className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 md:col-span-8 md:px-10"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-widest uppercase",
                statusMeta.className
              )}
            >
              {statusMeta.label}
            </span>
            <span className="border border-border px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
            {project.metric && (
              <span className="text-brand-secondary uppercase">
                {project.metric}
              </span>
            )}
            <span className="text-muted-foreground">{project.year}</span>
          </div>
        </div>
      </div>

      {/* Monumental Case Study Hero Spread */}
      <section
        aria-labelledby="case-study-title"
        className="grid grid-cols-1 border-b border-border lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between gap-8 px-5 py-10 md:px-10 md:py-14 lg:col-span-8 lg:border-r lg:border-border">
          <div className="space-y-5">
            <p
              data-case-meta
              className="font-mono text-xs tracking-widest text-brand-secondary uppercase"
            >
              <DecryptedText
                text={`00 // ${project.role}`}
                animateOn="inViewHover"
                effect="scramble"
                sequential
                speed={26}
                hoverRadius={80}
                scrambleColor="var(--brand-secondary)"
              />
            </p>

            <h1
              id="case-study-title"
              className="font-sans font-bold tracking-tight text-balance text-foreground"
              style={{
                fontSize: "clamp(2.25rem, 6.2vw, 5.75rem)",
                lineHeight: 0.96,
                letterSpacing: "-0.035em",
              }}
            >
              <span className="block overflow-hidden pb-1">
                <span data-case-line className="block">
                  {project.title}
                </span>
              </span>
            </h1>

            <p
              data-case-cell
              className="font-mono text-sm tracking-wider text-primary uppercase md:text-base"
            >
              {project.tagline}
            </p>
          </div>

          <p
            data-case-cell
            className="max-w-[64ch] border-t border-border pt-6 text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {project.summary}
          </p>
        </div>

        {/* Right Spec Ledger & Links */}
        <aside className="flex flex-col justify-between border-t border-border lg:col-span-4 lg:border-t-0">
          <div className="divide-y divide-border">
            <div className="px-5 py-3 font-mono text-[10px] tracking-widest text-muted-foreground uppercase md:px-8">
              SYSTEM TELEMETRY // DOSSIER
            </div>
            <div
              data-case-cell
              className="flex items-baseline justify-between gap-4 px-5 py-4 md:px-8"
            >
              <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                YEAR
              </span>
              <span className="font-mono text-xs font-medium text-foreground tabular-nums">
                {project.year}
              </span>
            </div>
            <div
              data-case-cell
              className="flex items-baseline justify-between gap-4 px-5 py-4 md:px-8"
            >
              <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                CATEGORY
              </span>
              <span className="font-mono text-xs font-medium text-foreground uppercase">
                {project.category}
              </span>
            </div>
            {project.metric && (
              <div
                data-case-cell
                className="flex items-baseline justify-between gap-4 px-5 py-4 md:px-8"
              >
                <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                  SIGNAL
                </span>
                <span className="font-mono text-xs font-semibold text-brand-secondary uppercase">
                  {project.metric}
                </span>
              </div>
            )}
          </div>

          <div
            data-case-cell
            className="flex flex-col divide-y divide-border border-t border-border"
          >
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-magnetic
                className="group relative flex items-center justify-between overflow-hidden bg-primary px-5 py-4 font-mono text-xs font-semibold tracking-widest text-primary-foreground uppercase transition-transform duration-150 before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-foreground before:transition-transform before:duration-250 before:ease-[var(--ease-out-quart)] hover:before:scale-y-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.985] md:px-8"
              >
                <span className="relative z-10 transition-colors duration-200 group-hover:text-background">
                  Visit Live Site
                </span>
                <AnimatedArrowUpRightIcon className="relative z-10 transition-colors duration-200 group-hover:text-background" />
              </a>
            )}
            {externalDemoUrl && (
              <AnimateIcon animateOnHover asSpan>
                <a
                  href={externalDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex items-center justify-between overflow-hidden bg-card/60 px-5 py-4 font-mono text-xs font-medium tracking-widest text-foreground uppercase transition-transform duration-150 before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-primary before:transition-transform before:duration-250 before:ease-[var(--ease-out-quart)] hover:before:scale-y-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.985] md:px-8"
                >
                  <span className="relative z-10 inline-flex items-center gap-2 transition-colors duration-200 group-hover:text-primary-foreground">
                    <AnimatedVideoIcon className="size-3.5" />
                    Watch External Demo
                  </span>
                  <AnimatedArrowUpRightIcon className="relative z-10 text-muted-foreground transition-colors duration-200 group-hover:text-primary-foreground" />
                </a>
              </AnimateIcon>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative flex items-center justify-between overflow-hidden bg-card/40 px-5 py-4 font-mono text-xs font-medium tracking-widest text-foreground uppercase transition-transform duration-150 before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-primary before:transition-transform before:duration-250 before:ease-[var(--ease-out-quart)] hover:before:scale-y-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.985] md:px-8"
              >
                <span className="relative z-10 inline-flex items-center gap-2 transition-colors duration-200 group-hover:text-primary-foreground">
                  <GitHubIcon className="size-3.5" />
                  View Source on GitHub
                </span>
                <AnimatedArrowUpRightIcon className="relative z-10 text-muted-foreground transition-colors duration-200 group-hover:text-primary-foreground" />
              </a>
            )}
          </div>
        </aside>
      </section>

      {/* Full-Bleed Media Showcase */}
      <section
        aria-label="Project media showcase"
        className="border-b border-border bg-card/20"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-3 font-mono text-[11px] tracking-widest uppercase md:px-10">
          <span className="text-brand-secondary">
            {videoUrl
              ? "DEMO REEL // PRODUCT WALKTHROUGH"
              : "PRODUCTION CAPTURE // LIVE INTERFACE"}
          </span>
          <span className="hidden text-muted-foreground sm:inline">
            FIG. {caseNumber} — {project.title}
          </span>
        </div>

        <div data-case-media-stage className="px-5 py-6 md:px-10 md:py-10">
          {videoUrl ? (
            <div className="overflow-hidden border border-border bg-black">
              <video
                controls
                playsInline
                preload="metadata"
                width={1280}
                height={720}
                aria-label={`${project.title} product demo video`}
                className="aspect-video w-full object-contain"
              >
                <source src={`${videoUrl}#t=0.5`} type="video/mp4" />
              </video>
            </div>
          ) : (
            <div className="overflow-hidden border border-border bg-card">
              <div data-case-parallax className="will-change-transform">
                <Image
                  src={project.coverImage}
                  alt={`${project.title} showcase screenshot`}
                  width={1280}
                  height={800}
                  priority
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>
          )}

          {screenshots.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden border border-border bg-card"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1280}
                    height={720}
                    className="aspect-video w-full object-cover object-top"
                  />
                  {shot.caption && (
                    <figcaption className="border-t border-border px-4 py-2.5 font-mono text-xs text-muted-foreground">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 01 & 02 // Challenge & Solution Spread */}
      <section
        data-case-narrative
        aria-label="Challenge and engineering solution"
        className="grid grid-cols-1 divide-y divide-border border-b border-border lg:grid-cols-2 lg:divide-x lg:divide-y-0"
      >
        <div className="flex flex-col gap-5 px-5 py-12 md:px-10 md:py-16">
          <span className="font-mono text-xs tracking-widest text-brand-secondary uppercase">
            <DecryptedText
              text="01 // THE CHALLENGE"
              animateOn="inViewHover"
              effect="scramble"
              sequential
              speed={28}
              hoverRadius={80}
              scrambleColor="var(--brand-secondary)"
            />
          </span>
          <h2 className="font-sans text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Problem Context
          </h2>
          <p className="max-w-[58ch] text-base leading-relaxed text-foreground md:text-lg">
            {project.challenge.split(" ").map((word, wIdx) => (
              <span key={`ch-${wIdx}`} data-case-word>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>

        <div className="flex flex-col gap-5 px-5 py-12 md:px-10 md:py-16">
          <span className="font-mono text-xs tracking-widest text-primary uppercase">
            <DecryptedText
              text="02 // ENGINEERING APPROACH"
              animateOn="inViewHover"
              effect="scramble"
              sequential
              speed={28}
              hoverRadius={80}
              scrambleColor="var(--primary)"
            />
          </span>
          <h2 className="font-sans text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            System Solution
          </h2>
          <p className="max-w-[58ch] text-base leading-relaxed text-foreground md:text-lg">
            {project.solution.split(" ").map((word, wIdx) => (
              <span key={`sol-${wIdx}`} data-case-word>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* 03 // System Architecture Chapters with Vertical Progress Rail */}
      <section
        aria-labelledby="architecture-heading"
        className="border-b border-border bg-background"
      >
        <div className="grid grid-cols-1 border-b border-border md:grid-cols-12">
          <div className="flex items-center px-5 py-4 md:col-span-4 md:border-r md:border-border md:px-10">
            <span className="font-mono text-xs tracking-widest text-brand-secondary uppercase">
              <DecryptedText
                text="03 // SYSTEM ARCHITECTURE"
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
              id="architecture-heading"
              className="font-sans text-2xl font-bold tracking-tight text-foreground md:text-3xl"
            >
              Structural subsystems &amp; execution.
            </h2>
            <span className="hidden font-mono text-xs text-muted-foreground tabular-nums sm:inline">
              {String(project.architectureNotes.length).padStart(2, "0")}{" "}
              MODULES
            </span>
          </div>
        </div>

        <div ref={archTimelineRef} className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-5 hidden w-px bg-border md:left-10 md:block"
          >
            <div
              ref={archRailRef}
              className="h-full w-full origin-top bg-brand-secondary shadow-[0_0_10px_var(--brand-secondary)]"
            />
          </div>

          <div className="divide-y divide-border">
            {project.architectureNotes.map((note, idx) => (
              <article
                key={note.title}
                data-arch-row
                className="grid grid-cols-1 md:grid-cols-12"
              >
                <div className="flex items-baseline justify-between gap-4 px-5 py-7 md:col-span-4 md:border-r md:border-border md:py-10 md:pr-6 md:pl-14 lg:pr-8 lg:pl-16">
                  <span
                    data-arch-numeral
                    className="font-mono leading-none font-bold tracking-tighter text-foreground/90 tabular-nums select-none"
                    style={{ fontSize: "clamp(2.5rem, 5.5vw, 5rem)" }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                    MODULE
                  </span>
                </div>

                <div
                  data-arch-content
                  className="flex flex-col justify-center gap-3 px-5 py-7 md:col-span-8 md:px-10 md:py-10"
                >
                  <h3 className="font-sans text-xl font-bold tracking-tight text-foreground md:text-2xl">
                    {note.title}
                  </h3>
                  <p className="max-w-[64ch] text-sm leading-relaxed text-muted-foreground md:text-base">
                    {note.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 // Inverted Surface Matrix: Contributions, Outcomes & Stack */}
      <section aria-labelledby="outcomes-heading" className="bg-background">
        <div ref={inversionSlabRef} className="bg-foreground text-background">
          <div className="grid grid-cols-1 border-b border-background/15 md:grid-cols-12">
            <div className="flex items-center px-5 py-5 md:col-span-4 md:border-r md:border-background/15 md:px-10">
              <span className="inline-flex bg-background px-2.5 py-1 font-mono text-xs font-semibold tracking-widest text-brand-secondary uppercase">
                <DecryptedText
                  text="04 // OUTCOMES & STACK"
                  animateOn="inViewHover"
                  effect="scramble"
                  sequential
                  speed={28}
                  hoverRadius={80}
                  scrambleColor="var(--brand-secondary)"
                />
              </span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-5 md:col-span-8 md:px-10">
              <h2
                id="outcomes-heading"
                className="font-sans text-2xl font-bold tracking-tight text-background md:text-3xl"
              >
                Shipped deliverables &amp; core stack.
              </h2>
              <span className="font-mono text-xs tracking-widest text-background/70 uppercase tabular-nums">
                {project.techStack.length} TECHNOLOGIES
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="divide-y divide-background/15 border-b border-background/15 lg:col-span-7 lg:border-r lg:border-b-0">
              {outcomesList.map((item, idx) => (
                <div
                  key={idx}
                  data-inversion-item
                  className="flex items-baseline gap-4 px-5 py-5 md:px-10 md:py-6"
                >
                  <span className="font-mono text-xs text-background/65 tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-background md:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-6 px-5 py-8 md:px-10 lg:col-span-5">
              <div className="space-y-4">
                <span className="font-mono text-xs tracking-widest text-background/70 uppercase">
                  TECHNOLOGY MATRIX
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      data-inversion-item
                      className="border border-background/20 bg-background/10 px-3 py-1.5 font-mono text-xs tracking-wider text-background uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-background/15 pt-5 font-mono text-xs tracking-wider text-background/75 uppercase">
                {project.role} · {project.year}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 // Adjacent Case-Study Split Navigation */}
      <nav
        aria-label="Adjacent projects"
        className="grid grid-cols-1 divide-y divide-border border-b border-border sm:grid-cols-2 sm:divide-x sm:divide-y-0"
      >
        <Link
          href={`/projects/${prev.id}`}
          data-cursor="PREV"
          className="group flex flex-col justify-between gap-3 px-5 py-8 transition-colors hover:bg-card/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:px-10 md:py-12"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <AnimatedArrowLeftIcon className="size-3.5" />
            Previous System
          </span>
          <div>
            <span className="block font-sans text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary md:text-3xl">
              {prev.title}
            </span>
            <span className="mt-1 block font-mono text-xs text-muted-foreground">
              {prev.tagline}
            </span>
          </div>
        </Link>

        <Link
          href={`/projects/${next.id}`}
          data-cursor="NEXT"
          className="group flex flex-col items-end justify-between gap-3 px-5 py-8 text-right transition-colors hover:bg-card/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:px-10 md:py-12"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Next System
            <AnimatedArrowRightIcon className="size-3.5" />
          </span>
          <div>
            <span className="block font-sans text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary md:text-3xl">
              {next.title}
            </span>
            <span className="mt-1 block font-mono text-xs text-muted-foreground">
              {next.tagline}
            </span>
          </div>
        </Link>
      </nav>

      {/* Closing Editorial Footer */}
      <footer className="flex flex-col justify-between gap-6 px-5 py-8 sm:flex-row sm:items-center md:px-10 md:py-10">
        <div className="flex items-center gap-3">
          <AnimatedLogo variant="compact" />
          <div className="flex flex-col">
            <span className="font-mono text-xs font-semibold tracking-widest text-foreground uppercase">
              {SITE.fullName}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              Case Study {caseNumber} / {totalCount}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <EditorialButton
            variant="ghost"
            size="sm"
            href="/#projects"
            label="All Projects"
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
    </div>
  )
}
