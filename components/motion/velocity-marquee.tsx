"use client"

import * as React from "react"

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"

const MARQUEE_ITEMS = [
  "NEXT.JS",
  "NESTJS",
  "GRAPHQL",
  "TYPESCRIPT",
  "ESP32 / C++",
  "SHADCN/UI",
  "AI WORKFLOWS",
  "POSTGRESQL",
  "PRISMA ORM",
  "GSAP MOTION",
]

export function VelocityMarquee() {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const trackRef = React.useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current
        if (!track) return

        const loop = gsap.to(track, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        })

        const setSkew = gsap.quickTo(track, "skewX", {
          duration: 0.35,
          ease: "power3.out",
        })

        const setScale = gsap.quickTo(loop, "timeScale", {
          duration: 0.45,
          ease: "power2.out",
        })

        let resetTimer: number | undefined

        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const rawVelocity = self.getVelocity()
            const speedBoost = gsap.utils.clamp(
              1,
              4.5,
              1 + Math.abs(rawVelocity) / 450
            )
            const direction = rawVelocity < 0 ? -1 : 1
            const skew = gsap.utils.clamp(-6, 6, rawVelocity / 280)

            setScale(speedBoost * direction)
            setSkew(skew)

            if (resetTimer) window.clearTimeout(resetTimer)
            resetTimer = window.setTimeout(() => {
              setScale(1)
              setSkew(0)
            }, 140)
          },
        })

        return () => {
          if (resetTimer) window.clearTimeout(resetTimer)
        }
      })
    },
    { scope: containerRef }
  )

  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative overflow-hidden border-b border-border bg-card/45 py-4 select-none"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 will-change-transform"
      >
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] whitespace-nowrap text-muted-foreground uppercase sm:text-sm">
              {label}
            </span>
            <span
              className={
                idx % 2 === 0
                  ? "size-1.5 shrink-0 rounded-full bg-primary"
                  : "size-1.5 shrink-0 rounded-full bg-brand-secondary"
              }
            />
          </div>
        ))}
      </div>
    </div>
  )
}
