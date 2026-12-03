import { SectionReveal } from "@/components/motion/section-reveal"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CERTIFICATIONS, SKILL_GROUPS } from "@/data/skills"

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-b border-border py-24 md:py-32"
    >
      <SectionReveal className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-3" data-reveal>
          <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
            04 / Capabilities &amp; Stack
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
            <Card key={group.category} size="sm" data-reveal>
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
          ))}
        </div>

        <Separator className="my-12" />

        <div className="flex flex-col gap-5" data-reveal>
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
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card/50 px-3.5 py-2.5"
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
      </SectionReveal>
    </section>
  )
}
