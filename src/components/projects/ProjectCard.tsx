import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectCover from "./ProjectCover";
import TechBadge from "@/components/ui/TechBadge";
import type { Project } from "@/types/project";

export default function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <article className="card group flex h-full flex-col p-3 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-border-strong has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-cyan">
      <ProjectCover project={project} priority={priority} />

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
          {project.category}
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
          <Link
            href={`/work/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-[1.25rem] focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <TechBadge key={t}>{t}</TechBadge>
          ))}
        </div>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-foreground">
          View case study
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="text-cyan transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </article>
  );
}
