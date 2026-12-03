import { SectionReveal } from "@/components/motion/section-reveal"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { EXPERIENCE, LEADERSHIP } from "@/data/experience"

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-b border-border py-24 md:py-32"
    >
      <SectionReveal className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-3" data-reveal>
          <span className="font-mono text-xs tracking-wider text-brand-secondary uppercase">
            02 / Experience
          </span>
          <h2
            id="experience-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            From prototypes &amp; PCBs to production web platforms.
          </h2>
        </div>

        <ol className="relative flex flex-col gap-10 border-l border-border pl-6 md:pl-8">
          {EXPERIENCE.map((item) => (
            <li
              key={item.id}
              className="relative flex flex-col gap-4"
              data-reveal
            >
              <span
                aria-hidden="true"
                className={
                  item.current
                    ? "absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-brand-secondary ring-4 ring-background md:-left-[37px]"
                    : "absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-border ring-4 ring-background md:-left-[37px]"
                }
              />

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">
                      {item.role}
                    </h3>
                    {item.current && (
                      <Badge
                        variant="outline"
                        className="border-brand-secondary/40 font-mono text-[11px] text-brand-secondary"
                      >
                        Current
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm font-medium text-primary">
                    {item.company}
                  </p>
                </div>

                <div className="flex flex-col font-mono text-xs text-muted-foreground sm:text-right">
                  <span className="tabular-nums">{item.period}</span>
                  <span>{item.location}</span>
                </div>
              </div>

              <ul className="flex max-w-[72ch] flex-col gap-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <Badge key={tech} variant="secondary" className="font-mono">
                    {tech}
                  </Badge>
                ))}
              </div>
            </li>
          ))}
        </ol>

        <Separator className="my-14" />

        <div className="flex flex-col gap-6" data-reveal>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              Mentorship &amp; Leadership
            </span>
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              Teaching engineering &amp; leading STEM communities
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {LEADERSHIP.map((entry) => (
              <div
                key={entry.organization}
                className="flex flex-col gap-2 rounded-xl border border-border bg-card/60 p-4"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-foreground">
                    {entry.role}
                  </span>
                  <span className="text-xs font-medium text-primary">
                    {entry.organization}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {entry.period}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {entry.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  )
}
