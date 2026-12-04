"use client"

import * as React from "react"
import { Database, Layers, ShieldCheck } from "lucide-react"

import {
  CircuitSvgIcon,
  HardwareGearIcon,
  OrbitSvgIcon,
  TerminalSvgIcon,
} from "@/components/motion/animated-icons"
import { DecryptedText } from "@/components/motion/decrypted-text"
import { PhysicsPlayground } from "@/components/motion/physics-playground"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import { EngineerNote } from "@/components/providers/chaos-mode-provider"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CERTIFICATIONS, SKILL_GROUPS } from "@/data/skills"
import { gsap, useGSAP } from "@/lib/gsap"

function renderCategoryIcon(category: string) {
  switch (category) {
    case "Languages":
      return <TerminalSvgIcon />
    case "Frontend":
      return <Layers className="size-4 text-primary" />
    case "Backend & APIs":
      return <OrbitSvgIcon />
    case "Databases & ORMs":
      return <Database className="size-4 text-brand-secondary" />
    case "Embedded & IoT":
      return <CircuitSvgIcon />
    default:
      return <HardwareGearIcon />
  }
}

export function SkillsSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = sectionRef.current?.querySelector(
          "[data-skills-heading]"
        )
        const cards = sectionRef.current?.querySelectorAll("[data-skill-card]")
        const certs = sectionRef.current?.querySelectorAll("[data-cert-item]")
        const sandbox = sectionRef.current?.querySelector(
          "[data-skills-sandbox]"
        )

        if (heading) {
          gsap.fromTo(
            heading,
            { clipPath: "inset(0 0 100% 0)", y: 36, opacity: 0 },
            {
              clipPath: "inset(0 0 0% 0)",
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "expo.out",
              clearProps: "transform,opacity,clipPath",
              scrollTrigger: {
                trigger: heading,
                start: "top 86%",
                once: true,
              },
            }
          )
        }

        if (cards && cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 52, scale: 0.93, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.75,
              ease: "expo.out",
              stagger: 0.08,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: cards[0],
                start: "top 84%",
                once: true,
              },
            }
          )
        }

        if (certs && certs.length > 0) {
          gsap.fromTo(
            certs,
            { x: -24, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power3.out",
              stagger: 0.05,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: certs[0],
                start: "top 88%",
                once: true,
              },
            }
          )
        }

        if (sandbox) {
          gsap.fromTo(
            sandbox,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "expo.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: sandbox,
                start: "top 88%",
                once: true,
              },
            }
          )
        }
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-b border-border py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-3" data-skills-heading>
          <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
            <DecryptedText text="04 / Capabilities & Stack" />
          </span>
          <h2
            id="skills-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            End-to-end engineering toolkit.
          </h2>
          <EngineerNote>
            Scroll down past certifications for a little physics sandbox
            inspired by Obys&apos;s &ldquo;Click... Clack...&rdquo; playground.
          </EngineerNote>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <SpotlightCard
              key={group.category}
              data-skill-card
              className="will-change-transform"
            >
              <Card size="sm" className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-mono text-xs tracking-wider text-primary uppercase">
                    {renderCategoryIcon(group.category)}
                    <span>{group.category}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </SpotlightCard>
          ))}
        </div>

        <Separator className="my-12" />

        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-brand-secondary" />
            <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              Certifications &amp; Diplomas
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                data-cert-item
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card/50 px-3.5 py-2.5 will-change-transform"
              >
                <span className="text-sm font-medium text-foreground">
                  {cert.title}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                  {cert.issuer}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3" data-skills-sandbox>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
              Click... Clack... / Stack Physics Toy
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              Interactive 2D collision arena
            </span>
          </div>
          <PhysicsPlayground />
        </div>
      </div>
    </section>
  )
}
