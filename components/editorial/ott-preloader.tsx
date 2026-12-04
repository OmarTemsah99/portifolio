"use client"

import * as React from "react"

import { useLenis } from "@/components/editorial/lenis-provider"
import { AnimatedLogo } from "@/components/motion/animated-logo"
import { DecryptedText } from "@/components/motion/decrypted-text"
import { gsap, useGSAP } from "@/lib/gsap"

const STORAGE_KEY = "ott-intro-seen"
export const REPLAY_INTRO_EVENT = "ott-replay-intro"

interface PreloaderState {
  active: boolean
  runId: number
}

const SERVER_SNAPSHOT: PreloaderState = { active: false, runId: 0 }

let initialized = false
let state: PreloaderState = SERVER_SNAPSHOT
const listeners = new Set<() => void>()

function emitChange() {
  for (const listener of listeners) {
    listener()
  }
}

function ensureInitialized() {
  if (initialized || typeof window === "undefined") return
  initialized = true
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  let seen = false
  try {
    seen = window.sessionStorage.getItem(STORAGE_KEY) === "1"
  } catch {
    seen = false
  }
  state = { active: !reduced && !seen, runId: !reduced && !seen ? 1 : 0 }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): PreloaderState {
  ensureInitialized()
  return state
}

function getServerSnapshot(): PreloaderState {
  return SERVER_SNAPSHOT
}

function dismissPreloader() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1")
  } catch {
    // Ignore storage errors in restricted contexts
  }
  if (!state.active) return
  state = { ...state, active: false }
  emitChange()
}

function replayPreloader() {
  if (typeof window === "undefined") return
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return
  }
  try {
    window.sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage errors in restricted contexts
  }
  initialized = true
  state = { active: true, runId: state.runId + 1 }
  emitChange()
}

export function OttPreloader() {
  const { active, runId } = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )
  const { stop, start } = useLenis()
  const curtainRef = React.useRef<HTMLDivElement>(null)
  const counterRef = React.useRef<HTMLSpanElement>(null)
  const metaRef = React.useRef<HTMLDivElement>(null)
  const liftStartedRef = React.useRef(false)
  const counterDoneRef = React.useRef(false)
  const logoDoneRef = React.useRef(false)

  React.useEffect(() => {
    const onReplay = () => {
      replayPreloader()
    }
    window.addEventListener(REPLAY_INTRO_EVENT, onReplay)
    return () => {
      window.removeEventListener(REPLAY_INTRO_EVENT, onReplay)
    }
  }, [])

  React.useEffect(() => {
    if (!active) return
    stop()
    return () => {
      start()
    }
  }, [active, stop, start])

  const triggerLift = React.useCallback(() => {
    if (liftStartedRef.current) return
    liftStartedRef.current = true
    const curtain = curtainRef.current
    if (!curtain) {
      dismissPreloader()
      start()
      return
    }

    gsap.to(curtain, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.72,
      ease: "expo.inOut",
      onComplete: () => {
        start()
        dismissPreloader()
      },
    })
  }, [start])

  const maybeLift = React.useCallback(() => {
    if (counterDoneRef.current && logoDoneRef.current) {
      triggerLift()
    }
  }, [triggerLift])

  const handleLogoComplete = React.useCallback(() => {
    logoDoneRef.current = true
    maybeLift()
  }, [maybeLift])

  useGSAP(
    () => {
      if (!active) return
      liftStartedRef.current = false
      counterDoneRef.current = false
      logoDoneRef.current = false

      const curtain = curtainRef.current
      const counterEl = counterRef.current
      if (!curtain || !counterEl) return

      gsap.set(curtain, { clipPath: "inset(0% 0% 0% 0%)" })
      if (metaRef.current) {
        gsap.fromTo(
          metaRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
        )
      }

      const progress = { value: 0 }
      gsap.to(progress, {
        value: 100,
        duration: 1.4,
        ease: "power2.inOut",
        onUpdate: () => {
          if (!counterRef.current) return
          const rounded = Math.min(100, Math.round(progress.value))
          counterRef.current.textContent = `${String(rounded).padStart(2, "0")}%`
        },
        onComplete: () => {
          counterDoneRef.current = true
          maybeLift()
        },
      })

      const fallbackTimer = window.setTimeout(() => {
        counterDoneRef.current = true
        logoDoneRef.current = true
        triggerLift()
      }, 2600)

      return () => {
        window.clearTimeout(fallbackTimer)
      }
    },
    { scope: curtainRef, dependencies: [active, runId], revertOnUpdate: true }
  )

  if (!active) {
    return null
  }

  return (
    <div
      ref={curtainRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Omar Temsah portfolio"
      className="fixed inset-0 z-[60] flex flex-col justify-between bg-background px-6 py-8 text-foreground md:px-12 md:py-10"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div
        ref={metaRef}
        className="flex items-center justify-between border-b border-border pb-4 font-mono text-xs tracking-widest uppercase"
      >
        <span className="text-brand-secondary">
          <DecryptedText
            text="OMAR TEMSAH // HARDWARE TO CLOUD"
            animateOn="view"
            effect="flip"
            sequential
            speed={32}
            scrambleColor="var(--brand-secondary)"
          />
        </span>
        <button
          type="button"
          onClick={triggerLift}
          className="text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          [ SKIP INTRO ]
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-[300px] sm:max-w-[360px]">
          <AnimatedLogo
            key={runId}
            variant="preloader"
            onIntroComplete={handleLogoComplete}
            className="w-full max-w-none"
          />
        </div>
      </div>

      <div className="flex items-end justify-between border-t border-border pt-4">
        <div className="flex flex-col gap-1 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          <span>SYSTEM BOOT // PORTFOLIO 2026</span>
          <span className="text-primary">NEW CAIRO · UTC+02:00</span>
        </div>
        <span
          ref={counterRef}
          className="font-mono text-3xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl"
        >
          00%
        </span>
      </div>
    </div>
  )
}
