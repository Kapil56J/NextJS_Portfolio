import { Code2, Gauge, Layers, LineChart, Network, Smartphone } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import TechBadge from "@/components/ui/TechBadge";
import { SKILL_GROUPS, type SkillGroupIcon } from "@/data/skills";

const ICONS: Record<SkillGroupIcon, typeof Code2> = {
  mobile: Smartphone,
  frontend: Code2,
  state: Layers,
  architecture: Network,
  performance: Gauge,
  fintech: LineChart,
};

export default function TechStack() {
  return (
    <section id="skills" className="section-anchor relative py-24 sm:py-28">
      <div className="container-page">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Technical expertise"
            title="The stack behind the work"
            description="Tools I use day to day to build, structure and ship mobile and web applications."
          />
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICONS[group.icon];
            return (
              <div key={group.title} className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-gradient-to-br from-purple/25 to-blue/10 text-cyan">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-foreground">{group.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-subtle">{group.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li key={skill}>
                      <TechBadge>{skill}</TechBadge>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </AnimatedSection>
      </div>
    </section>
  );
}
