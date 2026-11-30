import { AlertTriangle, Boxes, Lightbulb } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import type { CaseStudy } from "@/types/project";

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">{label}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{children}</p>
    </div>
  );
}

const PARTS = [
  {
    key: "challenges",
    eyebrow: "Engineering challenges",
    icon: AlertTriangle,
    blocks: (cs: CaseStudy) => [
      { label: "Problem", text: cs.problem },
      { label: "Constraints", text: cs.constraints },
    ],
  },
  {
    key: "solutions",
    eyebrow: "Technical solutions",
    icon: Lightbulb,
    blocks: (cs: CaseStudy) => [
      { label: "Approach", text: cs.approach },
      { label: "Result", text: cs.result },
    ],
  },
  {
    key: "architecture",
    eyebrow: "Architecture & implementation",
    icon: Boxes,
    blocks: (cs: CaseStudy) => [
      { label: "Implementation", text: cs.implementation },
      { label: "Trade-offs", text: cs.tradeoffs },
    ],
  },
] as const;

/** Splits each case study into challenge → solution → architecture, side by side. */
export default function TechnicalDetails({ caseStudies }: { caseStudies: CaseStudy[] }) {
  return (
    <div className="space-y-16">
      {caseStudies.map((cs) => (
        <AnimatedSection key={cs.title}>
          <SectionHeading eyebrow="Case study" title={cs.title} />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {PARTS.map(({ key, eyebrow, icon: Icon, blocks }) => (
              <article key={key} className="card flex flex-col gap-5 p-6">
                <h3 className="flex items-center gap-3 text-base font-semibold text-foreground">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-gradient-to-br from-purple/25 to-blue/10 text-cyan">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  {eyebrow}
                </h3>
                {blocks(cs).map((b) => (
                  <Block key={b.label} label={b.label}>
                    {b.text}
                  </Block>
                ))}
              </article>
            ))}
          </div>
        </AnimatedSection>
      ))}
    </div>
  );
}
