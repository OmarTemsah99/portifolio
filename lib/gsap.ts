"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger)
}

export const MOTION = {
  ease: {
    out: "power3.out",
    inOut: "power2.inOut",
    snappy: "expo.out",
  },
  duration: {
    fast: 0.25,
    base: 0.55,
    slow: 0.85,
  },
  stagger: {
    tight: 0.06,
    base: 0.1,
  },
  scrollStart: "top 82%",
} as const

export { gsap, ScrollTrigger, useGSAP }
