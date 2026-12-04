"use client"

import * as React from "react"

import { AnimateIcon } from "@/components/motion/animate-icon"
import {
  type AnimatedIconProps,
  CircuitSvgIcon,
  CodeBracketsSvgIcon,
  DatabaseSvgIcon,
  FrontendCraftIcon,
  ShieldCheckSvgIcon,
  TerminalSvgIcon,
} from "@/components/motion/animated-icons"
import { DecryptedText } from "@/components/motion/decrypted-text"
import { LEADERSHIP } from "@/data/experience"
import { CERTIFICATIONS, SKILL_GROUPS } from "@/data/skills"
import { gsap, useGSAP } from "@/lib/gsap"

const DISCIPLINE_ICONS: Record<
  string,
  React.ComponentType<AnimatedIconProps>
> = {
  Languages: CodeBracketsSvgIcon,
  Frontend: FrontendCraftIcon,
  "Backend & APIs": TerminalSvgIcon,
  "Databases & ORMs": DatabaseSvgIcon,
  "Embedded & IoT": CircuitSvgIcon,
  "DevOps & Quality": ShieldCheckSvgIcon,
}

export function EditorialInversionSkills() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const slabRef = React.useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const slab = slabRef.current
        if (!slab) return

        gsap.fromTo(
          slab,
          { clipPath: "inset(2.5% 1.5% 2.5% 1.5%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: slab,
              start: "top 88%",
              end: "top 32%",
              scrub: 0.6,
            },
          }
        )

        const rows = slab.querySelectorAll("[data-skill-row]")
        if (rows.length > 0) {
          gsap.fromTo(
            rows,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: slab,
                start: "top 72%",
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
      className="scroll-mt-14 border-b border-border bg-background"
    >
      <div ref={slabRef} className="bg-foreground text-background">
        {/* Inverted Section Header */}
        <div className="grid grid-cols-1 border-b border-background/15 md:grid-cols-12">
          <div className="flex items-center px-5 py-5 md:col-span-4 md:border-r md:border-background/15 md:px-10">
            <span className="inline-flex bg-background px-2.5 py-1 font-mono text-xs font-semibold tracking-widest text-brand-secondary uppercase">
              <DecryptedText
                text="04 // TECHNICAL MATRIX"
                animateOn="inViewHover"
                effect="scramble"
                sequential
                speed={28}
                hoverRadius={80}
                scrambleColor="var(--brand-secondary)"
              />
            </span>
          </div>
          <div className="flex flex-col justify-between gap-2 px-5 py-5 sm:flex-row sm:items-baseline md:col-span-8 md:px-10">
            <h2
              id="skills-heading"
              className="font-sans text-2xl font-bold tracking-tight text-background md:text-3xl"
            >
              Inverted stack ledger &amp; credentials.
            </h2>
            <span className="font-mono text-xs tracking-widest text-background/70 uppercase tabular-nums">
              {SKILL_GROUPS.length} DISCIPLINES · {CERTIFICATIONS.length} CERTS
            </span>
          </div>
        </div>

        {/* Full-Width Swiss Discipline Rows */}
        <div className="divide-y divide-background/15 border-b border-background/15">
          {SKILL_GROUPS.map((group, idx) => {
            const DisciplineIcon =
              DISCIPLINE_ICONS[group.category] ?? CodeBracketsSvgIcon
            return (
              <AnimateIcon
                key={group.category}
                animateOnHover
                animateOnView
                data-skill-row
                className="group grid grid-cols-1 transition-colors duration-150 hover:bg-background/[0.04] md:grid-cols-12"
              >
                <div className="flex items-center justify-between gap-4 px-5 py-6 md:col-span-4 md:border-r md:border-background/15 md:px-10 md:py-8">
                  <div className="flex items-center gap-3">
                    <DisciplineIcon
                      inverted
                      className="size-5 shrink-0 text-background/85"
                    />
                    <h3 className="font-sans text-lg font-bold tracking-tight text-background md:text-xl">
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-background/70 tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 px-5 py-6 md:col-span-8 md:px-10 md:py-8">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-background/20 bg-background/10 px-3 py-1.5 font-mono text-xs tracking-wider text-background uppercase transition-colors duration-150 hover:bg-background hover:text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </AnimateIcon>
            )
          })}
        </div>

        {/* 2-Column Hairline Ledger: Leadership & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="border-b border-background/15 lg:border-r lg:border-b-0">
            <div className="flex items-center justify-between border-b border-background/15 px-5 py-3.5 md:px-10">
              <span className="font-mono text-xs font-semibold tracking-widest text-background uppercase">
                LEADERSHIP &amp; MENTORSHIP
              </span>
              <span className="bg-background px-2 py-0.5 font-mono text-[10px] font-semibold text-primary tabular-nums">
                {String(LEADERSHIP.length).padStart(2, "0")}
              </span>
            </div>

            <div className="divide-y divide-background/15">
              {LEADERSHIP.map((item) => (
                <div
                  key={item.organization}
                  data-skill-row
                  className="space-y-2 px-5 py-6 md:px-10"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-sans text-base font-semibold text-background">
                      {item.organization}
                    </h4>
                    <span className="font-mono text-[11px] text-background/70 tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="font-mono text-xs tracking-wider text-background/85 uppercase">
                    {item.role}
                  </p>
                  <p className="max-w-[58ch] text-sm leading-relaxed text-background/75">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between border-b border-background/15 px-5 py-3.5 md:px-10">
              <span className="font-mono text-xs font-semibold tracking-widest text-background uppercase">
                CERTIFICATIONS &amp; DIPLOMAS
              </span>
              <span className="bg-background px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-secondary tabular-nums">
                {String(CERTIFICATIONS.length).padStart(2, "0")}
              </span>
            </div>

            <ul className="divide-y divide-background/15">
              {CERTIFICATIONS.map((cert, idx) => (
                <li
                  key={cert.title}
                  data-skill-row
                  className="flex flex-col justify-between gap-1 px-5 py-4 sm:flex-row sm:items-baseline md:px-10"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-background/65 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-background">
                      {cert.title}
                    </span>
                  </div>
                  <span className="font-mono text-xs tracking-wider text-background/75 uppercase">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
