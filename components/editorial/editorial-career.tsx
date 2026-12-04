"use client"

import * as React from "react"

import { DecryptedText } from "@/components/motion/decrypted-text"
import { EXPERIENCE } from "@/data/experience"
import { gsap, useGSAP } from "@/lib/gsap"

const CAREER_METRIC_CALLOUTS: Record<string, string> = {
  gogogrow: "ENTERPRISE CRM",
  taeyen: "3 PORTALS + AI OCR",
  somnia: "-40% LATENCY",
  facktorem: "-35% VIBRATION",
}

export function EditorialCareer() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const timelineRef = React.useRef<HTMLDivElement>(null)
  const railLineRef = React.useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = timelineRef.current
        const railLine = railLineRef.current
        if (!timeline) return

        if (railLine) {
          gsap.fromTo(
            railLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: timeline,
                start: "top 75%",
                end: "bottom 75%",
                scrub: 0.4,
              },
            }
          )
        }

        const chapters = timeline.querySelectorAll("[data-career-chapter]")
        chapters.forEach((chapter) => {
          const numeral = chapter.querySelector("[data-career-numeral]")
          const content = chapter.querySelector("[data-career-content]")

          if (numeral) {
            gsap.fromTo(
              numeral,
              { y: 24, opacity: 0.25 },
              {
                y: -12,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: chapter,
                  start: "top 85%",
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
                duration: 0.65,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: chapter,
                  start: "top 82%",
                  once: true,
                },
              }
            )
          }
        })
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="career-heading"
      className="scroll-mt-14 border-b border-border bg-background"
    >
      {/* Section Header Strip */}
      <div className="grid grid-cols-1 border-b border-border md:grid-cols-12">
        <div className="flex items-center px-5 py-4 md:col-span-4 md:border-r md:border-border md:px-10">
          <span className="font-mono text-xs tracking-widest text-brand-secondary uppercase">
            <DecryptedText
              text="02 // CAREER CHAPTERS"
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
            id="career-heading"
            className="font-sans text-2xl font-bold tracking-tight text-foreground md:text-3xl"
          >
            From mechatronic R&amp;D to enterprise platforms.
          </h2>
          <span className="hidden font-mono text-xs text-muted-foreground tabular-nums sm:inline">
            2019 — PRESENT
          </span>
        </div>
      </div>

      {/* Chapters with Vertical Electric-Cyan Progress Rail */}
      <div ref={timelineRef} className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-5 hidden w-px bg-border md:left-10 md:block"
        >
          <div
            ref={railLineRef}
            className="h-full w-full origin-top bg-brand-secondary shadow-[0_0_10px_var(--brand-secondary)]"
          />
        </div>

        <div className="divide-y divide-border">
          {EXPERIENCE.map((item, idx) => {
            const chapterNumber = String(idx + 1).padStart(2, "0")
            const metricCallout = CAREER_METRIC_CALLOUTS[item.id] ?? ""

            return (
              <article
                key={item.id}
                data-career-chapter
                className="grid grid-cols-1 md:grid-cols-12"
              >
                {/* Giant Scrubbed Index Numeral & Metric Callout */}
                <div className="flex flex-row items-baseline justify-between gap-4 px-5 py-8 md:col-span-4 md:flex-col md:justify-between md:border-r md:border-border md:py-12 md:pr-6 md:pl-14 lg:py-14 lg:pr-8 lg:pl-16">
                  <span
                    data-career-numeral
                    className="font-mono leading-none font-bold tracking-tighter text-foreground/90 tabular-nums select-none"
                    style={{ fontSize: "clamp(2.75rem, 7.5vw, 7.5rem)" }}
                  >
                    {chapterNumber}
                  </span>

                  <div className="flex flex-col items-end gap-1.5 md:items-start">
                    {metricCallout && (
                      <span className="inline-flex items-center border border-brand-secondary/40 bg-brand-secondary/10 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-widest text-brand-secondary uppercase">
                        {metricCallout}
                      </span>
                    )}
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {item.period}
                    </span>
                  </div>
                </div>

                {/* Chapter Details */}
                <div
                  data-career-content
                  className="flex flex-col justify-between gap-8 px-5 py-8 md:col-span-8 md:px-10 md:py-14"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h3 className="font-sans text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                          {item.company}
                        </h3>
                        {item.current && (
                          <span className="border border-primary/40 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium tracking-widest text-primary uppercase">
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-mono text-xs tracking-wider text-primary uppercase">
                        {item.role}
                      </p>
                    </div>

                    <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                      {item.location}
                    </span>
                  </div>

                  <ul className="space-y-3 border-l border-border pl-4 md:pl-6">
                    {item.highlights.map((highlight, hIdx) => (
                      <li
                        key={hIdx}
                        className="max-w-[66ch] text-sm leading-relaxed text-muted-foreground md:text-base"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-border bg-card/50 px-2.5 py-1 font-mono text-[11px] tracking-wider text-foreground uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
