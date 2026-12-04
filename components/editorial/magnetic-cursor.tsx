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
  const labelRef = React.useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      if (!enabled) return
      const ring = ringRef.current
      const dot = dotRef.current
      const labelEl = labelRef.current
      if (!ring || !dot || !labelEl) return

      gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 })

      const ringX = gsap.quickTo(ring, "x", {
        duration: 0.28,
        ease: "power3.out",
      })
      const ringY = gsap.quickTo(ring, "y", {
        duration: 0.28,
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

      let visible = false
      let currentLabel = ""
      let activeMagnetic: HTMLElement | null = null
      let lastX = 0
      let lastY = 0

      const setPillMode = (label: string) => {
        if (label === currentLabel) return
        currentLabel = label

        if (label) {
          labelEl.textContent = label
          ring.dataset.mode = "pill"
          gsap.to(ring, {
            scale: 1,
            duration: 0.2,
            ease: "power3.out",
          })
          gsap.to(dot, { opacity: 0, scale: 0.5, duration: 0.15 })
          gsap.to(labelEl, { opacity: 1, duration: 0.18 })
        } else {
          ring.dataset.mode = "ring"
          labelEl.textContent = ""
          gsap.to(ring, {
            scale: 1,
            duration: 0.2,
            ease: "power3.out",
          })
          gsap.to(dot, { opacity: 1, scale: 1, duration: 0.15 })
          gsap.to(labelEl, { opacity: 0, duration: 0.12 })
        }
      }

      const syncTargetsAtPoint = (
        target: Element | null,
        clientX: number,
        clientY: number
      ) => {
        const cursorTarget = target?.closest<HTMLElement>("[data-cursor]")
        const label = cursorTarget?.getAttribute("data-cursor")?.trim() ?? ""
        setPillMode(label)

        const magneticTarget = target?.closest<HTMLElement>("[data-magnetic]")
        if (activeMagnetic && activeMagnetic !== magneticTarget) {
          gsap.to(activeMagnetic, {
            x: 0,
            y: 0,
            duration: 0.35,
            ease: "power3.out",
          })
          activeMagnetic = null
        }

        if (magneticTarget) {
          activeMagnetic = magneticTarget
          const rect = magneticTarget.getBoundingClientRect()
          const relX = clientX - (rect.left + rect.width / 2)
          const relY = clientY - (rect.top + rect.height / 2)
          gsap.to(magneticTarget, {
            x: Math.max(-10, Math.min(10, relX * 0.22)),
            y: Math.max(-8, Math.min(8, relY * 0.22)),
            duration: 0.25,
            ease: "power3.out",
          })
        }
      }

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return

        lastX = event.clientX
        lastY = event.clientY

        if (!visible) {
          visible = true
          gsap.to([ring, dot], {
            opacity: 1,
            duration: 0.2,
            ease: "power2.out",
          })
        }

        ringX(event.clientX)
        ringY(event.clientY)
        dotX(event.clientX)
        dotY(event.clientY)

        const target = event.target instanceof Element ? event.target : null
        syncTargetsAtPoint(target, event.clientX, event.clientY)
      }

      const onScroll = () => {
        if (!visible) return
        const hit = document.elementFromPoint(lastX, lastY)
        syncTargetsAtPoint(hit, lastX, lastY)
      }

      const onPointerDown = () => {
        gsap.to(ring, { scale: 0.88, duration: 0.12, ease: "power2.out" })
      }

      const onPointerUp = () => {
        gsap.to(ring, { scale: 1, duration: 0.18, ease: "power3.out" })
      }

      const onPointerLeave = () => {
        visible = false
        setPillMode("")
        gsap.to([ring, dot], { opacity: 0, duration: 0.18 })
        if (activeMagnetic) {
          gsap.to(activeMagnetic, { x: 0, y: 0, duration: 0.3 })
          activeMagnetic = null
        }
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
        if (activeMagnetic) {
          gsap.set(activeMagnetic, { x: 0, y: 0 })
        }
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
        data-mode="ring"
        className="fixed top-0 left-0 flex h-9 w-9 items-center justify-center rounded-full border border-primary/70 bg-transparent transition-[width,height,background-color,border-color] duration-200 ease-out data-[mode=pill]:h-8 data-[mode=pill]:w-auto data-[mode=pill]:border-brand-secondary data-[mode=pill]:bg-primary data-[mode=pill]:px-3.5 data-[mode=pill]:shadow-[0_0_20px_color-mix(in_oklch,var(--brand-secondary)_35%,transparent)]"
      >
        <span
          ref={labelRef}
          className="font-mono text-[10px] font-semibold tracking-widest whitespace-nowrap text-primary-foreground uppercase opacity-0"
        />
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-brand-secondary shadow-[0_0_8px_var(--brand-secondary)]"
      />
    </div>
  )
}
