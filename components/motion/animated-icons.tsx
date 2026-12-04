"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export function CircuitSvgIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-4 text-brand-secondary", className)}
    >
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9 7V3m6 4V3M9 21v-4m6 4v-4M7 9H3m4 6H3m18-6h-4m4 6h-4" />
      <circle
        cx="12"
        cy="12"
        r="2"
        className="animate-pulse fill-brand-secondary/40 motion-reduce:animate-none"
      />
    </svg>
  )
}

export function OrbitSvgIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("size-4 text-primary", className)}
    >
      <circle cx="12" cy="12" r="2.2" className="fill-primary" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="4.2"
        transform="rotate(-25 12 12)"
        className="origin-center"
      />
      <circle
        cx="19"
        cy="8.5"
        r="1.4"
        className="animate-pulse fill-brand-secondary stroke-none motion-reduce:animate-none"
      />
    </svg>
  )
}

export function TerminalSvgIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-4 text-primary", className)}
    >
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="m7.5 10 3 2.5-3 2.5" />
      <line
        x1="13"
        y1="15"
        x2="16.5"
        y2="15"
        className="animate-pulse stroke-brand-secondary motion-reduce:animate-none"
      />
    </svg>
  )
}

export function HardwareGearIcon({ className }: { className?: string }) {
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
        "size-4 animate-[spin_10s_linear_infinite] text-primary motion-reduce:animate-none",
        className
      )}
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
    </svg>
  )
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
        "size-4 transition-transform duration-300",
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
