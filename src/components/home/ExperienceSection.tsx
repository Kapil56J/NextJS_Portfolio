import { Briefcase } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import TechBadge from "@/components/ui/TechBadge";
import { EXPERIENCE } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-anchor py-24 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <AnimatedSection className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Experience"
            title="Where I've built"
            description="Owning features end-to-end — from API integration and state management through to release on Android, iOS and the web."
          />
        </AnimatedSection>

        <ol className="relative space-y-6 border-l border-border pl-8 sm:pl-10">
          {EXPERIENCE.map((job, i) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <AnimatedSection delay={i * 0.05}>
                <span
                  aria-hidden="true"
                  className="absolute -left-[calc(2rem+15px)] top-6 flex h-[30px] w-[30px] items-center justify-center rounded-full border border-border-strong bg-background text-cyan sm:-left-[calc(2.5rem+15px)]"
                >
                  <Briefcase size={14} />
                </span>
                <article className="card p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold text-foreground">
                      {job.role} <span className="text-muted">· {job.company}</span>
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-wider text-cyan">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-subtle">{job.summary}</p>

                  <ul className="mt-6 space-y-3">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-purple to-blue"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {job.tech.map((t) => (
                      <TechBadge key={t}>{t}</TechBadge>
                    ))}
                  </div>
                </article>
              </AnimatedSection>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
