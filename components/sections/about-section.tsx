import { Award, GraduationCap } from "lucide-react"

import { SectionReveal } from "@/components/motion/section-reveal"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SITE } from "@/data/site"

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-b border-border py-24 md:py-32"
    >
      <SectionReveal className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-3" data-reveal>
          <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
            01 / About &amp; Foundations
          </span>
          <h2
            id="about-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Hardware discipline meets full-stack velocity.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-5 lg:col-span-7" data-reveal>
            {SITE.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-[65ch] text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5" data-reveal>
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
          </div>
        </div>
      </SectionReveal>
    </section>
  )
}
