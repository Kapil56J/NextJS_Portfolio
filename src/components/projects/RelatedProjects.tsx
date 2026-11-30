import ProjectCard from "./ProjectCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Project } from "@/types/project";

export default function RelatedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section aria-label="Related projects" className="border-t border-border py-24">
      <div className="container-page">
        <AnimatedSection>
          <SectionHeading eyebrow="Keep exploring" title="Related projects" />
        </AnimatedSection>
        <AnimatedSection delay={0.1} className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
