"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_+#"

interface DecryptedTextProps {
  text: string
  className?: string
  speed?: number
}

export function DecryptedText({
  text,
  className,
  speed = 26,
}: DecryptedTextProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = React.useState(text)
  const hasPlayedRef = React.useRef(false)

  React.useEffect(() => {
    const node = ref.current
    if (!node) return

    const reduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
    if (reduced) return

    let timer: ReturnType<typeof setInterval> | undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasPlayedRef.current) return
        hasPlayedRef.current = true
        observer.disconnect()

        let iteration = 0
        timer = setInterval(() => {
          iteration += 0.65
          const next = text
            .split("")
            .map((char, index) => {
              if (char === " " || char === "/" || char === "&") return char
              if (index < iteration) return text[index]
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            })
            .join("")
          setDisplay(next)

          if (iteration >= text.length) {
            if (timer) clearInterval(timer)
            setDisplay(text)
          }
        }, speed)
      },
      { threshold: 0.2 }
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
      if (timer) clearInterval(timer)
    }
  }, [text, speed])

  return (
    <span ref={ref} className={cn(className)}>
      {display}
    </span>
  )
}
