"use client"

import * as React from "react"

import { gsap, useGSAP } from "@/lib/gsap"

const POINTER_QUERY = "(hover: hover) and (pointer: fine)"
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)"

function subscribePointerEligibility(callback: () => void) {
  if (typeof window === "undefined") return () => {}
  const pointerMq = window.matchMedia(POINTER_QUERY)
  const reducedMq = window.matchMedia(REDUCED_QUERY)
  pointerMq.addEventListener("change", callback)
  reducedMq.addEventListener("change", callback)
  return () => {
    pointerMq.removeEventListener("change", callback)
    reducedMq.removeEventListener("change", callback)
  }
}

function getPointerEligibility() {
  if (typeof window === "undefined") return false
  return (
    window.matchMedia(POINTER_QUERY).matches &&
    !window.matchMedia(REDUCED_QUERY).matches
  )
}

export function MagneticCursor() {
  const enabled = React.useSyncExternalStore(
    subscribePointerEligibility,
    getPointerEligibility,
    () => false
  )

  const rootRef = React.useRef<HTMLDivElement>(null)
  const ringRef = React.useRef<HTMLDivElement>(null)
  const dotRef = React.useRef<HTMLDivElement>(null)
  const badgeRef = React.useRef<HTMLDivElement>(null)
  const badgeTextRef = React.useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      if (!enabled) return
      const ring = ringRef.current
      const dot = dotRef.current
      const badge = badgeRef.current
      const badgeText = badgeTextRef.current
      if (!ring || !dot || !badge || !badgeText) return

      gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 })
      gsap.set(badge, {
        xPercent: 0,
        yPercent: 0,
        scale: 0.9,
        opacity: 0,
      })

      const ringX = gsap.quickTo(ring, "x", {
        duration: 0.24,
        ease: "power3.out",
      })
      const ringY = gsap.quickTo(ring, "y", {
        duration: 0.24,
        ease: "power3.out",
      })
      const dotX = gsap.quickTo(dot, "x", {
        duration: 0.08,
        ease: "power3.out",
      })
      const dotY = gsap.quickTo(dot, "y", {
        duration: 0.08,
        ease: "power3.out",
      })
      const badgeX = gsap.quickTo(badge, "x", {
        duration: 0.22,
        ease: "power3.out",
      })
      const badgeY = gsap.quickTo(badge, "y", {
        duration: 0.22,
        ease: "power3.out",
      })

      let visible = false
      let currentLabel = ""
      let isInteractiveHover = false
      let lastX = 0
      let lastY = 0

      const moveOffsetBadge = (clientX: number, clientY: number) => {
        const badgeWidth = badge.offsetWidth || 100
        const badgeHeight = badge.offsetHeight || 28
        const maxX = Math.max(8, window.innerWidth - badgeWidth - 12)
        const maxY = Math.max(8, window.innerHeight - badgeHeight - 12)
        const clampedX = Math.min(maxX, Math.max(8, clientX + 18))
        const clampedY = Math.min(maxY, Math.max(8, clientY + 18))
        badgeX(clampedX)
        badgeY(clampedY)
      }

      const updateBadgeState = (label: string) => {
        if (label === currentLabel) return
        currentLabel = label

        if (label) {
          badgeText.textContent = label
          gsap.to(badge, {
            opacity: 1,
            scale: 1,
            duration: 0.18,
            ease: "power3.out",
          })
        } else {
          gsap.to(badge, {
            opacity: 0,
            scale: 0.9,
            duration: 0.14,
            ease: "power2.out",
            onComplete: () => {
              if (!currentLabel) {
                badgeText.textContent = ""
              }
            },
          })
        }
      }

      const updateInteractiveHalo = (interactive: boolean) => {
        if (interactive === isInteractiveHover) return
        isInteractiveHover = interactive

        if (interactive) {
          ring.dataset.interactive = "true"
          gsap.to(ring, {
            scale: 1.3,
            opacity: visible ? 0.42 : 0,
            duration: 0.2,
            ease: "power3.out",
          })
          gsap.to(dot, {
            scale: 0.75,
            opacity: visible ? 0.35 : 0,
            duration: 0.16,
            ease: "power2.out",
          })
        } else {
          ring.dataset.interactive = "false"
          gsap.to(ring, {
            scale: 1,
            opacity: visible ? 1 : 0,
            duration: 0.2,
            ease: "power3.out",
          })
          gsap.to(dot, {
            scale: 1,
            opacity: visible ? 1 : 0,
            duration: 0.16,
            ease: "power2.out",
          })
        }
      }

      const syncTargetsAtPoint = (
        target: Element | null,
        clientX: number,
        clientY: number
      ) => {
        const cursorTarget = target?.closest<HTMLElement>("[data-cursor]")
        const label = cursorTarget?.getAttribute("data-cursor")?.trim() ?? ""
        updateBadgeState(label)
        if (label) {
          moveOffsetBadge(clientX, clientY)
        }

        const interactiveTarget = target?.closest<HTMLElement>(
          "a, button, [role='button']"
        )
        updateInteractiveHalo(Boolean(interactiveTarget) && !label)
      }

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return

        lastX = event.clientX
        lastY = event.clientY

        if (!visible) {
          visible = true
          gsap.to(ring, {
            opacity: isInteractiveHover ? 0.42 : 1,
            duration: 0.18,
            ease: "power2.out",
          })
          gsap.to(dot, {
            opacity: isInteractiveHover ? 0.35 : 1,
            duration: 0.18,
            ease: "power2.out",
          })
        }

        ringX(event.clientX)
        ringY(event.clientY)
        dotX(event.clientX)
        dotY(event.clientY)

        if (currentLabel) {
          moveOffsetBadge(event.clientX, event.clientY)
        }

        const target = event.target instanceof Element ? event.target : null
        syncTargetsAtPoint(target, event.clientX, event.clientY)
      }

      const onScroll = () => {
        if (!visible) return
        const hit = document.elementFromPoint(lastX, lastY)
        syncTargetsAtPoint(hit, lastX, lastY)
      }

      const onPointerDown = () => {
        gsap.to(ring, { scale: 0.85, duration: 0.12, ease: "power2.out" })
      }

      const onPointerUp = () => {
        gsap.to(ring, {
          scale: isInteractiveHover ? 1.3 : 1,
          duration: 0.18,
          ease: "power3.out",
        })
      }

      const onPointerLeave = () => {
        visible = false
        updateInteractiveHalo(false)
        updateBadgeState("")
        gsap.to([ring, dot, badge], { opacity: 0, duration: 0.16 })
      }

      window.addEventListener("pointermove", onPointerMove, { passive: true })
      window.addEventListener("scroll", onScroll, { passive: true })
      window.addEventListener("pointerdown", onPointerDown, { passive: true })
      window.addEventListener("pointerup", onPointerUp, { passive: true })
      document.addEventListener("pointerleave", onPointerLeave)

      return () => {
        window.removeEventListener("pointermove", onPointerMove)
        window.removeEventListener("scroll", onScroll)
        window.removeEventListener("pointerdown", onPointerDown)
        window.removeEventListener("pointerup", onPointerUp)
        document.removeEventListener("pointerleave", onPointerLeave)
      }
    },
    { scope: rootRef, dependencies: [enabled], revertOnUpdate: true }
  )

  if (!enabled) {
    return null
  }

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      <div
        ref={ringRef}
        data-interactive="false"
        className="fixed top-0 left-0 h-8 w-8 rounded-full border border-primary/60 bg-transparent transition-[border-color] duration-200 ease-out data-[interactive=true]:border-brand-secondary/65"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-brand-secondary shadow-[0_0_8px_var(--brand-secondary)]"
      />
      <div
        ref={badgeRef}
        className="fixed top-0 left-0 inline-flex items-center border border-brand-secondary/50 bg-background/90 px-2.5 py-1 backdrop-blur-md"
      >
        <span
          ref={badgeTextRef}
          className="font-mono text-[10px] font-semibold tracking-widest whitespace-nowrap text-brand-secondary uppercase"
        />
      </div>
    </div>
  )
}
