"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"

import { useLenis } from "@/components/editorial/lenis-provider"
import { DecryptedText } from "@/components/motion/decrypted-text"
import { PROJECTS, type Project } from "@/data/projects"
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

interface FilmstripMediaProps {
  project: Project
  isActive: boolean
}

function FilmstripMedia({ project, isActive }: FilmstripMediaProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const [isHovered, setIsHovered] = React.useState(false)
  const hasVideo = Boolean(project.media?.demoVideoUrl)
  const shouldPlay = hasVideo && (isHovered || isActive)

  React.useEffect(() => {
    const video = videoRef.current
    if (!video || !hasVideo) return

    if (shouldPlay) {
      const playPromise = video.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay may be blocked before interaction; hover will retry cleanly.
        })
      }
    } else {
      video.pause()
    }
  }, [shouldPlay, hasVideo])

  return (
    <div
      onPointerEnter={() => {
        if (hasVideo) setIsHovered(true)
      }}
      onPointerLeave={() => {
        if (hasVideo) setIsHovered(false)
      }}
      data-cursor={hasVideo ? "PLAY REEL" : "VIEW CASE"}
      className="group relative aspect-[16/10] w-full overflow-hidden border border-border bg-card lg:aspect-auto lg:h-full"
    >
      <div
        data-film-parallax
        className="relative h-full w-[112%] -translate-x-[6%] will-change-transform"
      >
        <Image
          src={project.coverImage}
          alt={`${project.title} — ${project.tagline}`}
          fill
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>

      {project.media?.demoVideoUrl && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${project.title} interactive demo reel`}
          className={cn(
            "pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300",
            shouldPlay ? "opacity-100" : "opacity-0"
          )}
        >
          <source
            src={`${project.media.demoVideoUrl}#t=0.5`}
            type="video/mp4"
          />
        </video>
      )}

      <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
        <span className="border border-border bg-background/85 px-2.5 py-1 font-mono text-[10px] tracking-widest text-foreground uppercase backdrop-blur-sm">
          {project.category}
        </span>
        {hasVideo && (
          <span className="inline-flex items-center gap-1.5 border border-brand-secondary/50 bg-background/85 px-2.5 py-1 font-mono text-[10px] tracking-widest text-brand-secondary uppercase backdrop-blur-sm">
            <Play className="size-2.5 fill-current" />
            {shouldPlay ? "REEL ACTIVE" : "HOVER REEL"}
          </span>
        )}
      </div>
    </div>
  )
}

export function EditorialFilmstrip() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const pinRef = React.useRef<HTMLDivElement>(null)
  const trackRef = React.useRef<HTMLDivElement>(null)
  const progressRef = React.useRef<HTMLDivElement>(null)
  const frameRefs = React.useRef<(HTMLElement | null)[]>([])
  const scrollTriggerRef = React.useRef<ScrollTrigger | null>(null)
  const activeIndexRef = React.useRef(0)

  const [activeIndex, setActiveIndex] = React.useState(0)
  const { scrollTo } = useLenis()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const pin = pinRef.current
          const track = trackRef.current
          if (!pin || !track) return

          const getDistance = () =>
            Math.max(0, track.scrollWidth - pin.clientWidth)

          const scrollTween = gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "top 56px",
              end: () => `+=${Math.max(getDistance(), 1)}`,
              pin: true,
              pinSpacing: true,
              scrub: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progressRef.current) {
                  gsap.set(progressRef.current, { scaleX: self.progress })
                }
                const nextIdx = Math.min(
                  PROJECTS.length - 1,
                  Math.max(0, Math.round(self.progress * (PROJECTS.length - 1)))
                )
                if (nextIdx !== activeIndexRef.current) {
                  activeIndexRef.current = nextIdx
                  setActiveIndex(nextIdx)
                }
              },
            },
          })

          scrollTriggerRef.current = scrollTween.scrollTrigger ?? null

          const parallaxEls = track.querySelectorAll("[data-film-parallax]")
          parallaxEls.forEach((el) => {
            gsap.fromTo(
              el,
              { xPercent: -4 },
              {
                xPercent: 4,
                ease: "none",
                scrollTrigger: {
                  containerAnimation: scrollTween,
                  trigger: el,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              }
            )
          })

          return () => {
            scrollTriggerRef.current = null
          }
        }
      )
    },
    { scope: sectionRef }
  )

  React.useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 1024px)")
    if (desktopMq.matches) return

    const frames = frameRefs.current.filter(
      (el): el is HTMLElement => el !== null
    )
    if (frames.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const index = frameRefs.current.indexOf(entry.target as HTMLElement)
          if (index !== -1) {
            activeIndexRef.current = index
            setActiveIndex(index)
          }
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: 0.1 }
    )

    for (const frame of frames) {
      observer.observe(frame)
    }

    return () => observer.disconnect()
  }, [])

  function handleJumpToFrame(index: number) {
    const st = scrollTriggerRef.current
    const track = trackRef.current
    const pin = pinRef.current
    const targetFrame = frameRefs.current[index]

    if (st && track && pin && targetFrame) {
      const maxX = Math.max(1, track.scrollWidth - pin.clientWidth)
      const trackStyle = window.getComputedStyle(track)
      const padLeft = Number.parseFloat(trackStyle.paddingLeft) || 0
      const frameOffset = Math.max(0, targetFrame.offsetLeft - padLeft)
      const ratio =
        index === PROJECTS.length - 1
          ? 1
          : Math.min(1, Math.max(0, frameOffset / maxX))
      const targetScrollY = st.start + (st.end - st.start) * ratio
      scrollTo(targetScrollY, { duration: 1.0 })
      return
    }

    if (targetFrame) {
      scrollTo(targetFrame, { offset: -64 })
      setActiveIndex(index)
    }
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="scroll-mt-14 border-b border-border bg-background"
    >
      <div
        ref={pinRef}
        className="relative flex flex-col lg:h-[calc(100svh-3.5rem)] lg:overflow-hidden"
      >
        {/* Pinned Top Rail */}
        <div className="shrink-0 border-b border-border bg-background">
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 md:px-10">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-widest text-brand-secondary uppercase">
                <DecryptedText
                  text="03 // SELECTED SYSTEMS"
                  animateOn="inViewHover"
                  effect="scramble"
                  sequential
                  speed={28}
                  hoverRadius={80}
                  scrambleColor="var(--brand-secondary)"
                />
              </span>
              <h2
                id="projects-heading"
                className="hidden font-sans text-base font-semibold tracking-tight text-foreground sm:block"
              >
                Five shipped production systems
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <nav
                aria-label="Project filmstrip quick-jump"
                className="hidden items-center gap-1 lg:flex"
              >
                {PROJECTS.map((project, idx) => {
                  const isCurrent = idx === activeIndex
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => handleJumpToFrame(idx)}
                      aria-label={`Jump to ${project.title}`}
                      aria-current={isCurrent ? "true" : undefined}
                      data-cursor="JUMP"
                      className={cn(
                        "px-2 py-1 font-mono text-[11px] tabular-nums transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                        isCurrent
                          ? "bg-primary font-semibold text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </button>
                  )
                })}
              </nav>

              <span className="font-mono text-xs font-semibold tracking-wider text-foreground tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(PROJECTS.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden h-[2px] w-full bg-border lg:block"
          >
            <div
              ref={progressRef}
              className="h-full w-full origin-left scale-x-0 bg-brand-secondary"
            />
          </div>
        </div>

        {/* Horizontal Track (Desktop) / Vertical Stack (Mobile & Reduced Motion) */}
        <div className="min-h-0 flex-1 overflow-x-clip lg:overflow-visible">
          <div
            ref={trackRef}
            className="flex flex-col divide-y divide-border lg:h-full lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:divide-y-0 lg:py-5 lg:pr-[12vw] lg:pl-10 xl:gap-10 xl:py-8 xl:pr-[14vw]"
          >
            {PROJECTS.map((project, idx) => {
              const frameNumber = String(idx + 1).padStart(2, "0")
              const isCurrent = idx === activeIndex

              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    frameRefs.current[idx] = el
                  }}
                  aria-label={project.title}
                  className="grid min-h-0 grid-cols-1 gap-6 px-5 py-10 md:px-10 lg:h-full lg:w-[86vw] lg:max-w-[1160px] lg:shrink-0 lg:grid-cols-12 lg:gap-0 lg:border lg:border-border lg:bg-card/25 lg:p-0 xl:w-[82vw]"
                >
                  {/* Visual Frame */}
                  <div className="min-h-0 lg:col-span-7 lg:border-r lg:border-border lg:p-4 xl:p-6">
                    <FilmstripMedia project={project} isActive={isCurrent} />
                  </div>

                  {/* Editorial Dossier */}
                  <div className="flex min-h-0 flex-col justify-between gap-4 px-0 lg:col-span-5 lg:p-6 xl:gap-6 xl:p-8">
                    <div className="space-y-3 xl:space-y-4">
                      <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5 font-mono text-[11px] tracking-widest uppercase xl:pb-3">
                        <span className="text-brand-secondary tabular-nums">
                          FRAME {frameNumber} /{" "}
                          {String(PROJECTS.length).padStart(2, "0")}
                        </span>
                        <div className="flex items-center gap-2.5 text-muted-foreground tabular-nums">
                          <span>{project.year}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-primary">{project.status}</span>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-sans text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:text-[1.85rem] xl:text-4xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs tracking-wider text-primary uppercase">
                          {project.tagline}
                        </p>
                      </div>

                      {project.metric && (
                        <div className="inline-flex border border-brand-secondary/40 bg-brand-secondary/10 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-widest text-brand-secondary uppercase">
                          {project.metric}
                        </div>
                      )}

                      <p className="max-w-[50ch] text-sm leading-relaxed text-muted-foreground lg:line-clamp-4 xl:line-clamp-none">
                        {project.summary}
                      </p>
                    </div>

                    <div className="space-y-4 border-t border-border pt-4 xl:space-y-5 xl:pt-5">
                      <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                        {project.techStack.slice(0, 6).map((tech) => (
                          <span key={tech} className="text-foreground/85">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <Link
                          href={`/projects/${project.id}`}
                          data-magnetic
                          data-cursor="VIEW CASE"
                          className="group inline-flex items-center gap-2 border border-primary bg-primary px-4 py-2.5 font-mono text-xs font-semibold tracking-widest text-primary-foreground uppercase transition-transform duration-150 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.97]"
                        >
                          <span>View Case Study</span>
                          <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </Link>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            data-cursor="OPEN"
                            className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                          >
                            Live URL
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
