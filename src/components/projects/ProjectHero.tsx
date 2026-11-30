"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ProjectCover from "./ProjectCover";
import GradientOrb from "@/components/ui/GradientOrb";
import TechBadge from "@/components/ui/TechBadge";
import type { Project } from "@/types/project";

export default function ProjectHero({ project }: { project: Project }) {
  const meta = [
    { label: "Context", value: project.context },
    { label: "Platforms", value: project.platforms.join(" · ") },
    { label: "Role", value: project.role },
  ];

  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <GradientOrb color="purple" className="-left-40 -top-40 h-[520px] w-[520px]" />
      <GradientOrb color="blue" className="-right-32 top-0 h-[460px] w-[460px]" />

      <div className="container-page relative">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          All work
        </Link>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">{project.category}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{project.tagline}</p>

            <dl className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                    {m.label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-foreground">{m.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <TechBadge key={t}>{t}</TechBadge>
              ))}
            </div>

            {project.externalLink && (
              <a
                href={project.externalLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-8"
              >
                {project.externalLink.label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectCover
              project={project}
              priority
              sizes="(min-width: 1024px) 200px, 38vw"
              className="aspect-[5/4]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
