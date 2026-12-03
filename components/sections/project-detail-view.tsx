"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Monitor,
  Video,
} from "lucide-react"

import { GitHubIcon } from "@/components/brand-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Project, ProjectStatus } from "@/data/projects"
import { gsap, MOTION, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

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

interface ProjectDetailViewProps {
  project: Project
  prev: Project
  next: Project
}

export function ProjectDetailView({
  project,
  prev,
  next,
}: ProjectDetailViewProps) {
  const pageRef = React.useRef<HTMLDivElement>(null)
  const statusBadge = getStatusBadge(project.status)

  const videoUrl = project.media?.demoVideoUrl
  const posterImage = project.media?.posterImage
  const screenshots = project.media?.screenshots ?? []
  const canLivePreview = Boolean(
    project.media?.supportsLivePreview && project.liveUrl
  )
  const hasMediaStage = Boolean(
    videoUrl || canLivePreview || screenshots.length > 0
  )

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroItems = pageRef.current?.querySelectorAll("[data-case-hero]")
        if (heroItems && heroItems.length > 0) {
          gsap.fromTo(
            heroItems,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: MOTION.ease.snappy,
              stagger: 0.08,
              clearProps: "transform,opacity",
            }
          )
        }

        const revealBlocks =
          pageRef.current?.querySelectorAll("[data-case-reveal]")
        if (revealBlocks && revealBlocks.length > 0) {
          for (const block of revealBlocks) {
            gsap.fromTo(
              block,
              { y: 36, scale: 0.98, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.75,
                ease: MOTION.ease.snappy,
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: block,
                  start: "top 86%",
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
    <div
      ref={pageRef}
      className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16"
    >
      <div
        className="mb-8 flex flex-wrap items-center justify-between gap-4"
        data-case-hero
      >
        <Button variant="ghost" size="sm" asChild>
          <Link href="/#projects">
            <ArrowLeft data-icon="inline-start" />
            Back to all projects
          </Link>
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className={cn("font-mono text-xs", statusBadge.className)}
          >
            {statusBadge.label}
          </Badge>
          {project.metric && (
            <Badge variant="secondary" className="font-mono text-xs">
              {project.metric}
            </Badge>
          )}
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {project.year}
          </span>
        </div>
      </div>

      <header className="flex flex-col gap-5 pb-10" data-case-hero>
        <p className="font-mono text-xs tracking-wider text-primary uppercase">
          {project.role}
        </p>

        <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.04] font-bold tracking-tight text-balance text-foreground">
          {project.title}
        </h1>

        <p className="max-w-[65ch] text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
          {project.tagline}. {project.summary}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.liveUrl && (
            <Button size="lg" asChild>
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                Visit Live Site
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
          )}
          {project.repoUrl && (
            <Button variant="outline" size="lg" asChild>
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                <GitHubIcon data-icon="inline-start" />
                View Source on GitHub
              </a>
            </Button>
          )}
        </div>
      </header>

      {hasMediaStage && (
        <section
          aria-label="Project media showcase"
          className="mb-14"
          data-case-hero
        >
          {videoUrl && canLivePreview && project.liveUrl ? (
            <Tabs defaultValue="demo" className="w-full">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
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
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:underline"
                >
                  <span>{project.liveUrl.replace("https://", "")}</span>
                  <ExternalLink className="size-3.5" />
                </a>
              </div>

              <TabsContent value="demo">
                <CaseVideoPlayer
                  src={videoUrl}
                  poster={posterImage}
                  title={project.title}
                />
              </TabsContent>

              <TabsContent value="preview">
                <CaseLivePreview url={project.liveUrl} title={project.title} />
              </TabsContent>
            </Tabs>
          ) : videoUrl ? (
            <CaseVideoPlayer
              src={videoUrl}
              poster={posterImage}
              title={project.title}
            />
          ) : canLivePreview && project.liveUrl ? (
            <CaseLivePreview url={project.liveUrl} title={project.title} />
          ) : null}

          {screenshots.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-xl border border-border bg-muted/40"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1280}
                    height={720}
                    className="aspect-video w-full object-cover"
                  />
                  {shot.caption && (
                    <figcaption className="px-4 py-2 font-mono text-xs text-muted-foreground">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </section>
      )}

      <Separator className="my-10" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2" data-case-reveal>
        <Card>
          <CardHeader>
            <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
              01 / The Problem
            </span>
            <CardTitle className="text-xl">The Challenge</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {project.challenge}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <span className="font-mono text-xs tracking-wider text-primary uppercase">
              02 / Engineering Approach
            </span>
            <CardTitle className="text-xl">The Solution</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {project.solution}
            </p>
          </CardContent>
        </Card>
      </div>

      <section className="mt-12 flex flex-col gap-5" data-case-reveal>
        <div className="flex items-center gap-2">
          <Layers className="size-4 text-primary" />
          <h2 className="font-mono text-xs tracking-wider text-primary uppercase">
            03 / System Architecture
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {project.architectureNotes.map((note) => (
            <Card key={note.title} size="sm" className="bg-card/70">
              <CardHeader>
                <CardTitle className="text-base font-semibold">
                  {note.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {note.detail}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div
        className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12"
        data-case-reveal
      >
        <div className="flex flex-col gap-4 lg:col-span-7">
          <h2 className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
            04 / Key Contributions &amp; Outcomes
          </h2>
          <ul className="flex flex-col gap-3">
            {[...project.highlights, ...project.outcomes].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm leading-relaxed text-foreground sm:text-base"
              >
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-brand-secondary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <h2 className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Technology Stack
          </h2>
          <Card size="sm">
            <CardContent className="flex flex-wrap gap-2 pt-3">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="secondary" className="font-mono">
                  {tech}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator className="my-14" />

      <nav
        aria-label="Adjacent projects"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        data-case-reveal
      >
        <Link
          href={`/projects/${prev.id}`}
          className="group flex flex-col gap-1.5 rounded-xl border border-border bg-card/60 p-5 transition-colors hover:border-primary/50"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            Previous Project
          </span>
          <span className="text-lg font-semibold text-foreground group-hover:text-primary">
            {prev.title}
          </span>
          <span className="text-xs text-muted-foreground">{prev.tagline}</span>
        </Link>

        <Link
          href={`/projects/${next.id}`}
          className="group flex flex-col items-end gap-1.5 rounded-xl border border-border bg-card/60 p-5 text-right transition-colors hover:border-primary/50"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            Next Project
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="text-lg font-semibold text-foreground group-hover:text-primary">
            {next.title}
          </span>
          <span className="text-xs text-muted-foreground">{next.tagline}</span>
        </Link>
      </nav>
    </div>
  )
}

function CaseVideoPlayer({
  src,
  poster,
  title,
}: {
  src: string
  poster?: string
  title: string
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-black shadow-lg">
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

function CaseLivePreview({ url, title }: { url: string; title: string }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-background shadow-lg">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/50 px-4 py-2.5">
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
        className="h-[520px] w-full bg-background md:h-[620px]"
      />
      <p className="border-t border-border bg-muted/30 px-4 py-2 font-mono text-xs text-muted-foreground">
        If the target domain blocks embedded frames via CSP, use &ldquo;Open in
        new tab&rdquo; above.
      </p>
    </div>
  )
}
