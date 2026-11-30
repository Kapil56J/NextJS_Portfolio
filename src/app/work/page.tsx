import type { Metadata } from "next";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientOrb from "@/components/ui/GradientOrb";
import GradientText from "@/components/ui/GradientText";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";

const description =
  "Production fintech and mobile work by Kapil Jadhav — trading, mutual funds & IPO flows, real-time market data architecture and published React Native apps.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/work" },
  openGraph: { title: "Work | Kapil Jadhav", description, url: "/work" },
};

export default function WorkPage() {
  return (
    <section className="relative overflow-hidden pb-24 pt-32 sm:pb-28 sm:pt-40">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <GradientOrb color="purple" className="-left-40 -top-48 h-[520px] w-[520px]" />
      <GradientOrb color="blue" className="-right-40 -top-24 h-[460px] w-[460px]" />

      <div className="container-page relative">
        <AnimatedSection className="max-w-3xl">
          <p className="eyebrow">Work</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-6xl">
            Products I&apos;ve <GradientText>built and shipped.</GradientText>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Most of my recent work lives inside a production fintech app — trading, investment flows
            and the real-time data layer underneath them. Each case study covers what I built, the
            engineering problems involved and how I solved them.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mt-12">
          <ProjectGrid projects={PROJECTS} categories={PROJECT_CATEGORIES} />
        </AnimatedSection>
      </div>
    </section>
  );
}
