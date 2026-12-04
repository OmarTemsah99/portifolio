"use client"

import * as React from "react"
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons"
import { DecryptedText } from "@/components/motion/decrypted-text"
import { SpotlightCard } from "@/components/motion/spotlight-card"
import { EngineerNote } from "@/components/providers/chaos-mode-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SITE } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"

export function ContactSection() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const [copiedField, setCopiedField] = React.useState<
    "email" | "phone" | null
  >(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = sectionRef.current?.querySelector(
          "[data-contact-heading]"
        )
        const leftCard = sectionRef.current?.querySelector(
          "[data-contact-left]"
        )
        const rightCard = sectionRef.current?.querySelector(
          "[data-contact-right]"
        )
        const bar = sectionRef.current?.querySelector("[data-contact-bar]")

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

        if (leftCard && rightCard) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: leftCard,
              start: "top 84%",
              once: true,
            },
          })

          tl.fromTo(
            leftCard,
            { x: -48, scale: 0.95, opacity: 0 },
            {
              x: 0,
              scale: 1,
              opacity: 1,
              duration: 0.8,
              ease: "expo.out",
              clearProps: "transform,opacity",
            },
            0
          ).fromTo(
            rightCard,
            { x: 48, scale: 0.95, opacity: 0 },
            {
              x: 0,
              scale: 1,
              opacity: 1,
              duration: 0.8,
              ease: "expo.out",
              clearProps: "transform,opacity",
            },
            "<"
          )
        }

        if (bar) {
          gsap.fromTo(
            bar,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "expo.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: bar,
                start: "top 90%",
                once: true,
              },
            }
          )
        }
      })
    },
    { scope: sectionRef }
  )

  async function copyText(value: string, field: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev))
      }, 1800)
    } catch {
      // Clipboard API may be blocked in restricted contexts; direct links remain available.
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-3" data-contact-heading>
          <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
            <DecryptedText text="05 / Contact" />
          </span>
          <h2
            id="contact-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Let&apos;s build something ambitious.
          </h2>
          <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground">
            Currently exploring full-time Full-Stack and Senior Frontend
            engineering opportunities—on-site in Cairo or remote globally.
          </p>
          <EngineerNote>
            One-click clipboard copy works for both email and phone—or ping me
            directly on LinkedIn.
          </EngineerNote>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <SpotlightCard data-contact-left className="will-change-transform">
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-primary uppercase">
                    <Mail className="size-4" />
                    Email
                  </span>
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    Direct
                  </Badge>
                </div>
                <CardTitle className="pt-1 font-mono text-base break-all sm:text-lg">
                  {SITE.email}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-2.5">
                <Button asChild>
                  <a href={`mailto:${SITE.email}`}>
                    Send Email
                    <ArrowUpRight data-icon="inline-end" />
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => copyText(SITE.email, "email")}
                >
                  {copiedField === "email" ? (
                    <Check data-icon="inline-start" />
                  ) : (
                    <Copy data-icon="inline-start" />
                  )}
                  {copiedField === "email" ? "Copied" : "Copy address"}
                </Button>
              </CardContent>
            </Card>
          </SpotlightCard>

          <SpotlightCard data-contact-right className="will-change-transform">
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-brand-secondary uppercase">
                    <Phone className="size-4" />
                    Phone / WhatsApp
                  </span>
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    Cairo (EET)
                  </Badge>
                </div>
                <CardTitle className="pt-1 font-mono text-base tabular-nums sm:text-lg">
                  {SITE.phone}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-2.5">
                <Button variant="secondary" asChild>
                  <a href={`tel:${SITE.phoneHref}`}>
                    Call Now
                    <ArrowUpRight data-icon="inline-end" />
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => copyText(SITE.phoneHref, "phone")}
                >
                  {copiedField === "phone" ? (
                    <Check data-icon="inline-start" />
                  ) : (
                    <Copy data-icon="inline-start" />
                  )}
                  {copiedField === "phone" ? "Copied" : "Copy number"}
                </Button>
              </CardContent>
            </Card>
          </SpotlightCard>
        </div>

        <div
          data-contact-bar
          className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-border bg-card/60 p-5 will-change-transform sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0 text-primary" />
            <span>{SITE.location}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-xs text-brand-secondary">
              {SITE.availability}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <a
                href={SITE.socials.github.href}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon data-icon="inline-start" />
                GitHub
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a
                href={SITE.socials.linkedin.href}
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon data-icon="inline-start" />
                LinkedIn
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
