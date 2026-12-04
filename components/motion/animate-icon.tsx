"use client"

import * as React from "react"

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export type IconAnimationMode = "default" | "path" | "path-loop"
export type IconTriggerEvent = "enter" | "leave" | "view"
export type IconTriggerListener = (event: IconTriggerEvent) => void

export interface AnimateIconContextValue {
  animation: IconAnimationMode
  speed: number
  subscribe: (listener: IconTriggerListener) => () => void
  emit: (event: IconTriggerEvent) => void
}

const AnimateIconContext = React.createContext<AnimateIconContextValue | null>(
  null
)

export function createAnimateIconController(
  animation: IconAnimationMode = "default",
  speed = 1
): AnimateIconContextValue {
  const listeners = new Set<IconTriggerListener>()

  return {
    animation,
    speed,
    subscribe(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    emit(event) {
      for (const listener of listeners) {
        listener(event)
      }
    },
  }
}

export function useAnimateIconContext(): AnimateIconContextValue | null {
  return React.useContext(AnimateIconContext)
}

export interface AnimateIconProviderProps {
  value: AnimateIconContextValue
  children: React.ReactNode
}

export function AnimateIconProvider({
  value,
  children,
}: AnimateIconProviderProps) {
  return (
    <AnimateIconContext.Provider value={value}>
      {children}
    </AnimateIconContext.Provider>
  )
}

export interface AnimateIconProps extends React.ComponentPropsWithoutRef<"div"> {
  animateOnHover?: boolean
  animateOnView?: boolean
  animation?: IconAnimationMode
  speed?: number
  asSpan?: boolean
}

export function AnimateIcon({
  children,
  animateOnHover = false,
  animateOnView = false,
  animation = "default",
  speed = 1,
  asSpan = false,
  className,
  onPointerEnter,
  onPointerLeave,
  ...props
}: AnimateIconProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [controller] = React.useState(() =>
    createAnimateIconController(animation, speed)
  )

  useGSAP(
    () => {
      if (!animateOnView) return
      const node = containerRef.current
      if (!node) return

      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = ScrollTrigger.create({
          trigger: node,
          start: "top 90%",
          once: true,
          onEnter: () => controller.emit("view"),
        })
        return () => trigger.kill()
      })
    },
    { scope: containerRef, dependencies: [animateOnView, controller] }
  )

  function handlePointerEnter(event: React.PointerEvent<HTMLDivElement>) {
    if (animateOnHover) {
      controller.emit("enter")
    }
    onPointerEnter?.(event)
  }

  function handlePointerLeave(event: React.PointerEvent<HTMLDivElement>) {
    if (animateOnHover) {
      controller.emit("leave")
    }
    onPointerLeave?.(event)
  }

  return (
    <AnimateIconContext.Provider value={controller}>
      <div
        ref={containerRef}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className={cn(asSpan && "contents", className)}
        {...props}
      >
        {children}
      </div>
    </AnimateIconContext.Provider>
  )
}
