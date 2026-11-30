"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { ArrowRight, Download, Radio } from "lucide-react";
import GradientOrb from "@/components/ui/GradientOrb";
import GradientText from "@/components/ui/GradientText";
import PhoneFrame from "@/components/ui/PhoneFrame";
import TechBadge from "@/components/ui/TechBadge";
import { HERO_TECH } from "@/data/skills";
import { getProject } from "@/data/projects";
import { RESUME_HREF } from "@/lib/constants";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const trading = getProject("trading-application")!;
const [frontShot, , backShot] = trading.images;

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <GradientOrb color="purple" className="-left-40 -top-40 h-[560px] w-[560px]" />
      <GradientOrb color="blue" className="-right-32 top-10 h-[520px] w-[520px]" />

      <div className="container-page relative grid items-center gap-14 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pb-24">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-3 rounded-full border border-border bg-white/[0.03] py-1.5 pl-1.5 pr-4 backdrop-blur"
          >
            <Image
              src="/Profile.webp"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 rounded-full object-cover"
              priority
            />
            <span className="text-sm text-foreground">Kapil Jadhav</span>
            <span className="h-3.5 w-px bg-border-strong" aria-hidden="true" />
            <span className="flex items-center gap-2 text-xs text-muted">
              <span className="pulse-dot h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              Open to new roles
            </span>
          </motion.div>

          <motion.p variants={item} className="eyebrow mt-8">
            React Native Developer · Frontend Engineer
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-4 text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.25rem]"
          >
            Building digital experiences that <GradientText>make an impact.</GradientText>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            I build scalable mobile applications and intuitive digital experiences, combining
            clean architecture, performance and thoughtful user experiences.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <Link href="/work" className="btn btn-primary">
              Explore My Work
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a href={RESUME_HREF} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>

          <motion.ul variants={item} className="mt-10 flex flex-wrap gap-2" aria-label="Core technologies">
            {HERO_TECH.map((t) => (
              <li key={t}>
                <TechBadge size="md">{t}</TechBadge>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[440px]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-[8%] rounded-full blur-3xl"
            style={{
              background:
                "conic-gradient(from 200deg, rgba(139,92,246,0.55), rgba(59,130,246,0.45), rgba(56,189,248,0.35), rgba(139,92,246,0.55))",
            }}
          />
          <div className="relative flex items-start justify-center">
            <PhoneFrame
              image={backShot}
              sizes="(min-width: 1024px) 200px, 40vw"
              className="mt-16 w-[46%] -rotate-6 opacity-80"
            />
            <PhoneFrame
              image={frontShot}
              sizes="(min-width: 1024px) 220px, 46vw"
              priority
              className="-ml-[12%] w-[50%] rotate-3"
            />
          </div>

          <div className="card absolute -left-2 bottom-[18%] flex items-center gap-2.5 !rounded-xl px-3.5 py-2.5 sm:-left-6">
            <Radio size={16} className="text-cyan" aria-hidden="true" />
            <span className="text-xs text-foreground">Real-time market data</span>
          </div>
          <div className="card absolute -right-1 top-[14%] !rounded-xl px-3.5 py-2.5 sm:-right-4">
            <p className="text-[11px] text-subtle">Shipped to</p>
            <p className="text-xs font-medium text-foreground">Android · iOS · Web</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
