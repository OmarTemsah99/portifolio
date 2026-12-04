"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, ArrowUpRight, Video } from "lucide-react"

import { GitHubIcon } from "@/components/brand-icons"
import {
  CircularCarousel,
  type CarouselPreset,
  type CircularCarouselItem,
} from "@/components/motion/circular-carousel"
import { DecryptedText } from "@/components/motion/decrypted-text"
import { EngineerNote } from "@/components/providers/chaos-mode-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { PROJECTS, type ProjectStatus } from "@/data/projects"
import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type FilterValue = "all" | "production" | "open-source"

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "production", label: "Production" },
  { value: "open-source", label: "Open Source" },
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
  const [filter, setFilter] = React.useState<FilterValue>("all")
  const [preset, setPreset] = React.useState<CarouselPreset>("cylinder")
  const [activeCarouselIndex, setActiveCarouselIndex] = React.useState(0)
  const [jumpTarget, setJumpTarget] = React.useState<{
    index: number
    nonce: number
  } | null>(null)

  const filteredProjects = React.useMemo(() => {
    if (filter === "all") return PROJECTS
    if (filter === "production") {
      return PROJECTS.filter((p) => p.category === "production")
    }
    return PROJECTS.filter((p) => p.category !== "production")
  }, [filter])

  const carouselItems = React.useMemo<CircularCarouselItem[]>(
    () =>
      filteredProjects.map((project) => ({
        src: project.coverImage,
        alt: `${project.title} — ${project.tagline}`,
        title: project.title,
        subtitle: project.metric ?? project.tagline,
      })),
    [filteredProjects]
  )

  const safeIndex = Math.min(
    activeCarouselIndex,
    Math.max(filteredProjects.length - 1, 0)
  )
  const activeProject = filteredProjects[safeIndex] ?? filteredProjects[0]
  const activeStatusBadge = getStatusBadge(activeProject.status)
  const activeHasDemo = Boolean(
    activeProject.media?.demoVideoUrl || activeProject.media?.externalDemoUrl
  )

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = sectionRef.current?.querySelector(
          "[data-projects-heading]"
        )
        const stage = sectionRef.current?.querySelector("[data-carousel-stage]")
        const bar = sectionRef.current?.querySelector("[data-projects-bar]")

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

        if (bar) {
          gsap.fromTo(
            bar,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "expo.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: bar,
                start: "top 88%",
                once: true,
              },
            }
          )
        }
      })
    },
    { scope: sectionRef }
  )

  function handleFilterChange(value: string) {
    if (!value) return
    setFilter(value as FilterValue)
    setActiveCarouselIndex(0)
    setJumpTarget(null)
  }

  function handleQuickJump(index: number) {
    if (index === safeIndex) {
      router.push(`/projects/${filteredProjects[index].id}`)
      return
    }
    setActiveCarouselIndex(index)
    setJumpTarget((prev) => ({ index, nonce: (prev?.nonce ?? 0) + 1 }))
  }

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
              Spin the 3D ring or pick a project pill below. Click the front
              card to open its dedicated case study and demo video.
            </p>
            <EngineerNote>
              Consolidated into one unbounded 3D showcase—no duplicate grid.
              Side clicks spin to focus; front clicks open full case studies.
            </EngineerNote>
          </div>

          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <div className="flex flex-wrap items-center gap-2">
              <ToggleGroup
                type="single"
                variant="outline"
                size="sm"
                value={filter}
                onValueChange={handleFilterChange}
                aria-label="Filter projects in 3D carousel"
              >
                {FILTER_OPTIONS.map((opt) => {
                  const count =
                    opt.value === "all"
                      ? PROJECTS.length
                      : opt.value === "production"
                        ? PROJECTS.filter((p) => p.category === "production")
                            .length
                        : PROJECTS.filter((p) => p.category !== "production")
                            .length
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

              <ToggleGroup
                type="single"
                variant="outline"
                size="sm"
                value={preset}
                onValueChange={(value) => {
                  if (value) setPreset(value as CarouselPreset)
                }}
                aria-label="3D carousel geometry preset"
              >
                {PRESET_OPTIONS.map((opt) => (
                  <ToggleGroupItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <span className="font-mono text-[11px] text-muted-foreground">
              Drag, trackpad scroll, or click any card
            </span>
          </div>
        </div>
      </div>

      <div
        data-carousel-stage
        className="relative h-[460px] w-full sm:h-[550px]"
      >
        <CircularCarousel
          key={filter}
          items={carouselItems}
          preset={preset}
          intro="rise"
          cardWidth={320}
          aspectRatio={16 / 10}
          gap={30}
          speed={12}
          fadeColor="var(--background)"
          innerShade={0.68}
          cornerRadius={14}
          captions
          focusRequest={jumpTarget}
          onChange={(index) => setActiveCarouselIndex(index)}
          onItemClick={(_, index) => {
            if (index === safeIndex) {
              router.push(`/projects/${filteredProjects[index].id}`)
            }
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-10" data-projects-bar>
        <div className="mt-4 flex flex-col justify-between gap-6 py-4 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-2">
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
              {activeProject.metric && (
                <Badge variant="secondary" className="font-mono text-[11px]">
                  {activeProject.metric}
                </Badge>
              )}
              <span className="font-mono text-xs text-muted-foreground">
                {activeProject.role} · {activeProject.year}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {activeProject.title}
              </h3>
              <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
                {activeProject.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeProject.techStack.slice(0, 7).map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="font-mono text-[11px] text-muted-foreground"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {activeProject.repoUrl && (
              <Button variant="ghost" size="sm" asChild>
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <GitHubIcon data-icon="inline-start" />
                  Code
                </a>
              </Button>
            )}
            {activeProject.liveUrl && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live
                  <ArrowUpRight data-icon="inline-end" />
                </a>
              </Button>
            )}
            <Button size="lg" asChild>
              <Link href={`/projects/${activeProject.id}`}>
                {activeHasDemo ? (
                  <Video data-icon="inline-start" />
                ) : (
                  <ArrowRight data-icon="inline-start" />
                )}
                {activeHasDemo ? "Watch Demo & Case Study" : "Open Case Study"}
              </Link>
            </Button>
          </div>
        </div>

        <Separator className="my-5" />

        <div
          role="navigation"
          aria-label="Quick-jump project selector"
          className="flex flex-wrap items-center gap-2"
        >
          {filteredProjects.map((project, index) => {
            const isSelected = index === safeIndex
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => handleQuickJump(index)}
                aria-current={isSelected ? "true" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected
                    ? "border-primary bg-primary/12 font-semibold text-primary"
                    : "border-border bg-card/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                <span className="tabular-nums opacity-60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{project.title}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
