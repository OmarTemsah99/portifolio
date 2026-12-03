"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface SpotlightCardProps extends React.ComponentProps<"div"> {
  spotlightColor?: string
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "color-mix(in oklch, var(--primary) 16%, transparent)",
  onPointerMove,
  ...props
}: SpotlightCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null)

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect()
      cardRef.current.style.setProperty(
        "--spot-x",
        `${event.clientX - rect.left}px`
      )
      cardRef.current.style.setProperty(
        "--spot-y",
        `${event.clientY - rect.top}px`
      )
    }
    onPointerMove?.(event)
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={cn("group/spotlight relative rounded-xl", className)}
      {...props}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100 motion-reduce:hidden"
        style={{
          background: `radial-gradient(380px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 75%)`,
        }}
      />
    </div>
  )
}
