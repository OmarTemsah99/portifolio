"use client"

import * as React from "react"

import { DecryptedText } from "@/components/motion/decrypted-text"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CERTIFICATIONS, SKILL_GROUPS } from "@/data/skills"
import { gsap, useGSAP } from "@/lib/gsap"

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
                  <CardTitle className="font-mono text-xs tracking-wider text-primary uppercase">
                    {group.category}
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
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              Certifications &amp; Diplomas
            </span>
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              Verified technical foundations
            </h3>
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
      </div>
    </section>
  )
}
