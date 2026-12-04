"use client"

import * as React from "react"

import { DecryptedText } from "@/components/motion/decrypted-text"
import { SITE } from "@/data/site"
import { gsap, useGSAP } from "@/lib/gsap"

export function EditorialManifesto() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const proseRef = React.useRef<HTMLDivElement>(null)
  const ledgerRef = React.useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const prose = proseRef.current
        if (prose) {
          const words = prose.querySelectorAll("[data-manifesto-word]")
          if (words.length > 0) {
            gsap.fromTo(
              words,
              { opacity: 0.18 },
              {
                opacity: 1,
                stagger: 0.04,
                ease: "none",
                scrollTrigger: {
                  trigger: prose,
                  start: "top 78%",
                  end: "bottom 55%",
                  scrub: 0.6,
                },
              }
            )
          }
        }

        const ledger = ledgerRef.current
        if (ledger) {
          const items = ledger.querySelectorAll("[data-ledger-item]")
          if (items.length > 0) {
            gsap.fromTo(
              items,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: ledger,
                  start: "top 82%",
                  once: true,
                },
              }
            )
          }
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
      className="scroll-mt-14 border-b border-border bg-background"
    >
      {/* Section Header Strip */}
      <div className="grid grid-cols-1 border-b border-border md:grid-cols-12">
        <div className="flex items-center justify-between px-5 py-4 md:col-span-4 md:border-r md:border-border md:px-10">
          <span className="font-mono text-xs tracking-widest text-brand-secondary uppercase">
            <DecryptedText
              text="01 // ENGINEERING MANIFESTO"
              animateOn="inViewHover"
              effect="scramble"
              sequential
              speed={28}
              hoverRadius={80}
              scrambleColor="var(--brand-secondary)"
            />
          </span>
        </div>
        <div className="px-5 py-4 md:col-span-8 md:px-10">
          <h2
            id="about-heading"
            className="font-sans text-2xl font-bold tracking-tight text-foreground md:text-3xl"
          >
            Hardware discipline applied to full-stack web architecture.
          </h2>
        </div>
      </div>

      {/* Main Manifesto Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          ref={proseRef}
          className="space-y-8 px-5 py-14 md:px-10 md:py-24 lg:col-span-8 lg:border-r lg:border-border"
        >
          {SITE.about.paragraphs.map((paragraph, pIdx) => (
            <p
              key={pIdx}
              className="max-w-[58ch] font-sans text-xl leading-[1.42] font-medium tracking-tight text-foreground md:text-2xl lg:text-[1.75rem]"
            >
              {paragraph.split(" ").map((word, wIdx) => (
                <span key={`${pIdx}-${wIdx}`} data-manifesto-word>
                  {word}{" "}
                </span>
              ))}
            </p>
          ))}
        </div>

        {/* Education & Awards Hairline Ledger */}
        <div
          ref={ledgerRef}
          className="flex flex-col border-t border-border lg:col-span-4 lg:border-t-0"
        >
          <div className="border-b border-border px-5 py-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase md:px-8">
            ACADEMIC FOUNDATION
          </div>

          <div className="divide-y divide-border border-b border-border">
            {SITE.about.education.map((edu) => (
              <div
                key={edu.institution}
                data-ledger-item
                className="flex flex-col gap-1.5 px-5 py-6 md:px-8"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                    {edu.institution}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground">
                  {edu.degree}
                </p>
                {edu.details && (
                  <p className="font-mono text-xs text-muted-foreground">
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="border-b border-border px-5 py-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase md:px-8">
            RECOGNITION &amp; AWARDS
          </div>

          <ul className="divide-y divide-border">
            {SITE.about.awards.map((award, idx) => (
              <li
                key={award}
                data-ledger-item
                className="flex items-baseline justify-between gap-4 px-5 py-4 md:px-8"
              >
                <span className="text-sm font-medium text-foreground">
                  {award}
                </span>
                <span className="font-mono text-xs text-brand-secondary tabular-nums">
                  0{idx + 1}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
