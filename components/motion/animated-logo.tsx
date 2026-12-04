"use client"

import * as React from "react"

import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

const OTT_PATHS = [
  // Crocodile "O"
  "M8985 10786 c-102 -29 -267 -100 -555 -241 -475 -231 -631 -278 -980 -291 -276 -11 -509 21 -990 135 -439 104 -439 104 -595 104 -159 1 -265 -16 -403 -65 -311 -109 -542 -303 -718 -601 -36 -62 -79 -135 -96 -163 l-30 -51 -122 -17 c-519 -72 -754 -121 -1071 -223 -402 -129 -909 -377 -1278 -625 -447 -300 -862 -693 -1167 -1103 -766 -1028 -1098 -2264 -940 -3500 94 -734 318 -1353 706 -1947 289 -444 691 -870 1139 -1209 346 -262 646 -431 1097 -618 606 -251 1064 -350 1708 -367 529 -15 1432 71 1850 176 434 108 761 278 959 498 105 115 146 216 205 497 20 94 105 445 191 782 85 337 166 672 179 745 67 365 59 740 -24 1068 -89 355 -253 641 -497 870 -121 113 -123 114 -123 48 0 -71 -18 -260 -36 -383 -63 -428 -213 -780 -456 -1070 -400 -478 -936 -767 -1613 -867 -169 -25 -558 -30 -720 -10 -262 34 -528 104 -752 198 -742 310 -1234 965 -1365 1814 -8 54 -13 178 -13 340 1 279 13 382 74 616 118 447 375 857 721 1146 472 396 1076 610 1930 683 265 23 335 35 448 77 45 17 56 26 76 66 34 67 44 110 61 263 8 74 19 149 24 167 17 57 58 117 98 144 92 61 144 61 401 -1 209 -51 281 -58 355 -37 95 28 134 100 162 297 27 194 53 256 128 308 112 77 231 79 457 7 233 -75 307 -72 385 16 46 50 55 73 95 223 40 155 78 234 135 281 92 75 221 91 426 53 139 -26 260 -28 310 -7 62 27 116 86 185 199 86 143 133 202 198 245 79 52 137 64 316 64 85 0 186 5 223 10 180 26 260 133 259 345 0 119 -22 206 -87 340 -69 145 -156 265 -275 378 -160 153 -255 197 -435 203 -76 3 -126 0 -160 -10z m142 -361 c86 -39 145 -88 212 -174 69 -89 71 -83 -39 -101 -257 -40 -630 39 -630 135 0 39 103 112 223 156 68 25 158 19 234 -16z m-2697 -566 c144 -13 235 -28 256 -44 70 -51 -171 -304 -511 -535 -62 -42 -177 -67 -355 -76 -197 -11 -333 22 -360 85 -29 70 2 210 77 353 83 159 168 212 368 232 59 6 404 -4 525 -15z",
  // First "T"
  "M8790 8180 l-175 -5 -89 -48 c-95 -50 -231 -140 -416 -272 -63 -45 -198 -135 -300 -200 -102 -65 -270 -175 -375 -245 -230 -154 -384 -251 -711 -451 -137 -83 -332 -206 -433 -273 l-185 -121 55 -8 c29 -5 758 -6 1619 -4 861 3 1659 3 1774 0 l208 -6 -6 -41 c-13 -81 -69 -295 -146 -556 -43 -146 -187 -652 -320 -1125 -133 -473 -360 -1281 -505 -1795 -145 -514 -293 -1047 -329 -1185 -36 -137 -84 -313 -107 -390 -22 -77 -54 -189 -70 -248 -16 -59 -39 -134 -53 -167 -13 -33 -23 -60 -22 -60 10 0 278 95 466 165 129 48 384 138 565 200 182 62 440 152 575 200 135 48 310 109 390 137 227 79 212 66 259 210 22 68 58 195 81 283 23 88 84 313 135 500 52 187 141 516 199 730 102 379 502 1833 671 2440 88 316 146 539 166 643 l12 62 612 0 612 0 41 133 c47 151 117 409 196 725 31 120 80 306 111 413 44 153 95 347 95 362 0 4 -4436 2 -4600 -3z",
  // Second "T"
  "M14008 8182 l-107 -3 -15 -52 c-9 -29 -58 -223 -110 -433 -53 -210 -118 -464 -146 -564 -57 -206 -124 -474 -134 -537 l-6 -43 831 0 c786 0 830 -1 825 -17 -8 -25 -985 -3499 -1086 -3863 -45 -162 -134 -470 -197 -685 -125 -421 -262 -908 -257 -913 4 -6 532 173 869 293 405 144 1015 373 1164 436 109 46 124 55 140 88 21 40 49 141 85 306 13 61 213 794 444 1630 466 1685 608 2209 676 2487 25 103 50 198 56 213 l10 26 844 -3 844 -3 41 130 c22 72 85 290 140 485 55 195 118 414 141 485 75 236 149 520 137 531 -4 4 -5042 10 -5189 6z",
] as const

const STROKE_WIDTH: Record<
  NonNullable<AnimatedLogoProps["variant"]>,
  number
> = {
  preloader: 2.4,
  hero: 2.0,
  compact: 1.5,
}

export interface AnimatedLogoProps {
  variant?: "preloader" | "hero" | "compact"
  className?: string
  onIntroComplete?: () => void
}

export function AnimatedLogo({
  variant = "compact",
  className,
  onIntroComplete,
}: AnimatedLogoProps): React.JSX.Element {
  const rawId = React.useId()
  const uid = React.useMemo(() => rawId.replace(/[^a-zA-Z0-9_-]/g, ""), [rawId])

  const glowFilterId = `ott-glow-${uid}`
  const fillClipId = `ott-fill-clip-${uid}`
  const sheenMaskId = `ott-sheen-mask-${uid}`
  const sheenGradId = `ott-sheen-grad-${uid}`

  const svgRef = React.useRef<SVGSVGElement>(null)
  const traceGroupRef = React.useRef<SVGGElement>(null)
  const tracePathRefs = React.useRef<(SVGPathElement | null)[]>([])
  const clipRectRef = React.useRef<SVGRectElement>(null)
  const sheenRectRef = React.useRef<SVGRectElement>(null)
  const eyeStarRef = React.useRef<SVGGElement>(null)
  const eyeRingRef = React.useRef<SVGCircleElement>(null)

  const onIntroCompleteRef = React.useRef(onIntroComplete)
  React.useEffect(() => {
    onIntroCompleteRef.current = onIntroComplete
  }, [onIntroComplete])

  useGSAP(
    (_, contextSafe) => {
      const svg = svgRef.current
      const traceGroup = traceGroupRef.current
      const tracePaths = tracePathRefs.current.filter(
        (el): el is SVGPathElement => el !== null
      )
      const clipRect = clipRectRef.current
      const sheenRect = sheenRectRef.current
      const eyeStar = eyeStarRef.current
      const eyeRing = eyeRingRef.current

      if (
        !svg ||
        !traceGroup ||
        tracePaths.length === 0 ||
        !clipRect ||
        !sheenRect ||
        !eyeStar ||
        !eyeRing
      ) {
        return
      }

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(clipRect, { y: 0 })
        gsap.set(traceGroup, { opacity: 0 })
        gsap.set(sheenRect, { opacity: 0 })
        gsap.set(eyeStar, {
          scale: 0.9,
          opacity: 0.75,
          transformOrigin: "center",
        })
        gsap.set(eyeRing, { opacity: 0 })
        onIntroCompleteRef.current?.()
      })

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let introDone = variant === "compact"
        let interactiveTl: gsap.core.Timeline | null = null

        const triggerSheenAndEye = () => {
          interactiveTl?.kill()
          interactiveTl = gsap.timeline()

          interactiveTl
            .fromTo(
              sheenRect,
              { x: -700, opacity: 1 },
              { x: 2400, duration: 0.58, ease: "power2.inOut" }
            )
            .set(sheenRect, { opacity: 0 })
            .fromTo(
              eyeStar,
              { scale: 0.85, rotation: 0, opacity: 0.85 },
              {
                scale: 1.45,
                rotation: 45,
                opacity: 1,
                duration: 0.2,
                ease: "back.out(2.2)",
                transformOrigin: "center",
              },
              0.08
            )
            .to(
              eyeStar,
              {
                scale: 0.9,
                rotation: 90,
                opacity: 0.75,
                duration: 0.34,
                ease: "power2.out",
                transformOrigin: "center",
              },
              0.28
            )
            .fromTo(
              eyeRing,
              { scale: 0.55, opacity: 0.95 },
              {
                scale: 1.9,
                opacity: 0,
                duration: 0.48,
                ease: "power2.out",
                transformOrigin: "center",
              },
              0.08
            )
        }

        if (variant === "compact") {
          gsap.set(clipRect, { y: 0 })
          gsap.set(traceGroup, { opacity: 0 })
          gsap.set(sheenRect, { opacity: 0 })
          gsap.set(eyeStar, {
            scale: 0.9,
            opacity: 0.7,
            transformOrigin: "center",
          })
          gsap.set(eyeRing, { opacity: 0 })
        } else {
          const lengths = tracePaths.map((p) => p.getTotalLength())
          tracePaths.forEach((p, idx) => {
            const len = lengths[idx]
            gsap.set(p, {
              strokeDasharray: len,
              strokeDashoffset: len,
            })
          })

          gsap.set(traceGroup, { opacity: 1 })
          gsap.set(clipRect, { y: 1120 })
          gsap.set(sheenRect, { x: -700, opacity: 0 })
          gsap.set(eyeStar, {
            scale: 0.4,
            opacity: 0,
            transformOrigin: "center",
          })
          gsap.set(eyeRing, {
            scale: 0.5,
            opacity: 0,
            transformOrigin: "center",
          })

          const traceDuration = variant === "preloader" ? 0.85 : 0.95
          const traceStagger = 0.14
          const totalTraceSpan =
            traceDuration + traceStagger * (tracePaths.length - 1)
          const fillStartAt = totalTraceSpan * 0.65

          const introTl = gsap.timeline({
            delay: variant === "preloader" ? 0.08 : 0.14,
            onComplete: () => {
              introDone = true
              if (variant === "preloader") {
                onIntroCompleteRef.current?.()
              }
            },
          })

          // (a) Blueprint laser-trace
          introTl
            .to(tracePaths, {
              strokeDashoffset: 0,
              duration: traceDuration,
              ease: "power2.inOut",
              stagger: traceStagger,
            })
            // (b) Liquid cobalt fill upward wipe at ~65% trace completion
            .to(
              clipRect,
              {
                y: 0,
                duration: 0.62,
                ease: "power3.inOut",
              },
              fillStartAt
            )
            // Softly retire laser trace once liquid fill settles
            .to(
              traceGroup,
              {
                opacity: 0,
                duration: 0.35,
                ease: "power2.out",
              },
              fillStartAt + 0.42
            )
            // (c) Metallic diagonal sheen sweep
            .set(sheenRect, { x: -700, opacity: 1 }, fillStartAt + 0.54)
            .to(
              sheenRect,
              {
                x: 2400,
                duration: 0.6,
                ease: "power2.inOut",
              },
              fillStartAt + 0.54
            )
            .set(sheenRect, { opacity: 0 })
            // (d) Crocodile eye glint pulse
            .to(
              eyeStar,
              {
                scale: 1.25,
                opacity: 1,
                duration: 0.22,
                ease: "back.out(2.2)",
                transformOrigin: "center",
              },
              fillStartAt + 0.68
            )
            .to(eyeStar, {
              scale: 0.9,
              opacity: 0.75,
              duration: 0.3,
              ease: "power2.out",
              transformOrigin: "center",
            })
            .fromTo(
              eyeRing,
              { scale: 0.5, opacity: 0.9 },
              {
                scale: 1.85,
                opacity: 0,
                duration: 0.45,
                ease: "power2.out",
                transformOrigin: "center",
              },
              fillStartAt + 0.68
            )
        }

        if (!contextSafe) return

        const onInteract = contextSafe(() => {
          if (!introDone) return
          triggerSheenAndEye()
        })

        svg.addEventListener("pointerenter", onInteract)
        svg.addEventListener("pointerdown", onInteract)

        return () => {
          interactiveTl?.kill()
          svg.removeEventListener("pointerenter", onInteract)
          svg.removeEventListener("pointerdown", onInteract)
        }
      })
    },
    { scope: svgRef, dependencies: [variant], revertOnUpdate: true }
  )

  const strokeWidth = STROKE_WIDTH[variant]

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1920 1080"
      role="img"
      aria-label="Omar Tarek Temsah (OTT) crocodile monogram logo"
      className={cn(
        "text-primary transition-transform duration-200 select-none",
        variant === "compact" && "h-5 w-auto hover:scale-105",
        variant === "hero" &&
          "h-auto w-full max-w-[300px] drop-shadow-[0_0_24px_color-mix(in_oklch,var(--primary)_28%,transparent)]",
        variant === "preloader" &&
          "h-auto w-full max-w-[360px] drop-shadow-[0_0_28px_color-mix(in_oklch,var(--brand-secondary)_22%,transparent)]",
        className
      )}
    >
      <defs>
        <filter id={glowFilterId} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
          <feComponentTransfer in="blur" result="softGlow">
            <feFuncA type="linear" slope="0.55" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode in="softGlow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <clipPath id={fillClipId}>
          <rect ref={clipRectRef} x={-40} y={-20} width={2000} height={1120} />
        </clipPath>

        <mask id={sheenMaskId}>
          <g transform="translate(0,1080) scale(0.1,-0.1)">
            {OTT_PATHS.map((d, index) => (
              <path key={index} d={d} fill="white" />
            ))}
          </g>
        </mask>

        <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="white" stopOpacity={0} />
          <stop
            offset="32%"
            stopColor="var(--brand-secondary)"
            stopOpacity={0.22}
          />
          <stop offset="50%" stopColor="white" stopOpacity={0.78} />
          <stop
            offset="68%"
            stopColor="var(--brand-secondary)"
            stopOpacity={0.22}
          />
          <stop offset="100%" stopColor="white" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Layer (b): Liquid Cobalt Fill clipped by rising rect */}
      <g clipPath={`url(#${fillClipId})`}>
        <g transform="translate(0,1080) scale(0.1,-0.1)">
          {OTT_PATHS.map((d, index) => (
            <path key={index} d={d} fill="currentColor" />
          ))}
        </g>
      </g>

      {/* Layer (c): Metallic Diagonal Sheen masked to OTT silhouette */}
      <g mask={`url(#${sheenMaskId})`} className="pointer-events-none">
        <g transform="rotate(22 960 540)">
          <rect
            ref={sheenRectRef}
            x={0}
            y={-450}
            width={440}
            height={2000}
            fill={`url(#${sheenGradId})`}
            opacity={0}
          />
        </g>
      </g>

      {/* Layer (a): Blueprint Laser-Trace */}
      <g
        ref={traceGroupRef}
        filter={`url(#${glowFilterId})`}
        opacity={0}
        className="pointer-events-none"
      >
        <g transform="translate(0,1080) scale(0.1,-0.1)">
          {OTT_PATHS.map((d, index) => (
            <path
              key={index}
              ref={(el) => {
                tracePathRefs.current[index] = el
              }}
              d={d}
              fill="none"
              stroke="var(--brand-secondary)"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      </g>

      {/* Layer (d): Interactive Crocodile Eye Glint over OTT_PATHS[0] eye cutout */}
      <g transform="translate(604, 125)" className="pointer-events-none">
        <circle
          ref={eyeRingRef}
          cx={0}
          cy={0}
          r={34}
          fill="none"
          stroke="var(--brand-secondary)"
          strokeWidth={1.6}
          vectorEffect="non-scaling-stroke"
          opacity={0}
        />
        <g ref={eyeStarRef} opacity={variant === "compact" ? 0.7 : 0}>
          <path
            d="M 0 -30 L 7 -7 L 30 0 L 7 7 L 0 30 L -7 7 L -30 0 L -7 -7 Z"
            fill="var(--brand-secondary)"
          />
          <circle
            cx={0}
            cy={0}
            r={9}
            fill="var(--brand-secondary-foreground)"
            opacity={0.85}
          />
        </g>
      </g>
    </svg>
  )
}
