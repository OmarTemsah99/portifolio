"use client"

import * as React from "react"
import Link from "next/link"

import {
  AnimateIconProvider,
  createAnimateIconController,
} from "@/components/motion/animate-icon"
import { cn } from "@/lib/utils"

export interface EditorialButtonProps {
  label: string
  variant?: "primary" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  href?: string
  external?: boolean
  download?: string | boolean
  target?: string
  rel?: string
  type?: "button" | "submit" | "reset"
  onClick?: React.MouseEventHandler<HTMLElement>
  cursorLabel?: string
  magnetic?: boolean
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
  className?: string
  ariaLabel?: string
}

const SIZE_CLASSES: Record<
  NonNullable<EditorialButtonProps["size"]>,
  string
> = {
  sm: "px-3.5 py-2 text-[11px]",
  md: "px-5 py-3 text-xs",
  lg: "px-6 py-3.5 text-xs",
}

const VARIANT_CLASSES: Record<
  NonNullable<EditorialButtonProps["variant"]>,
  string
> = {
  primary:
    "border border-primary bg-primary text-primary-foreground before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-foreground before:transition-transform before:duration-250 before:ease-[var(--ease-out-quart)] hover:border-foreground hover:before:scale-y-100 motion-reduce:before:hidden",
  outline:
    "border border-border bg-transparent text-foreground before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-primary before:transition-transform before:duration-250 before:ease-[var(--ease-out-quart)] hover:border-primary hover:before:scale-y-100 motion-reduce:before:hidden",
  ghost:
    "border border-transparent bg-transparent px-1 py-1.5 text-muted-foreground hover:text-foreground after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:origin-left after:scale-x-0 after:bg-brand-secondary after:transition-transform after:duration-250 after:ease-[var(--ease-out-quart)] hover:after:scale-x-100 motion-reduce:after:hidden",
}

const INCOMING_TEXT_CLASS: Record<
  NonNullable<EditorialButtonProps["variant"]>,
  string
> = {
  primary: "text-background",
  outline: "text-primary-foreground",
  ghost: "text-foreground",
}

export function EditorialButton({
  label,
  variant = "primary",
  size = "md",
  href,
  external = false,
  download,
  target,
  rel,
  type = "button",
  onClick,
  cursorLabel,
  magnetic = false,
  iconLeft,
  iconRight,
  className,
  ariaLabel,
}: EditorialButtonProps) {
  const [iconController] = React.useState(() =>
    createAnimateIconController("default", 1)
  )

  const sharedClass = cn(
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden font-mono font-semibold tracking-widest uppercase transition-transform duration-150 ease-[var(--ease-out-quart)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.97] motion-reduce:transform-none",
    SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    className
  )

  const iconHoverColor =
    variant === "primary"
      ? "group-hover:text-background"
      : variant === "outline"
        ? "group-hover:text-primary-foreground"
        : "group-hover:text-foreground"

  function handlePointerEnter() {
    iconController.emit("enter")
  }

  function handlePointerLeave() {
    iconController.emit("leave")
  }

  const innerContent = (
    <AnimateIconProvider value={iconController}>
      {iconLeft && (
        <span
          className={cn(
            "relative z-10 inline-flex shrink-0 items-center transition-colors duration-200",
            iconHoverColor
          )}
        >
          {iconLeft}
        </span>
      )}

      <span className="relative z-10 inline-block overflow-hidden leading-none">
        <span className="block transition-transform duration-250 ease-[var(--ease-out-quart)] group-hover:-translate-y-full motion-reduce:transform-none">
          {label}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 block translate-y-full transition-transform duration-250 ease-[var(--ease-out-quart)] group-hover:translate-y-0 motion-reduce:hidden",
            INCOMING_TEXT_CLASS[variant]
          )}
        >
          {label}
        </span>
      </span>

      {iconRight && (
        <span
          className={cn(
            "relative z-10 inline-flex shrink-0 items-center transition-colors duration-200",
            iconHoverColor
          )}
        >
          {iconRight}
        </span>
      )}
    </AnimateIconProvider>
  )

  const dataAttrs: Record<string, string | boolean | undefined> = {}
  if (cursorLabel) dataAttrs["data-cursor"] = cursorLabel
  if (magnetic) dataAttrs["data-magnetic"] = true

  if (href) {
    const isPlainAnchor =
      external ||
      Boolean(download) ||
      target === "_blank" ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("#") ||
      href.endsWith(".pdf")

    if (isPlainAnchor) {
      return (
        <a
          href={href}
          target={target ?? (external ? "_blank" : undefined)}
          rel={
            rel ?? (external || target === "_blank" ? "noreferrer" : undefined)
          }
          download={download}
          onClick={onClick}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          aria-label={ariaLabel}
          className={sharedClass}
          {...dataAttrs}
        >
          {innerContent}
        </a>
      )
    }

    return (
      <Link
        href={href}
        onClick={onClick}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        aria-label={ariaLabel}
        className={sharedClass}
        {...dataAttrs}
      >
        {innerContent}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      aria-label={ariaLabel}
      className={sharedClass}
      {...dataAttrs}
    >
      {innerContent}
    </button>
  )
}
