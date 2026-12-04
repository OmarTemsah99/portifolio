"use client"

import * as React from "react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const emptySubscribe = () => () => {}

function useIsMounted() {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
}

function ThemeMorphIcon({ isDark }: { isDark: boolean }) {
  const maskId = React.useId()

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-4 overflow-visible"
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <circle
            cx={isDark ? 17 : 26}
            cy={isDark ? 7 : 2}
            r="6"
            fill="black"
            className="transition-all duration-300 ease-[var(--ease-out-quart)] motion-reduce:transition-none"
          />
        </mask>
      </defs>

      <circle
        cx="12"
        cy="12"
        r={isDark ? 6.5 : 4.5}
        fill="currentColor"
        mask={`url(#${maskId})`}
        className="transition-all duration-300 ease-[var(--ease-out-quart)] motion-reduce:transition-none"
      />

      <g
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className={cn(
          "origin-center transition-all duration-300 ease-[var(--ease-out-quart)] motion-reduce:transition-none",
          isDark
            ? "scale-50 rotate-45 opacity-0"
            : "scale-100 rotate-0 opacity-100"
        )}
      >
        <line x1="12" y1="2" x2="12" y2="4" />
        <line x1="12" y1="20" x2="12" y2="22" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="2" y1="12" x2="4" y2="12" />
        <line x1="20" y1="12" x2="22" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </g>
    </svg>
  )
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useIsMounted()

  const isDark = mounted ? resolvedTheme === "dark" : true

  function handleToggle() {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={handleToggle}
          className="group transition-transform duration-150 active:scale-95"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          <ThemeMorphIcon isDark={isDark} />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        <span>Toggle theme</span>
        <kbd className="rounded bg-background/20 px-1 py-0.5 font-mono text-[10px]">
          D
        </kbd>
      </TooltipContent>
    </Tooltip>
  )
}
