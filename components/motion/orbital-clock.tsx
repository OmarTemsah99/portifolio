"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const HOUR_TICKS = Array.from({ length: 12 }, (_, i) => i)

export function OrbitalClock({ className }: { className?: string }) {
  const hourRef = React.useRef<HTMLDivElement>(null)
  const minuteRef = React.useRef<HTMLDivElement>(null)
  const secondRef = React.useRef<HTMLDivElement>(null)
  const digitalRef = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Cairo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })

    function updateClock() {
      const now = new Date()
      const parts = formatter.formatToParts(now)
      const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0)
      const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0)
      const s = Number(parts.find((p) => p.type === "second")?.value ?? 0)

      const hourDeg = ((h % 12) + m / 60) * 30
      const minDeg = (m + s / 60) * 6
      const secDeg = s * 6

      if (hourRef.current) {
        hourRef.current.style.transform = `rotate(${hourDeg}deg)`
      }
      if (minuteRef.current) {
        minuteRef.current.style.transform = `rotate(${minDeg}deg)`
      }
      if (secondRef.current) {
        secondRef.current.style.transform = `rotate(${secDeg}deg)`
      }
      if (digitalRef.current) {
        digitalRef.current.textContent = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
      }
    }

    updateClock()
    const timer = window.setInterval(updateClock, 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div
      className={cn(
        "relative flex aspect-square w-full max-w-[360px] items-center justify-center rounded-full border border-border bg-card shadow-lg select-none",
        className
      )}
      aria-label="Live Cairo local time orbital dial"
    >
      <div className="pointer-events-none absolute inset-[14%] rounded-full border border-border/70" />
      <div className="pointer-events-none absolute inset-[28%] rounded-full border border-dashed border-border/60" />

      {HOUR_TICKS.map((tick) => (
        <div
          key={tick}
          aria-hidden="true"
          className="pointer-events-none absolute inset-4"
          style={{ transform: `rotate(${tick * 30}deg)` }}
        >
          <span className="mx-auto block font-mono text-[10px] text-muted-foreground tabular-nums">
            {tick === 0 ? "12" : tick}
          </span>
        </div>
      ))}

      <div
        ref={hourRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14%] transition-transform duration-500 ease-out"
      >
        <div className="mx-auto -mt-2.5 size-5 rounded-full bg-foreground shadow-sm" />
      </div>

      <div
        ref={minuteRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14%] transition-transform duration-500 ease-out"
      >
        <div className="mx-auto -mt-1.5 size-3 rounded-full bg-primary shadow-sm" />
      </div>

      <div
        ref={secondRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14%] transition-transform duration-200 ease-linear"
      >
        <div className="mx-auto -mt-1 size-2 rounded-full bg-brand-secondary" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-1 text-center">
        <span className="font-mono text-[10px] tracking-widest text-brand-secondary uppercase">
          (Cairo · EET)
        </span>
        <span
          ref={digitalRef}
          className="font-mono text-xl font-semibold tracking-tight text-foreground tabular-nums sm:text-2xl"
        >
          --:--:--
        </span>
        <span className="font-mono text-[10px] text-muted-foreground">
          30.0444° N · 31.2357° E
        </span>
      </div>
    </div>
  )
}
