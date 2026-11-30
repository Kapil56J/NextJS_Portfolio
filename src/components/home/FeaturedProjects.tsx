import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import { getFeaturedProjects } from "@/data/projects";

export default function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section id="work" className="section-anchor py-24 sm:py-28">
      <div className="container-page">
        <AnimatedSection className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Selected work"
            title="Production fintech, built for real users"
            description="Trading, investment and real-time data features I've built and shipped in a production React Native app."
          />
          <Link href="/work" className="btn btn-secondary">
            View all work
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
