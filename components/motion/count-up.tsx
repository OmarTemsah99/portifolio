"use client"

import * as React from "react"

import { gsap, useGSAP } from "@/lib/gsap"

interface CountUpProps {
  to: number
  prefix?: string
  suffix?: string
  className?: string
}

export function CountUp({
  to,
  prefix = "",
  suffix = "",
  className,
}: CountUpProps) {
  const numRef = React.useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!numRef.current) return
      const counter = { val: 0 }

      gsap.fromTo(
        counter,
        { val: 0 },
        {
          val: to,
          duration: 1.15,
          ease: "expo.out",
          onUpdate: () => {
            if (numRef.current) {
              numRef.current.textContent = `${prefix}${Math.round(counter.val)}${suffix}`
            }
          },
        }
      )
    })
  }, [to, prefix, suffix])

  return (
    <span ref={numRef} className={className}>
      {`${prefix}${to}${suffix}`}
    </span>
  )
}
