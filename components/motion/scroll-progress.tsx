"use client"

import * as React from "react"
import { usePathname } from "next/navigation"

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"

export function ScrollProgress() {
  const barRef = React.useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!barRef.current) return

        gsap.fromTo(
          barRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.15,
              invalidateOnRefresh: true,
            },
          }
        )

        ScrollTrigger.refresh()
      })
    },
    { dependencies: [pathname], revertOnUpdate: true }
  )

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-primary via-brand-secondary to-primary shadow-[0_0_12px_var(--brand-secondary)]"
      />
    </div>
  )
}
