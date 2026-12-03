"use client"

import * as React from "react"
import { gsap, MOTION, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

interface SectionRevealProps {
  children: React.ReactNode
  className?: string
}

export function SectionReveal({ children, className }: SectionRevealProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = containerRef.current?.querySelectorAll("[data-reveal]")
        if (!targets || targets.length === 0) return

        gsap.fromTo(
          targets,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: MOTION.duration.base,
            ease: MOTION.ease.out,
            stagger: MOTION.stagger.tight,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: containerRef.current,
              start: MOTION.scrollStart,
              once: true,
            },
          }
        )
      })
    },
    { scope: containerRef }
  )

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  )
}
