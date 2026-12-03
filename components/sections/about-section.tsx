"use client"

import * as React from "react"
import { Award, GraduationCap } from "lucide-react"

import { DecryptedText } from "@/components/motion/decrypted-text"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SITE } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"

export function AboutSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  const manifestoWords = React.useMemo(
    () => SITE.about.paragraphs[0].split(" "),
    []
  )

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = sectionRef.current?.querySelector(
          "[data-about-heading]"
        )
        const words = sectionRef.current?.querySelectorAll("[data-about-word]")
        const paragraphs =
          sectionRef.current?.querySelectorAll("[data-about-para]")
        const cards = sectionRef.current?.querySelectorAll("[data-about-card]")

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

        if (words && words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0.18 },
            {
              opacity: 1,
              stagger: 0.05,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 75%",
                end: "center 45%",
                scrub: 0.5,
              },
            }
          )
        }

        if (paragraphs && paragraphs.length > 0) {
          gsap.fromTo(
            paragraphs,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.12,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: paragraphs[0],
                start: "top 85%",
                once: true,
              },
            }
          )
        }

        if (cards && cards.length > 0) {
          gsap.fromTo(
            cards,
            { x: 56, scale: 0.95, opacity: 0 },
            {
              x: 0,
              scale: 1,
              opacity: 1,
              duration: 0.8,
              ease: "expo.out",
              stagger: 0.15,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: cards[0],
                start: "top 84%",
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
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-b border-border py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-3" data-about-heading>
          <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
            <DecryptedText text="01 / About & Foundations" />
          </span>
          <h2
            id="about-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Hardware discipline meets full-stack velocity.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <p className="max-w-[60ch] text-xl leading-snug font-medium tracking-tight text-foreground sm:text-2xl">
              {manifestoWords.map((word, index) => (
                <React.Fragment key={index}>
                  <span data-about-word className="inline-block">
                    {word}
                  </span>
                  {index < manifestoWords.length - 1 ? " " : null}
                </React.Fragment>
              ))}
            </p>

            {SITE.about.paragraphs.slice(1).map((paragraph, index) => (
              <p
                key={index}
                data-about-para
                className="max-w-[65ch] text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <SpotlightCard data-about-card className="will-change-transform">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 text-primary">
                    <GraduationCap className="size-4" />
                    <span className="font-mono text-xs tracking-wider uppercase">
                      Education
                    </span>
                  </div>
                  <CardTitle>Dual Engineering Degree</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  {SITE.about.education.map((edu) => (
                    <div
                      key={edu.institution}
                      className="flex flex-col gap-1 border-l-2 border-border pl-3.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-medium text-foreground">
                          {edu.institution}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {edu.degree}
                      </p>
                      {edu.details && (
                        <p className="font-mono text-xs text-brand-secondary">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </SpotlightCard>

            <SpotlightCard data-about-card className="will-change-transform">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 text-brand-secondary">
                    <Award className="size-4" />
                    <span className="font-mono text-xs tracking-wider uppercase">
                      Competition Honors
                    </span>
                  </div>
                  <CardTitle>Startup &amp; Innovation Recognition</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {SITE.about.awards.map((award) => (
                    <Badge key={award} variant="secondary">
                      {award}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  )
}
