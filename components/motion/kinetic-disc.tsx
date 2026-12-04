"use client"

import * as React from "react"

import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export function KineticDisc({ className }: { className?: string }) {
  const discRef = React.useRef<HTMLDivElement>(null)
  const ringTextRef = React.useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!ringTextRef.current) return
        gsap.to(ringTextRef.current, {
          rotation: 360,
          duration: 28,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
        })
      })
    },
    { scope: discRef }
  )

  return (
    <div
      ref={discRef}
      className={cn(
        "relative flex aspect-square w-full max-w-[360px] items-center justify-center rounded-full border-2 border-foreground/20 bg-card shadow-lg select-none",
        className
      )}
    >
      <svg
        ref={ringTextRef}
        viewBox="0 0 320 320"
        aria-hidden="true"
        className="size-full p-2 text-foreground will-change-transform"
      >
        <defs>
          <path
            id="ott-kinetic-circle-outer"
            d="M 160, 160 m -124, 0 a 124,124 0 1,1 248,0 a 124,124 0 1,1 -248,0"
          />
          <path
            id="ott-kinetic-circle-inner"
            d="M 160, 160 m -92, 0 a 92,92 0 1,1 184,0 a 92,92 0 1,1 -184,0"
          />
        </defs>

        <text
          fill="currentColor"
          className="font-mono text-[11px] font-semibold tracking-[0.26em] uppercase"
        >
          <textPath href="#ott-kinetic-circle-outer" startOffset="0%">
            SIDE A · CHAOTIC CURIOSITY · SYSTEMATIC EXECUTION ·
          </textPath>
        </text>

        <text
          fill="var(--primary)"
          className="font-mono text-[10px] font-medium tracking-[0.24em] uppercase"
        >
          <textPath href="#ott-kinetic-circle-inner" startOffset="12%">
            HARDWARE TO CLOUD · ANYTHING IS BUILDABLE · NEXT · NEST · ESP32 ·
          </textPath>
        </text>
      </svg>

      <div className="pointer-events-none absolute flex size-24 flex-col items-center justify-center rounded-full border border-border bg-background/95 shadow-inner">
        <span className="font-mono text-xs font-bold tracking-widest text-brand-secondary">
          OTT
        </span>
        <span className="font-mono text-[10px] text-muted-foreground">
          RPM 33⅓
        </span>
      </div>
    </div>
  )
}
