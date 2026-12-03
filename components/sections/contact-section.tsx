"use client"

import * as React from "react"
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons"
import { SectionReveal } from "@/components/motion/section-reveal"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SITE } from "@/data/site"

export function ContactSection() {
  const [copiedField, setCopiedField] = React.useState<
    "email" | "phone" | null
  >(null)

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
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-24 md:py-32"
    >
      <SectionReveal className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-3" data-reveal>
          <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
            05 / Contact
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
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2" data-reveal>
          <Card>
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

          <Card>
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
        </div>

        <div
          data-reveal
          className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-border bg-card/60 p-5 sm:flex-row sm:items-center"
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
      </SectionReveal>
    </section>
  )
}
