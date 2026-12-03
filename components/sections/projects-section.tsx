"use client"

import * as React from "react"
import Image from "next/image"
import {
  ArrowUpRight,
  ExternalLink,
  Maximize2,
  Monitor,
  Play,
  Video,
} from "lucide-react"

import { GitHubIcon } from "@/components/brand-icons"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  PROJECTS,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
} from "@/data/projects"
import { gsap, MOTION, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type FilterValue = "all" | ProjectCategory

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "production", label: "Production" },
  { value: "full-stack", label: "Full-Stack" },
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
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
  const sectionRef = React.useRef<HTMLElement>(null)
  const [filter, setFilter] = React.useState<FilterValue>("all")
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(
    null
  )

  const filteredProjects = React.useMemo(() => {
    if (filter === "all") return PROJECTS
    return PROJECTS.filter((project) => project.category === filter)
  }, [filter])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = sectionRef.current?.querySelectorAll(
          "[data-project-card]"
        )
        if (!cards || cards.length === 0) return

        gsap.fromTo(
          cards,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: MOTION.duration.base,
            ease: MOTION.ease.out,
            stagger: MOTION.stagger.tight,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: MOTION.scrollStart,
              once: true,
            },
          }
        )
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-b border-border py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
              03 / Selected Work
            </span>
            <h2
              id="projects-heading"
              className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              Shipped systems, products &amp; experiments.
            </h2>
            <p className="max-w-[60ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              Click any card to expand full architecture notes, demo videos, and
              live interactive previews.
            </p>
          </div>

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

            return (
              <article key={project.id} data-project-card className="flex">
                <Card
                  className={cn(
                    "flex w-full flex-col justify-between transition-colors duration-150 hover:ring-primary/40",
                    hasPoster && "pt-0"
                  )}
                >
                  {hasPoster && project.media?.posterImage && (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Watch demo video and inspect ${project.title}`}
                      className="group/poster relative aspect-video w-full overflow-hidden rounded-t-xl border-b border-border bg-muted text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Image
                        src={project.media.posterImage}
                        alt={`${project.title} preview screenshot`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-300 ease-[var(--ease-out-quart)] group-hover/poster:scale-[1.02]"
                      />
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
                    </button>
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
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left transition-colors hover:text-primary focus-visible:underline focus-visible:outline-none"
                      >
                        {project.title}
                      </button>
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
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedProject(project)}
                    >
                      {hasVideo ? (
                        <Video data-icon="inline-start" />
                      ) : (
                        <Maximize2 data-icon="inline-start" />
                      )}
                      {hasVideo ? "Watch demo & details" : "Inspect details"}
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
              </article>
            )
          })}
        </div>
      </div>

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null)
        }}
      >
        <DialogContent className="max-h-[90svh] overflow-y-auto p-6 sm:max-w-4xl">
          {selectedProject && (
            <ProjectDetailContent
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}

function ProjectDetailContent({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const statusBadge = getStatusBadge(project.status)
  const videoUrl = project.media?.demoVideoUrl
  const posterImage = project.media?.posterImage
  const screenshots = project.media?.screenshots ?? []
  const canLivePreview = Boolean(
    project.media?.supportsLivePreview && project.liveUrl
  )

  return (
    <div className="flex flex-col gap-5">
      <DialogHeader className="pr-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className={cn("font-mono text-[11px]", statusBadge.className)}
          >
            {statusBadge.label}
          </Badge>
          {project.metric && (
            <Badge variant="secondary" className="font-mono text-[11px]">
              {project.metric}
            </Badge>
          )}
          <span className="font-mono text-xs text-muted-foreground">
            {project.role} · {project.year}
          </span>
        </div>

        <DialogTitle className="text-2xl font-bold tracking-tight">
          {project.title}
        </DialogTitle>
        <DialogDescription className="text-sm sm:text-base">
          {project.tagline}
        </DialogDescription>
      </DialogHeader>

      {videoUrl && canLivePreview && project.liveUrl ? (
        <Tabs defaultValue="demo" className="w-full">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <TabsList>
              <TabsTrigger value="demo">
                <Video />
                Demo Video
              </TabsTrigger>
              <TabsTrigger value="preview">
                <Monitor />
                Live Preview
              </TabsTrigger>
            </TabsList>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:underline"
            >
              <span>{project.liveUrl.replace("https://", "")}</span>
              <ExternalLink className="size-3" />
            </a>
          </div>

          <TabsContent value="demo" className="pt-2">
            <ProjectVideoPlayer
              key={project.id}
              src={videoUrl}
              poster={posterImage}
              title={project.title}
            />
          </TabsContent>

          <TabsContent value="preview" className="pt-2">
            <ProjectLivePreview url={project.liveUrl} title={project.title} />
          </TabsContent>
        </Tabs>
      ) : videoUrl ? (
        <ProjectVideoPlayer
          key={project.id}
          src={videoUrl}
          poster={posterImage}
          title={project.title}
        />
      ) : canLivePreview && project.liveUrl ? (
        <ProjectLivePreview url={project.liveUrl} title={project.title} />
      ) : null}

      {screenshots.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {screenshots.map((shot) => (
            <figure
              key={shot.src}
              className="overflow-hidden rounded-lg border border-border bg-muted/40"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1280}
                height={720}
                className="aspect-video w-full object-cover"
              />
              {shot.caption && (
                <figcaption className="px-3 py-1.5 font-mono text-xs text-muted-foreground">
                  {shot.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3">
        <p className="text-sm leading-relaxed text-foreground sm:text-base">
          {project.summary}
        </p>

        <Separator />

        <div className="flex flex-col gap-2.5">
          <h4 className="font-mono text-xs tracking-wider text-primary uppercase">
            Architecture &amp; Key Contributions
          </h4>
          <ul className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-secondary"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <h4 className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Stack
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="font-mono">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <DialogFooter className="-mx-6 mt-2 -mb-6 px-6 py-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Close
        </Button>
        {project.repoUrl && (
          <Button variant="secondary" asChild>
            <a href={project.repoUrl} target="_blank" rel="noreferrer">
              <GitHubIcon data-icon="inline-start" />
              View Source
            </a>
          </Button>
        )}
        {project.liveUrl && (
          <Button asChild>
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              Visit Live Site
              <ArrowUpRight data-icon="inline-end" />
            </a>
          </Button>
        )}
      </DialogFooter>
    </div>
  )
}

function ProjectVideoPlayer({
  src,
  poster,
  title,
}: {
  src: string
  poster?: string
  title: string
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-black">
      <video
        controls
        playsInline
        preload="metadata"
        width={1280}
        height={720}
        poster={poster}
        aria-label={`${title} product demo video`}
        className="aspect-video w-full object-contain"
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  )
}

function ProjectLivePreview({ url, title }: { url: string; title: string }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-background">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/50 px-3 py-2">
        <span className="truncate font-mono text-xs text-muted-foreground">
          {url}
        </span>
        <Button variant="ghost" size="xs" asChild>
          <a href={url} target="_blank" rel="noreferrer">
            Open in new tab
            <ExternalLink data-icon="inline-end" />
          </a>
        </Button>
      </div>
      <iframe
        src={url}
        title={`${title} live website preview`}
        loading="lazy"
        className="h-[380px] w-full bg-background sm:h-[430px]"
      />
      <p className="border-t border-border bg-muted/30 px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
        If the target domain blocks embedded frames via CSP, use &ldquo;Open in
        new tab&rdquo; above.
      </p>
    </div>
  )
}
