import Image from "next/image";
import { MapPin } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientOrb from "@/components/ui/GradientOrb";
import GradientText from "@/components/ui/GradientText";

const FOCUS = ["Production mobile apps", "Fintech workflows", "Real-time data", "Performance"];

export default function AboutSection() {
  return (
    <section id="about" className="section-anchor relative overflow-hidden py-24 sm:py-28">
      <GradientOrb color="purple" className="-right-40 top-1/4 h-[420px] w-[420px] opacity-70" />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <AnimatedSection className="mx-auto w-full max-w-[340px]">
          <div className="rounded-[1.6rem] bg-gradient-to-br from-purple/60 via-blue/30 to-cyan/30 p-px">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-surface">
              <Image
                src="/Profile.webp"
                alt="Portrait of Kapil Jadhav"
                fill
                sizes="(min-width: 1024px) 340px, 80vw"
                className="object-cover"
              />
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <p className="eyebrow">About</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Mobile engineering where <GradientText>correctness and speed</GradientText> both matter
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            <p>
              I&apos;m Kapil Jadhav, a React Native Developer and Frontend Engineer with 3+ years of
              experience building production-grade mobile and web applications with React Native,
              TypeScript, React and Next.js.
            </p>
            <p>
              Most of my work is in <span className="text-foreground">fintech</span> — trading, IPO,
              mutual fund, SIP and autopay mandate, and G-Sec bond flows, powered by{" "}
              <span className="text-foreground">real-time market data over WebSockets</span>. These
              are interfaces where data changes every second, a failed flow can&apos;t silently
              duplicate an order, and the app still has to feel instant on a mid-range Android phone.
            </p>
            <p>
              I care about clean, feature-based architecture, predictable state, and{" "}
              <span className="text-foreground">performance work you can verify in a profiler</span>{" "}
              — so products stay fast and maintainable as they grow.
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {FOCUS.map((f) => (
              <li
                key={f}
                className="rounded-full border border-border bg-white/[0.03] px-3 py-1.5 text-xs text-foreground"
              >
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-sm text-subtle">
            <MapPin size={15} aria-hidden="true" className="text-cyan" />
            Open to roles in Hyderabad, Pune &amp; Mumbai
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
