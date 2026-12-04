"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const TOKENS = [
  "Next.js",
  "NestJS",
  "GraphQL",
  "TypeScript",
  "ESP32",
  "C++",
  "Prisma",
  "GSAP",
  "shadcn/ui",
  "MCP",
  "Docker",
  "OTT",
]

interface PhysicsBody {
  x: number
  y: number
  vx: number
  vy: number
  w: number
  h: number
  label: string
  accent: boolean
}

export function PhysicsPlayground({ className }: { className?: string }) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const bodiesRef = React.useRef<PhysicsBody[]>([])
  const tokenIdxRef = React.useRef(0)
  const [count, setCount] = React.useState(0)

  const spawnToken = React.useCallback((x: number, y: number) => {
    const label = TOKENS[tokenIdxRef.current % TOKENS.length]
    const accent = tokenIdxRef.current % 3 === 0
    tokenIdxRef.current += 1

    const width = Math.max(74, label.length * 10 + 30)
    const height = 34
    bodiesRef.current.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 260,
      vy: -80 - Math.random() * 90,
      w: width,
      h: height,
      label,
      accent,
    })
    if (bodiesRef.current.length > 28) {
      bodiesRef.current.shift()
    }
    setCount(bodiesRef.current.length)
  }, [])

  React.useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false

    let width = container.clientWidth
    let height = container.clientHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    function resize() {
      if (!container || !canvas || !ctx) return
      width = container.clientWidth
      height = container.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    if (bodiesRef.current.length === 0) {
      const seedCount = 5
      for (let i = 0; i < seedCount; i++) {
        const sx = (width / (seedCount + 1)) * (i + 1)
        const sy = reduced ? height - 48 : 36 + i * 16
        spawnToken(sx, sy)
      }
    }

    let raf = 0
    let lastTime = performance.now()
    let visible = true

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) {
        lastTime = performance.now()
        raf = requestAnimationFrame(loop)
      }
    })
    io.observe(container)

    function drawRoundedRect(
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) {
      c.beginPath()
      c.roundRect(x, y, w, h, r)
      c.closePath()
    }

    function loop(now: number) {
      if (!ctx) return
      const dt = Math.min((now - lastTime) / 1000, 0.033)
      lastTime = now

      const styles = getComputedStyle(container!)
      const fgColor =
        styles.getPropertyValue("--foreground").trim() || "#f4f7fa"
      const primaryColor =
        styles.getPropertyValue("--primary").trim() || "#309bf7"
      const cyanColor =
        styles.getPropertyValue("--brand-secondary").trim() || "#00d0e6"
      const cardColor = styles.getPropertyValue("--card").trim() || "#0c1219"
      const borderColor =
        styles.getPropertyValue("--border").trim() || "rgba(255,255,255,0.12)"

      const bodies = bodiesRef.current

      if (!reduced) {
        const gravity = 820
        for (const b of bodies) {
          b.vy += gravity * dt
          b.x += b.vx * dt
          b.y += b.vy * dt

          const halfW = b.w / 2
          const halfH = b.h / 2

          if (b.x - halfW < 8) {
            b.x = 8 + halfW
            b.vx = Math.abs(b.vx) * 0.65
          } else if (b.x + halfW > width - 8) {
            b.x = width - 8 - halfW
            b.vx = -Math.abs(b.vx) * 0.65
          }

          if (b.y + halfH > height - 8) {
            b.y = height - 8 - halfH
            b.vy = -Math.abs(b.vy) * 0.42
            b.vx *= 0.92
            if (Math.abs(b.vy) < 18) b.vy = 0
          }
          if (b.y - halfH < 8) {
            b.y = 8 + halfH
            b.vy = Math.abs(b.vy) * 0.5
          }
        }

        // Light capsule separation pass
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i]
            const b = bodies[j]
            const dx = b.x - a.x
            const dy = b.y - a.y
            const minX = (a.w + b.w) / 2
            const minY = (a.h + b.h) / 2
            const ox = minX - Math.abs(dx)
            const oy = minY - Math.abs(dy)
            if (ox > 0 && oy > 0) {
              if (ox < oy) {
                const push = ox * 0.5 * (dx < 0 ? -1 : 1)
                a.x -= push
                b.x += push
                a.vx -= push * 4
                b.vx += push * 4
              } else {
                const push = oy * 0.5 * (dy < 0 ? -1 : 1)
                a.y -= push
                b.y += push
                a.vy -= push * 4
                b.vy += push * 4
              }
            }
          }
        }
      }

      ctx.clearRect(0, 0, width, height)
      ctx.font =
        "600 12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"

      for (const b of bodies) {
        const left = b.x - b.w / 2
        const top = b.y - b.h / 2

        drawRoundedRect(ctx, left, top, b.w, b.h, 17)
        ctx.fillStyle = cardColor
        ctx.fill()
        ctx.lineWidth = 1.5
        ctx.strokeStyle = b.accent ? cyanColor : primaryColor
        ctx.stroke()

        ctx.fillStyle = fgColor
        ctx.fillText(b.label, b.x, b.y + 0.5)
      }

      // Subtle floor line
      ctx.strokeStyle = borderColor
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(12, height - 8)
      ctx.lineTo(width - 12, height - 8)
      ctx.stroke()

      if (visible && !reduced) {
        raf = requestAnimationFrame(loop)
      } else {
        raf = 0
      }
    }

    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [spawnToken])

  function handlePointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    spawnToken(event.clientX - rect.left, event.clientY - rect.top)
  }

  function handleReset() {
    bodiesRef.current = []
    setCount(0)
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-[240px] w-full overflow-hidden rounded-xl border border-dashed border-border bg-card/35 sm:h-[260px]",
        className
      )}
    >
      <div className="pointer-events-none absolute top-3 right-3 left-3 z-10 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-muted-foreground">
          Click anywhere to drop stack tokens · {count} active
        </span>
        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={handleReset}
          className="pointer-events-auto"
        >
          <RotateCcw data-icon="inline-start" />
          Clear
        </Button>
      </div>

      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        aria-label="Interactive physics sandbox — click to drop technology tokens"
        className="size-full cursor-crosshair touch-manipulation"
      />
    </div>
  )
}
