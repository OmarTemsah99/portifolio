"use client"

import * as React from "react"
import Lenis from "lenis"

import { gsap, ScrollTrigger } from "@/lib/gsap"

export interface ScrollToOptions {
  offset?: number
  duration?: number
  immediate?: boolean
}

interface LenisContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: ScrollToOptions
  ) => void
  stop: () => void
  start: () => void
}

const LenisContext = React.createContext<LenisContextValue>({
  scrollTo: (target, options) => {
    if (typeof window === "undefined") return
    const offset = options?.offset ?? 0
    if (typeof target === "number") {
      window.scrollTo({ top: target + offset, behavior: "auto" })
      return
    }
    const element =
      typeof target === "string"
        ? (document.querySelector(target) as HTMLElement | null)
        : target
    if (!element) return
    const top = element.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: "auto" })
  },
  stop: () => {},
  start: () => {},
})

export function useLenis() {
  return React.useContext(LenisContext)
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = React.useRef<Lenis | null>(null)

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mediaQuery.matches) {
      return
    }

    const html = document.documentElement
    const previousScrollBehavior = html.style.scrollBehavior
    html.style.scrollBehavior = "auto"

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      autoRaf: false,
    })

    lenisRef.current = lenis

    const onScroll = () => {
      ScrollTrigger.update()
    }
    lenis.on("scroll", onScroll)

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        gsap.ticker.remove(onTick)
        lenis.off("scroll", onScroll)
        lenis.destroy()
        lenisRef.current = null
        html.style.scrollBehavior = previousScrollBehavior
      }
    }
    mediaQuery.addEventListener("change", onMotionChange)

    return () => {
      mediaQuery.removeEventListener("change", onMotionChange)
      gsap.ticker.remove(onTick)
      lenis.off("scroll", onScroll)
      lenis.destroy()
      lenisRef.current = null
      html.style.scrollBehavior = previousScrollBehavior
    }
  }, [])

  const scrollTo = React.useCallback(
    (target: string | number | HTMLElement, options?: ScrollToOptions) => {
      const lenis = lenisRef.current
      if (lenis) {
        lenis.scrollTo(target, {
          offset: options?.offset ?? 0,
          duration: options?.duration,
          immediate: options?.immediate,
        })
        return
      }

      const offset = options?.offset ?? 0
      if (typeof target === "number") {
        window.scrollTo({ top: target + offset, behavior: "auto" })
        return
      }
      const element =
        typeof target === "string"
          ? (document.querySelector(target) as HTMLElement | null)
          : target
      if (!element) return
      const top = element.getBoundingClientRect().top + window.scrollY + offset
      window.scrollTo({ top, behavior: "auto" })
    },
    []
  )

  const stop = React.useCallback(() => {
    lenisRef.current?.stop()
  }, [])

  const start = React.useCallback(() => {
    lenisRef.current?.start()
  }, [])

  const value = React.useMemo<LenisContextValue>(
    () => ({ scrollTo, stop, start }),
    [scrollTo, stop, start]
  )

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
}
