"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface ChaosModeContextValue {
  notesMode: boolean
  toggleNotesMode: () => void
}

const ChaosModeContext = React.createContext<ChaosModeContextValue>({
  notesMode: false,
  toggleNotesMode: () => {},
})

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false
  }
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

export function ChaosModeProvider({ children }: { children: React.ReactNode }) {
  const [notesMode, setNotesMode] = React.useState(false)

  const toggleNotesMode = React.useCallback(() => {
    setNotesMode((prev) => !prev)
  }, [])

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key.toLowerCase() !== "n") return
      if (isTypingTarget(event.target)) return
      setNotesMode((prev) => !prev)
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const value = React.useMemo(
    () => ({ notesMode, toggleNotesMode }),
    [notesMode, toggleNotesMode]
  )

  return (
    <ChaosModeContext.Provider value={value}>
      {children}
    </ChaosModeContext.Provider>
  )
}

export function useChaosMode() {
  return React.useContext(ChaosModeContext)
}

export function EngineerNote({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const { notesMode } = useChaosMode()
  if (!notesMode) return null

  return (
    <aside
      aria-label="Engineer margin note"
      className={cn(
        "inline-flex max-w-md animate-in items-start gap-2 rounded-lg border border-brand-secondary/50 bg-brand-secondary/10 px-3 py-2 font-mono text-xs leading-relaxed text-foreground shadow-sm backdrop-blur-sm duration-200 fade-in-0 slide-in-from-bottom-1",
        className
      )}
    >
      <span className="shrink-0 font-semibold text-brand-secondary">
        [Note]
      </span>
      <span className="text-muted-foreground">{children}</span>
    </aside>
  )
}
