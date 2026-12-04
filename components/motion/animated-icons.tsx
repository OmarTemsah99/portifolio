"use client"

import * as React from "react"

import {
  type IconTriggerEvent,
  useAnimateIconContext,
} from "@/components/motion/animate-icon"
import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export interface AnimatedIconProps {
  className?: string
  inverted?: boolean
}

interface IconHandlers {
  onView?: (svg: SVGSVGElement) => gsap.core.Animation | void
  onEnter?: (svg: SVGSVGElement) => gsap.core.Animation | void
  onLeave?: (svg: SVGSVGElement) => gsap.core.Animation | void
}

function drawGeometryPaths(svg: SVGSVGElement, speed = 1) {
  const elements = svg.querySelectorAll<SVGGeometryElement>("[data-draw]")
  const drawable = Array.from(elements).filter(
    (el) => typeof el.getTotalLength === "function"
  )
  if (drawable.length === 0) return

  const tl = gsap.timeline()
  drawable.forEach((el, index) => {
    const length = Math.max(1, el.getTotalLength())
    tl.fromTo(
      el,
      { strokeDasharray: length, strokeDashoffset: length },
      {
        strokeDashoffset: 0,
        duration: 0.42 / speed,
        ease: "power3.out",
        clearProps: "strokeDasharray,strokeDashoffset",
      },
      index * (0.045 / speed)
    )
  })
  return tl
}

function useGsapIcon(
  svgRef: React.RefObject<SVGSVGElement | null>,
  handlers: IconHandlers
) {
  const ctx = useAnimateIconContext()
  const handlersRef = React.useRef<IconHandlers>(handlers)

  React.useLayoutEffect(() => {
    handlersRef.current = handlers
  })

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const svg = svgRef.current
        if (!svg || !contextSafe) return

        let activeViewAnim: gsap.core.Animation | null = null
        let activeEnterAnim: gsap.core.Animation | null = null

        const dispatch = contextSafe((event: IconTriggerEvent) => {
          const currentSvg = svgRef.current
          if (!currentSvg) return
          if (event === "view") {
            if (activeViewAnim) {
              activeViewAnim.progress(1).kill()
              activeViewAnim = null
            }
            activeViewAnim = handlersRef.current.onView
              ? (handlersRef.current.onView(currentSvg) ?? null)
              : (drawGeometryPaths(currentSvg, ctx?.speed ?? 1) ?? null)
          } else if (event === "enter") {
            if (activeViewAnim) {
              activeViewAnim.progress(1).kill()
              activeViewAnim = null
            }
            if (activeEnterAnim) {
              activeEnterAnim.progress(1).kill()
              activeEnterAnim = null
            }
            activeEnterAnim = handlersRef.current.onEnter?.(currentSvg) ?? null
          } else if (event === "leave") {
            handlersRef.current.onLeave?.(currentSvg)
          }
        })

        const cleanupTrigger = (() => {
          if (ctx) {
            return ctx.subscribe(dispatch)
          }

          const onPointerEnter = () => dispatch("enter")
          const onPointerLeave = () => dispatch("leave")
          svg.addEventListener("pointerenter", onPointerEnter)
          svg.addEventListener("pointerleave", onPointerLeave)
          return () => {
            svg.removeEventListener("pointerenter", onPointerEnter)
            svg.removeEventListener("pointerleave", onPointerLeave)
          }
        })()

        return () => {
          activeViewAnim?.kill()
          activeEnterAnim?.kill()
          cleanupTrigger?.()
        }
      })
    },
    { scope: svgRef, dependencies: [ctx] }
  )
}

export function HardwareGearIcon({
  className,
  inverted = false,
}: AnimatedIconProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)
  const accentStroke = inverted ? "stroke-current" : "stroke-brand-secondary"
  const accentFill = inverted ? "fill-current" : "fill-brand-secondary"

  useGsapIcon(svgRef, {
    onEnter: (svg) => {
      const mainKick = svg.querySelector("[data-gear-main]")
      const pinionKick = svg.querySelector("[data-gear-pinion]")
      const tl = gsap.timeline()
      if (mainKick) {
        tl.to(
          mainKick,
          {
            rotation: "+=180",
            svgOrigin: "9.5 14",
            duration: 0.85,
            ease: "back.out(1.5)",
          },
          0
        ).fromTo(
          mainKick,
          { scale: 1 },
          {
            scale: 1.1,
            svgOrigin: "9.5 14",
            duration: 0.24,
            yoyo: true,
            repeat: 1,
            ease: "power2.out",
          },
          0
        )
      }
      if (pinionKick) {
        tl.to(
          pinionKick,
          {
            rotation: "-=288",
            svgOrigin: "17.5 7",
            duration: 0.85,
            ease: "back.out(1.5)",
          },
          0
        ).fromTo(
          pinionKick,
          { scale: 1 },
          {
            scale: 1.14,
            svgOrigin: "17.5 7",
            duration: 0.24,
            yoyo: true,
            repeat: 1,
            ease: "power2.out",
          },
          0
        )
      }
      return tl
    },
  })

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5 shrink-0 overflow-visible text-primary", className)}
    >
      <g data-gear-main>
        <circle data-draw cx="9.5" cy="14" r="4.2" />
        <path
          data-draw
          d="M9.5 7.8v1.8M9.5 18.4v1.8M3.3 14h1.8M13.9 14h1.8M5.1 9.6l1.3 1.3M12.6 17.1l1.3 1.3M5.1 18.4l1.3-1.3M12.6 10.9l1.3-1.3"
        />
      </g>
      <circle cx="9.5" cy="14" r="1.4" className="fill-current stroke-none" />

      <g data-gear-pinion className={accentStroke}>
        <circle data-draw cx="17.5" cy="7" r="2.6" />
        <path
          data-draw
          d="M17.5 3v1.4M17.5 9.6V11M13.5 7h1.4M20.1 7h1.4M14.7 4.2l1 1M19.3 8.8l1 1"
        />
      </g>
      <circle
        cx="17.5"
        cy="7"
        r="1"
        className={cn(accentFill, "stroke-none")}
      />
    </svg>
  )
}

export function CircuitSvgIcon({
  className,
  inverted = false,
}: AnimatedIconProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)
  const accentStroke = inverted ? "stroke-current" : "stroke-brand-secondary"

  useGsapIcon(svgRef, {
    onEnter: (svg) => {
      const die = svg.querySelector("[data-chip-die]")
      const pins = svg.querySelector("[data-chip-pins]")
      const tl = gsap.timeline()
      if (pins) {
        tl.fromTo(
          pins,
          { scale: 1 },
          {
            scale: 1.14,
            svgOrigin: "12 12",
            duration: 0.2,
            yoyo: true,
            repeat: 1,
            ease: "power2.out",
          }
        )
      }
      if (die) {
        tl.to(
          die,
          {
            rotation: "+=90",
            svgOrigin: "12 12",
            duration: 0.46,
            ease: "back.out(2.2)",
          },
          0.04
        ).fromTo(
          die,
          { scale: 1 },
          {
            scale: 1.28,
            svgOrigin: "12 12",
            duration: 0.2,
            yoyo: true,
            repeat: 1,
            ease: "back.out(2.4)",
          },
          0.04
        )
      }
      return tl
    },
  })

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5 shrink-0 overflow-visible text-primary", className)}
    >
      <rect data-draw x="6" y="6" width="12" height="12" rx="2" />
      <path
        data-draw
        data-chip-pins
        d="M9.5 6V3M14.5 6V3M9.5 21v-3M14.5 21v-3M6 9.5H3M6 14.5H3M21 9.5h-3M21 14.5h-3"
      />
      <rect
        data-draw
        data-chip-die
        x="9.5"
        y="9.5"
        width="5"
        height="5"
        rx="0.8"
        className={accentStroke}
      />
    </svg>
  )
}

export function TerminalSvgIcon({
  className,
  inverted = false,
}: AnimatedIconProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)
  const accentStroke = inverted ? "stroke-current" : "stroke-brand-secondary"

  useGsapIcon(svgRef, {
    onEnter: (svg) => {
      const chevron = svg.querySelector("[data-term-chevron]")
      const cursor = svg.querySelector("[data-term-cursor]")
      const tl = gsap.timeline()
      if (chevron) {
        tl.to(chevron, {
          x: 2.2,
          duration: 0.18,
          yoyo: true,
          repeat: 1,
          ease: "back.out(2.6)",
        })
      }
      if (cursor) {
        tl.to(
          cursor,
          {
            opacity: 0.15,
            x: 1.2,
            duration: 0.1,
            ease: "power2.out",
          },
          0.04
        )
          .to(cursor, {
            opacity: 1,
            x: 0.6,
            duration: 0.12,
            ease: "power2.out",
          })
          .to(cursor, {
            opacity: 0.15,
            duration: 0.1,
            ease: "power2.out",
          })
          .to(cursor, {
            opacity: 1,
            x: 0,
            duration: 0.14,
            ease: "power2.out",
            clearProps: "opacity",
          })
      }
      return tl
    },
  })

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5 shrink-0 overflow-visible text-primary", className)}
    >
      <rect data-draw x="3" y="4" width="18" height="16" rx="2.5" />
      <path data-draw data-term-chevron d="m7.5 9.5 3 2.5-3 2.5" />
      <line
        data-draw
        data-term-cursor
        x1="12.5"
        y1="14.5"
        x2="16.5"
        y2="14.5"
        className={accentStroke}
      />
    </svg>
  )
}

export function FrontendCraftIcon({
  className,
  inverted = false,
}: AnimatedIconProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)
  const accentStroke = inverted ? "stroke-current" : "stroke-brand-secondary"

  useGsapIcon(svgRef, {
    onEnter: (svg) => {
      const frame = svg.querySelector("[data-fc-frame]")
      const divider = svg.querySelector("[data-fc-divider]")
      const card = svg.querySelector("[data-fc-card]")
      const tl = gsap.timeline()

      if (frame) {
        tl.fromTo(
          frame,
          { scale: 1 },
          {
            scale: 1.07,
            svgOrigin: "12 12",
            duration: 0.2,
            yoyo: true,
            repeat: 1,
            ease: "power2.out",
          },
          0
        )
      }
      if (divider) {
        tl.to(
          divider,
          {
            x: 1.2,
            duration: 0.18,
            yoyo: true,
            repeat: 1,
            ease: "power2.out",
          },
          0.02
        )
      }
      if (card) {
        tl.fromTo(
          card,
          { scale: 1, y: 0 },
          {
            scale: 1.2,
            y: -1.5,
            svgOrigin: "15.25 15",
            duration: 0.22,
            yoyo: true,
            repeat: 1,
            ease: "back.out(2.4)",
          },
          0.04
        )
      }
      return tl
    },
  })

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5 shrink-0 overflow-visible text-primary", className)}
    >
      <g data-fc-frame>
        <rect data-draw x="3" y="3" width="18" height="18" rx="2.5" />
        <line data-draw x1="3" y1="9" x2="21" y2="9" />
        <line data-draw data-fc-divider x1="9.5" y1="9" x2="9.5" y2="21" />
        <rect
          data-draw
          data-fc-card
          x="12.5"
          y="12"
          width="5.5"
          height="6"
          rx="1"
          className={accentStroke}
        />
      </g>
    </svg>
  )
}

export function OrbitSvgIcon({
  className,
  inverted = false,
}: AnimatedIconProps) {
  return <FrontendCraftIcon className={className} inverted={inverted} />
}

export function ChaosSparkIcon({
  active = false,
  className,
}: {
  active?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn(
        "size-4 transition-transform duration-300 motion-reduce:transform-none",
        active && "rotate-45 text-brand-secondary",
        className
      )}
    >
      <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M18.4 5.6l-2.1 2.1m-8.6 8.6-2.1 2.1" />
      <circle
        cx="12"
        cy="12"
        r="2.2"
        className={cn(active && "fill-brand-secondary")}
      />
    </svg>
  )
}

export function CodeBracketsSvgIcon({
  className,
  inverted = false,
}: AnimatedIconProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)
  const accentStroke = inverted ? "stroke-current" : "stroke-brand-secondary"

  useGsapIcon(svgRef, {
    onEnter: (svg) => {
      const left = svg.querySelector("[data-bracket-left]")
      const right = svg.querySelector("[data-bracket-right]")
      const slash = svg.querySelector("[data-bracket-slash]")
      const tl = gsap.timeline()
      if (left) {
        tl.to(
          left,
          {
            x: -2.5,
            duration: 0.22,
            yoyo: true,
            repeat: 1,
            ease: "back.out(2.5)",
          },
          0
        )
      }
      if (right) {
        tl.to(
          right,
          {
            x: 2.5,
            duration: 0.22,
            yoyo: true,
            repeat: 1,
            ease: "back.out(2.5)",
          },
          0
        )
      }
      if (slash) {
        tl.to(
          slash,
          {
            rotation: "+=180",
            svgOrigin: "12 12",
            duration: 0.52,
            ease: "back.out(1.6)",
          },
          0
        )
      }
      return tl
    },
  })

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5 shrink-0 overflow-visible", className)}
    >
      <path data-draw data-bracket-left d="m8 8-4 4 4 4" />
      <path data-draw data-bracket-right d="m16 8 4 4-4 4" />
      <path
        data-draw
        data-bracket-slash
        d="m14 5-4 14"
        className={accentStroke}
      />
    </svg>
  )
}

export function DatabaseSvgIcon({
  className,
  inverted = false,
}: AnimatedIconProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)
  const accentStroke = inverted ? "stroke-current" : "stroke-brand-secondary"

  useGsapIcon(svgRef, {
    onEnter: (svg) => {
      const discs = svg.querySelectorAll("[data-db-disc]")
      if (discs.length === 0) return
      return gsap.to(discs, {
        y: -2,
        duration: 0.2,
        stagger: 0.07,
        yoyo: true,
        repeat: 1,
        ease: "back.out(2.2)",
      })
    },
  })

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5 shrink-0 overflow-visible", className)}
    >
      <ellipse
        data-draw
        data-db-disc
        cx="12"
        cy="5.5"
        rx="7.5"
        ry="2.75"
        className={accentStroke}
      />
      <path
        data-draw
        data-db-disc
        d="M4.5 5.5v6.5c0 1.52 3.36 2.75 7.5 2.75s7.5-1.23 7.5-2.75V5.5"
      />
      <path
        data-draw
        data-db-disc
        d="M4.5 12v6.5c0 1.52 3.36 2.75 7.5 2.75s7.5-1.23 7.5-2.75V12"
      />
    </svg>
  )
}

export function ShieldCheckSvgIcon({
  className,
  inverted = false,
}: AnimatedIconProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)
  const accentStroke = inverted ? "stroke-current" : "stroke-brand-secondary"

  useGsapIcon(svgRef, {
    onEnter: (svg) => {
      const shield = svg.querySelector("[data-shield-frame]")
      const check = svg.querySelector<SVGGeometryElement>("[data-shield-check]")
      const tl = gsap.timeline()
      if (shield) {
        tl.to(shield, {
          scale: 1.12,
          rotation: -7,
          svgOrigin: "12 12",
          duration: 0.14,
          ease: "power2.out",
        })
          .to(shield, {
            scale: 1.05,
            rotation: 5,
            svgOrigin: "12 12",
            duration: 0.15,
            ease: "power2.inOut",
          })
          .to(shield, {
            scale: 1,
            rotation: 0,
            svgOrigin: "12 12",
            duration: 0.18,
            ease: "back.out(2.2)",
          })
      }
      if (check && typeof check.getTotalLength === "function") {
        const len = Math.max(1, check.getTotalLength())
        tl.fromTo(
          check,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 0.42,
            ease: "power2.out",
            clearProps: "strokeDasharray,strokeDashoffset",
          },
          0.06
        )
      }
      return tl
    },
  })

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5 shrink-0 overflow-visible", className)}
    >
      <path
        data-draw
        data-shield-frame
        d="M12 2.8 4.5 6v5.8c0 4.7 3.2 8.9 7.5 10.2 4.3-1.3 7.5-5.5 7.5-10.2V6L12 2.8Z"
      />
      <path
        data-draw
        data-shield-check
        d="m8.8 12.2 2.2 2.2 4.4-4.4"
        className={accentStroke}
      />
    </svg>
  )
}

export function AnimatedArrowRightIcon({ className }: AnimatedIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center overflow-hidden",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4 transition-transform duration-250 ease-[var(--ease-out-quart)] group-hover:translate-x-[135%] motion-reduce:transform-none"
      >
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute inset-0 size-4 -translate-x-[135%] transition-transform duration-250 ease-[var(--ease-out-quart)] group-hover:translate-x-0 motion-reduce:hidden"
      >
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    </span>
  )
}

export function AnimatedArrowLeftIcon({ className }: AnimatedIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center overflow-hidden",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4 transition-transform duration-250 ease-[var(--ease-out-quart)] group-hover:-translate-x-[135%] motion-reduce:transform-none"
      >
        <path d="M19 12H5" />
        <path d="m11 6-6 6 6 6" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute inset-0 size-4 translate-x-[135%] transition-transform duration-250 ease-[var(--ease-out-quart)] group-hover:translate-x-0 motion-reduce:hidden"
      >
        <path d="M19 12H5" />
        <path d="m11 6-6 6 6 6" />
      </svg>
    </span>
  )
}

export function AnimatedArrowUpRightIcon({ className }: AnimatedIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center overflow-hidden",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4 transition-transform duration-250 ease-[var(--ease-out-quart)] group-hover:translate-x-[135%] group-hover:-translate-y-[135%] motion-reduce:transform-none"
      >
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute inset-0 size-4 -translate-x-[135%] translate-y-[135%] transition-transform duration-250 ease-[var(--ease-out-quart)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden"
      >
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </span>
  )
}

export function AnimatedArrowDownRightIcon({ className }: AnimatedIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center overflow-hidden",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4 transition-transform duration-250 ease-[var(--ease-out-quart)] group-hover:translate-x-[135%] group-hover:translate-y-[135%] motion-reduce:transform-none"
      >
        <path d="m7 7 10 10" />
        <path d="M17 8v9H8" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute inset-0 size-4 -translate-x-[135%] -translate-y-[135%] transition-transform duration-250 ease-[var(--ease-out-quart)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden"
      >
        <path d="m7 7 10 10" />
        <path d="M17 8v9H8" />
      </svg>
    </span>
  )
}

export function AnimatedDownloadIcon({ className }: AnimatedIconProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)

  useGsapIcon(svgRef, {
    onEnter: (svg) => {
      const arrow = svg.querySelector("[data-dl-arrow]")
      const tray = svg.querySelector("[data-dl-tray]")
      const tl = gsap.timeline()
      if (arrow) {
        tl.to(arrow, {
          y: 4.5,
          duration: 0.18,
          ease: "power2.out",
        })
          .to(arrow, {
            y: -1.2,
            duration: 0.16,
            ease: "power2.out",
          })
          .to(arrow, {
            y: 0,
            duration: 0.21,
            ease: "back.out(2.6)",
          })
      }
      if (tray) {
        tl.to(
          tray,
          {
            scaleX: 1.18,
            y: 1.4,
            svgOrigin: "12 19.5",
            duration: 0.16,
            yoyo: true,
            repeat: 1,
            ease: "power2.out",
          },
          0.08
        )
      }
      return tl
    },
  })

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-4 shrink-0 overflow-visible", className)}
    >
      <g data-dl-arrow>
        <path d="M12 4v11" />
        <path d="m7.5 11.5 4.5 4.5 4.5-4.5" />
      </g>
      <path data-dl-tray d="M4 19.5h16" />
    </svg>
  )
}

export function AnimatedCopyCheckIcon({
  copied,
  className,
}: {
  copied: boolean
  className?: string
}) {
  const svgRef = React.useRef<SVGSVGElement>(null)

  useGsapIcon(svgRef, {
    onEnter: (svg) => {
      const sheet = svg.querySelector("[data-copy-sheet]")
      if (sheet) {
        gsap.to(sheet, {
          x: -1.5,
          y: -1.5,
          duration: 0.16,
          yoyo: true,
          repeat: 1,
          ease: "back.out(2.5)",
        })
      }
    },
  })

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center",
        className
      )}
    >
      {copied ? (
        <svg
          key="checked"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4 text-brand-secondary"
        >
          <path
            d="M5 13 9.5 17.5 19 7"
            strokeDasharray="24"
            className="animate-[svg-check-draw_260ms_var(--ease-out-quart)_forwards] motion-reduce:animate-none"
          />
        </svg>
      ) : (
        <svg
          key="copy"
          ref={svgRef}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <rect width="12" height="12" x="9" y="9" rx="1.5" />
          <path
            data-copy-sheet
            d="M5 15H4a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 4 2.5h9.5A1.5 1.5 0 0 1 15 4v1"
          />
        </svg>
      )}
    </span>
  )
}

export function AnimatedRotateIcon({ className }: AnimatedIconProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)

  useGsapIcon(svgRef, {
    onEnter: (svg) => {
      const ring = svg.querySelector("[data-rotate-ring]")
      if (!ring) return

      return gsap.fromTo(
        ring,
        { rotation: 0 },
        {
          rotation: -360,
          svgOrigin: "12 12",
          duration: 0.7,
          ease: "back.out(1.4)",
          clearProps: "transform",
        }
      )
    },
  })

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-4 shrink-0 overflow-visible", className)}
    >
      <g data-rotate-ring>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5" />
      </g>
    </svg>
  )
}

export function AnimatedPlayIcon({
  active = false,
  className,
}: {
  active?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-3.5 shrink-0", className)}
    >
      {active && (
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="1.5"
          className="animate-ping opacity-45 motion-reduce:animate-none"
        />
      )}
      <polygon
        points="8,6 19,12 8,18"
        fill="currentColor"
        className="transition-transform duration-200 ease-[var(--ease-out-quart)] group-hover:scale-110 motion-reduce:transform-none"
      />
    </svg>
  )
}

export function AnimatedVideoIcon({ className }: AnimatedIconProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)

  useGsapIcon(svgRef, {
    onEnter: (svg) => {
      const body = svg.querySelector("[data-video-body]")
      if (!body) return

      return gsap
        .timeline()
        .to(body, {
          rotation: -14,
          scale: 1.12,
          svgOrigin: "12 12",
          duration: 0.16,
          ease: "power2.out",
        })
        .to(body, {
          rotation: 6,
          scale: 1.04,
          svgOrigin: "12 12",
          duration: 0.18,
          ease: "power2.inOut",
        })
        .to(body, {
          rotation: 0,
          scale: 1,
          svgOrigin: "12 12",
          duration: 0.21,
          ease: "back.out(2.2)",
          clearProps: "transform",
        })
    },
  })

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-4 shrink-0 overflow-visible", className)}
    >
      <g data-video-body>
        <rect x="2.5" y="6" width="13.5" height="12" rx="2" />
        <path d="m16 10 5.5-3v10L16 14" />
        <circle
          cx="6.5"
          cy="10"
          r="1"
          className="animate-pulse fill-brand-secondary stroke-none motion-reduce:animate-none"
        />
      </g>
    </svg>
  )
}

export function AnimatedMenuIcon({
  open = false,
  className,
}: {
  open?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
    >
      <line
        x1="4"
        y1="7"
        x2="20"
        y2="7"
        className={cn(
          "origin-center transition-transform duration-200 ease-[var(--ease-out-quart)] motion-reduce:transition-none",
          open && "translate-y-[5px] rotate-45"
        )}
      />
      <line
        x1="4"
        y1="12"
        x2="20"
        y2="12"
        className={cn(
          "transition-opacity duration-150 ease-out motion-reduce:transition-none",
          open && "opacity-0"
        )}
      />
      <line
        x1="4"
        y1="17"
        x2="20"
        y2="17"
        className={cn(
          "origin-center transition-transform duration-200 ease-[var(--ease-out-quart)] motion-reduce:transition-none",
          open && "-translate-y-[5px] -rotate-45"
        )}
      />
    </svg>
  )
}
