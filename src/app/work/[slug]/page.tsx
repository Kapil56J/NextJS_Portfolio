import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import ProjectHero from "@/components/projects/ProjectHero";
import ProjectGallery from "@/components/projects/ProjectGallery";
import TechnicalDetails from "@/components/projects/TechnicalDetails";
import RelatedProjects from "@/components/projects/RelatedProjects";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import TechBadge from "@/components/ui/TechBadge";
import { PROJECTS, getProject, getRelatedProjects } from "@/data/projects";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const cover = project.images[0];
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} | Kapil Jadhav`,
      description: project.summary,
      url: `/work/${project.slug}`,
      ...(cover ? { images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.slug);

  return (
    <>
      <ProjectHero project={project} />

      <section aria-label="Overview" className="border-t border-border py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <AnimatedSection className="space-y-14">
            <div>
              <SectionHeading eyebrow="Overview" title="The project" />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                {project.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading eyebrow="My role" title="Role & responsibilities" />
              <p className="mt-6 text-base leading-relaxed text-foreground">{project.role}</p>
              {project.responsibilities.length > 0 && (
                <ul className="mt-5 space-y-3">
                  {project.responsibilities.map((r) => (
                    <li key={r} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-purple to-blue"
                      />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
            <aside className="card space-y-6 p-6">
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                  Technologies used
                </h2>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <TechBadge key={t}>{t}</TechBadge>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                  Platforms
                </h2>
                <p className="mt-2 text-sm text-foreground">{project.platforms.join(" · ")}</p>
              </div>
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                  Context
                </h2>
                <p className="mt-2 text-sm text-foreground">{project.context}</p>
              </div>
            </aside>
          </AnimatedSection>
        </div>
      </section>

      <section aria-label="Key features" className="py-20 sm:py-24">
        <div className="container-page">
          <AnimatedSection>
            <SectionHeading eyebrow="Key features" title="What I implemented" />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((f) => (
                <li key={f} className="card flex items-start gap-3 !rounded-2xl p-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple to-blue text-white">
                    <Check size={13} aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground">{f}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      {project.images.length > 0 && (
        <section aria-label="Screenshots" className="py-20 sm:py-24">
          <div className="container-page">
            <AnimatedSection>
              <SectionHeading
                eyebrow="Screenshots"
                title="Inside the app"
                description="Real screens from the production app. Select any screenshot to view it full size."
              />
            </AnimatedSection>
            <AnimatedSection delay={0.1} className="mt-10">
              <ProjectGallery images={project.images} />
            </AnimatedSection>
          </div>
        </section>
      )}

      {project.caseStudies.length > 0 && (
        <section aria-label="Engineering details" className="border-t border-border py-20 sm:py-24">
          <div className="container-page">
            <TechnicalDetails caseStudies={project.caseStudies} />
          </div>
        </section>
      )}

      <section aria-label="Next steps" className="pb-20">
        <div className="container-page flex flex-wrap items-center justify-between gap-4">
          <Link href="/work" className="btn btn-secondary">
            <ArrowLeft size={16} aria-hidden="true" />
            All work
          </Link>
          <Link href="/#contact" className="btn btn-primary">
            Get in touch
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <RelatedProjects projects={related} />
    </>
  );
}
