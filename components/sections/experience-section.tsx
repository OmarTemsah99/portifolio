"use client"

import * as React from "react"

import {
  CircuitSvgIcon,
  HardwareGearIcon,
} from "@/components/motion/animated-icons"
import { DecryptedText } from "@/components/motion/decrypted-text"
import { EngineerNote } from "@/components/providers/chaos-mode-provider"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { EXPERIENCE, LEADERSHIP } from "@/data/experience"
import { gsap, useGSAP } from "@/lib/gsap"

export function ExperienceSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const spineRef = React.useRef<HTMLDivElement>(null)
  const listRef = React.useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = sectionRef.current?.querySelector("[data-exp-heading]")
        const items = sectionRef.current?.querySelectorAll("[data-exp-item]")
        const dots = sectionRef.current?.querySelectorAll("[data-exp-dot]")
        const leaders = sectionRef.current?.querySelectorAll(
          "[data-leadership-card]"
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

        if (spineRef.current && listRef.current) {
          gsap.fromTo(
            spineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: listRef.current,
                start: "top 75%",
                end: "bottom 65%",
                scrub: 0.35,
              },
            }
          )
        }

        if (items && items.length > 0) {
          items.forEach((item, index) => {
            gsap.fromTo(
              item,
              { x: 48, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.75,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: item,
                  start: "top 82%",
                  once: true,
                },
              }
            )

            const dot = dots?.[index]
            if (dot) {
              gsap.fromTo(
                dot,
                { scale: 0.4, opacity: 0 },
                {
                  scale: 1,
                  opacity: 1,
                  duration: 0.5,
                  ease: "back.out(2)",
                  clearProps: "transform,opacity",
                  scrollTrigger: {
                    trigger: item,
                    start: "top 82%",
                    once: true,
                  },
                }
              )
            }
          })
        }

        if (leaders && leaders.length > 0) {
          gsap.fromTo(
            leaders,
            { y: 44, scale: 0.95, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.7,
              ease: "expo.out",
              stagger: 0.1,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: leaders[0],
                start: "top 86%",
                once: true,
              },
            }
          )
        }
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-b border-border py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-3" data-exp-heading>
          <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
            <DecryptedText text="02 / Experience" />
          </span>
          <h2
            id="experience-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            From prototypes &amp; PCBs to production web platforms.
          </h2>
          <EngineerNote>
            Five years moving up the abstraction ladder: 3D-printer mechanics →
            ESP32 C++ firmware → full-stack TypeScript &amp; Senior Frontend.
          </EngineerNote>
        </div>

        <ol
          ref={listRef}
          className="relative flex flex-col gap-12 border-l border-border/60 pl-6 md:pl-8"
        >
          <div
            ref={spineRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 -left-px w-[2px] origin-top bg-gradient-to-b from-brand-secondary via-primary to-primary/20 will-change-transform"
          />

          {EXPERIENCE.map((item) => (
            <li
              key={item.id}
              data-exp-item
              className="relative flex flex-col gap-4 will-change-transform"
            >
              <span
                data-exp-dot
                aria-hidden="true"
                className={
                  item.current
                    ? "absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-brand-secondary ring-4 ring-background md:-left-[37px]"
                    : "absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-primary ring-4 ring-background md:-left-[37px]"
                }
              />

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">
                      {item.role}
                    </h3>
                    {item.current && (
                      <Badge
                        variant="outline"
                        className="border-brand-secondary/40 font-mono text-[11px] text-brand-secondary"
                      >
                        Current
                      </Badge>
                    )}
                  </div>
                  <p className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                    {item.id === "somnia" && <CircuitSvgIcon />}
                    {item.id === "facktorem" && <HardwareGearIcon />}
                    <span>{item.company}</span>
                  </p>
                </div>

                <div className="flex flex-col font-mono text-xs text-muted-foreground sm:text-right">
                  <span className="tabular-nums">{item.period}</span>
                  <span>{item.location}</span>
                </div>
              </div>

              <ul className="flex max-w-[72ch] flex-col gap-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <Badge key={tech} variant="secondary" className="font-mono">
                    {tech}
                  </Badge>
                ))}
              </div>
            </li>
          ))}
        </ol>

        <Separator className="my-14" />

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              Mentorship &amp; Leadership
            </span>
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              Teaching engineering &amp; leading STEM communities
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {LEADERSHIP.map((entry) => (
              <div
                key={entry.organization}
                data-leadership-card
                className="flex flex-col gap-2 rounded-xl border border-border bg-card/60 p-4 will-change-transform"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-foreground">
                    {entry.role}
                  </span>
                  <span className="text-xs font-medium text-primary">
                    {entry.organization}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {entry.period}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {entry.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
