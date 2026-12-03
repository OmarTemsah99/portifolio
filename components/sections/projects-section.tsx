"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, ArrowUpRight, Monitor, Play, Video } from "lucide-react"

import { GitHubIcon } from "@/components/brand-icons"
import {
  CircularCarousel,
  type CarouselPreset,
  type CircularCarouselItem,
} from "@/components/motion/circular-carousel"
import { DecryptedText } from "@/components/motion/decrypted-text"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectStatus,
} from "@/data/projects"
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type FilterValue = "all" | ProjectCategory

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "production", label: "Production" },
  { value: "full-stack", label: "Full-Stack" },
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
]

const PRESET_OPTIONS: { value: CarouselPreset; label: string }[] = [
  { value: "cylinder", label: "Cylinder" },
  { value: "orbit", label: "Orbit" },
  { value: "panorama", label: "Panorama" },
]

function getStatusBadge(status: ProjectStatus) {
  switch (status) {
    case "live":
      return {
        label: "Live",
        className:
          "border-brand-secondary/40 bg-brand-secondary/10 text-brand-secondary",
      }
    case "archived":
      return {
        label: "Offline",
        className: "border-border bg-muted text-muted-foreground",
      }
    case "open-source":
      return {
        label: "Open Source",
        className: "border-primary/35 bg-primary/10 text-primary",
      }
  }
}

export function ProjectsSection() {
  const router = useRouter()
  const sectionRef = React.useRef<HTMLElement>(null)
  const hasFilteredRef = React.useRef(false)
  const [filter, setFilter] = React.useState<FilterValue>("all")
  const [preset, setPreset] = React.useState<CarouselPreset>("cylinder")
  const [activeCarouselIndex, setActiveCarouselIndex] = React.useState(0)

  const carouselItems = React.useMemo<CircularCarouselItem[]>(
    () =>
      PROJECTS.map((project) => ({
        src: project.coverImage,
        alt: `${project.title} — ${project.tagline}`,
        title: project.title,
        subtitle: project.metric ?? project.tagline,
      })),
    []
  )

  const activeCarouselProject = PROJECTS[activeCarouselIndex] ?? PROJECTS[0]
  const activeStatusBadge = getStatusBadge(activeCarouselProject.status)

  const filteredProjects = React.useMemo(() => {
    if (filter === "all") return PROJECTS
    return PROJECTS.filter((project) => project.category === filter)
  }, [filter])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = sectionRef.current?.querySelector(
          "[data-projects-heading]"
        )
        const stage = sectionRef.current?.querySelector("[data-carousel-stage]")
        const cards = sectionRef.current?.querySelectorAll(
          "[data-project-card]"
        )
        const posters = sectionRef.current?.querySelectorAll(
          "[data-poster-parallax]"
        )

        if (heading) {
          gsap.fromTo(
            heading,
            { clipPath: "inset(0 0 100% 0)", y: 36, opacity: 0 },
            {
              clipPath: "inset(0 0 0% 0)",
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "expo.out",
              clearProps: "transform,opacity,clipPath",
              scrollTrigger: {
                trigger: heading,
                start: "top 86%",
                once: true,
              },
            }
          )
        }

        if (stage) {
          gsap.fromTo(
            stage,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "expo.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: stage,
                start: "top 85%",
                once: true,
              },
            }
          )
        }

        if (cards && cards.length > 0) {
          gsap.set(cards, { y: 64, scale: 0.94, opacity: 0 })
          ScrollTrigger.batch(cards, {
            start: "top 88%",
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.8,
                ease: "expo.out",
                stagger: 0.12,
                overwrite: true,
                clearProps: "transform,opacity",
              })
            },
          })
        }

        if (posters && posters.length > 0) {
          for (const poster of posters) {
            gsap.fromTo(
              poster,
              { yPercent: -6, scale: 1.08 },
              {
                yPercent: 6,
                scale: 1.08,
                ease: "none",
                scrollTrigger: {
                  trigger: poster,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            )
          }
        }
      })
    },
    { scope: sectionRef }
  )

  useGSAP(
    () => {
      if (!hasFilteredRef.current) {
        hasFilteredRef.current = true
        return
      }

      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = sectionRef.current?.querySelectorAll(
          "[data-project-card]"
        )
        if (!cards || cards.length === 0) return

        gsap.fromTo(
          cards,
          { y: 28, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: "expo.out",
            stagger: 0.06,
            clearProps: "transform,opacity",
          }
        )

        ScrollTrigger.refresh()
      })
    },
    { scope: sectionRef, dependencies: [filter] }
  )

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-b border-border py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-3" data-projects-heading>
            <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
              <DecryptedText text="03 / Selected Work" />
            </span>
            <h2
              id="projects-heading"
              className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Shipped systems, products &amp; experiments.
            </h2>
            <p className="max-w-[60ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              Spin the 3D showcase or browse the index below. Click any focused
              project to open its full case study, demo video, and live preview.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <ToggleGroup
              type="single"
              variant="outline"
              size="sm"
              value={preset}
              onValueChange={(value) => {
                if (value) setPreset(value as CarouselPreset)
              }}
              aria-label="3D carousel layout preset"
            >
              {PRESET_OPTIONS.map((opt) => (
                <ToggleGroupItem key={opt.value} value={opt.value}>
                  {opt.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <span className="font-mono text-[11px] text-muted-foreground">
              Drag, scroll sideways, or click front card
            </span>
          </div>
        </div>
      </div>

      <div
        data-carousel-stage
        className="relative h-[460px] w-full sm:h-[540px]"
      >
        <CircularCarousel
          items={carouselItems}
          preset={preset}
          intro="rise"
          cardWidth={310}
          aspectRatio={16 / 10}
          gap={30}
          speed={12}
          fadeColor="var(--background)"
          innerShade={0.68}
          cornerRadius={14}
          captions
          onChange={(index) => setActiveCarouselIndex(index)}
          onItemClick={(_, index) => {
            if (index === activeCarouselIndex) {
              router.push(`/projects/${PROJECTS[index].id}`)
            }
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mt-4 flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className={cn(
                  "font-mono text-[11px]",
                  activeStatusBadge.className
                )}
              >
                {activeStatusBadge.label}
              </Badge>
              {activeCarouselProject.metric && (
                <Badge variant="secondary" className="font-mono text-[11px]">
                  {activeCarouselProject.metric}
                </Badge>
              )}
              <span className="font-mono text-xs text-muted-foreground">
                {activeCarouselProject.role}
              </span>
            </div>
            <div className="flex flex-wrap items-baseline gap-2.5">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {activeCarouselProject.title}
              </h3>
              <span className="text-sm text-muted-foreground">
                {activeCarouselProject.tagline}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeCarouselProject.repoUrl && (
              <Button variant="ghost" size="sm" asChild>
                <a
                  href={activeCarouselProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <GitHubIcon data-icon="inline-start" />
                  Code
                </a>
              </Button>
            )}
            {activeCarouselProject.liveUrl && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={activeCarouselProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live
                  <ArrowUpRight data-icon="inline-end" />
                </a>
              </Button>
            )}
            <Button size="sm" asChild>
              <Link href={`/projects/${activeCarouselProject.id}`}>
                {activeCarouselProject.media?.demoVideoUrl ? (
                  <Video data-icon="inline-start" />
                ) : (
                  <ArrowRight data-icon="inline-start" />
                )}
                {activeCarouselProject.media?.demoVideoUrl
                  ? "Watch Demo & Case Study"
                  : "Open Case Study"}
              </Link>
            </Button>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h3 className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Complete Project Index ({filteredProjects.length})
          </h3>

          <ToggleGroup
            type="single"
            variant="outline"
            size="sm"
            value={filter}
            onValueChange={(value) => {
              if (value) setFilter(value as FilterValue)
            }}
            aria-label="Filter projects by category"
            className="flex-wrap"
          >
            {FILTER_OPTIONS.map((opt) => {
              const count =
                opt.value === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === opt.value).length
              return (
                <ToggleGroupItem key={opt.value} value={opt.value}>
                  <span>{opt.label}</span>
                  <span className="font-mono text-[11px] tabular-nums opacity-70">
                    {count}
                  </span>
                </ToggleGroupItem>
              )
            })}
          </ToggleGroup>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const statusBadge = getStatusBadge(project.status)
            const hasVideo = Boolean(project.media?.demoVideoUrl)
            const hasPoster = Boolean(project.media?.posterImage)
            const detailHref = `/projects/${project.id}`

            return (
              <article
                key={project.id}
                data-project-card
                className="flex will-change-transform"
              >
                <SpotlightCard className="flex w-full">
                  <Card
                    className={cn(
                      "flex w-full flex-col justify-between transition-colors duration-150 hover:ring-primary/45",
                      hasPoster && "pt-0"
                    )}
                  >
                    {hasPoster && project.media?.posterImage && (
                      <Link
                        href={detailHref}
                        aria-label={`Open ${project.title} case study and demo video`}
                        className="group/poster relative aspect-video w-full overflow-hidden rounded-t-xl border-b border-border bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div
                          data-poster-parallax
                          className="relative size-full will-change-transform"
                        >
                          <Image
                            src={project.media.posterImage}
                            alt={`${project.title} preview screenshot`}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover transition-transform duration-300 ease-[var(--ease-out-quart)] group-hover/poster:scale-[1.03]"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-transparent" />
                        <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
                          {hasVideo && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-background/85 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground backdrop-blur-sm">
                              <Play className="size-3 fill-brand-secondary text-brand-secondary" />
                              Demo Video Ready
                            </span>
                          )}
                          {project.media?.supportsLivePreview &&
                            project.liveUrl && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-background/85 px-2.5 py-1 font-mono text-[11px] text-muted-foreground backdrop-blur-sm">
                                <Monitor className="size-3 text-primary" />
                                Live Preview
                              </span>
                            )}
                        </div>
                      </Link>
                    )}

                    <CardHeader>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge
                            variant="outline"
                            className={cn(
                              "font-mono text-[11px]",
                              statusBadge.className
                            )}
                          >
                            {statusBadge.label}
                          </Badge>
                          {project.metric && (
                            <Badge
                              variant="secondary"
                              className="font-mono text-[11px]"
                            >
                              {project.metric}
                            </Badge>
                          )}
                        </div>
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">
                          {project.year}
                        </span>
                      </div>

                      <CardTitle className="pt-1 text-xl font-semibold tracking-tight">
                        <Link
                          href={detailHref}
                          className="transition-colors hover:text-primary focus-visible:underline focus-visible:outline-none"
                        >
                          {project.title}
                        </Link>
                      </CardTitle>
                      <CardDescription>{project.tagline}</CardDescription>
                    </CardHeader>

                    <CardContent className="flex flex-1 flex-col justify-between gap-4">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {project.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 6).map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="font-mono text-[11px] text-muted-foreground"
                          >
                            {tech}
                          </Badge>
                        ))}
                        {project.techStack.length > 6 && (
                          <Badge
                            variant="outline"
                            className="font-mono text-[11px] text-muted-foreground"
                          >
                            +{project.techStack.length - 6}
                          </Badge>
                        )}
                      </div>
                    </CardContent>

                    <CardFooter className="justify-between gap-2">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={detailHref}>
                          {hasVideo ? (
                            <Video data-icon="inline-start" />
                          ) : (
                            <ArrowRight data-icon="inline-start" />
                          )}
                          {hasVideo
                            ? "Watch demo & case study"
                            : "Open case study"}
                        </Link>
                      </Button>

                      <div className="flex items-center gap-1.5">
                        {project.repoUrl && (
                          <Button variant="ghost" size="icon-sm" asChild>
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} GitHub repository`}
                            >
                              <GitHubIcon />
                            </a>
                          </Button>
                        )}
                        {project.liveUrl && (
                          <Button variant="outline" size="sm" asChild>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Live
                              <ArrowUpRight data-icon="inline-end" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardFooter>
                  </Card>
                </SpotlightCard>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
