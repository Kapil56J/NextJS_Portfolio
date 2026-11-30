import { ArrowUpRight, FileText, Mail } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import BrandIcon from "@/components/ui/BrandIcon";
import GradientOrb from "@/components/ui/GradientOrb";
import GradientText from "@/components/ui/GradientText";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_HREF } from "@/lib/constants";

const LINKS = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: <Mail size={18} aria-hidden="true" />,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "in/kapil-jadhav5656",
    href: LINKEDIN_URL,
    icon: <BrandIcon name="linkedin" />,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/Kapil56J",
    href: GITHUB_URL,
    icon: <BrandIcon name="github" />,
    external: true,
  },
  {
    label: "Resume",
    value: "Download PDF",
    href: RESUME_HREF,
    icon: <FileText size={18} aria-hidden="true" />,
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section-anchor py-24 sm:py-28">
      <div className="container-page">
        <AnimatedSection className="card relative overflow-hidden !rounded-[1.75rem] px-6 py-14 sm:px-12 sm:py-16">
          <GradientOrb color="purple" className="-left-24 -top-32 h-[380px] w-[380px]" />
          <GradientOrb color="blue" className="-bottom-40 -right-20 h-[380px] w-[380px]" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Let&apos;s build something <GradientText>together.</GradientText>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
                Open to React Native, React, and Mobile Engineer roles in Hyderabad, Pune, and
                Mumbai. The fastest way to reach me is email or LinkedIn.
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-background/60 p-4 transition-colors hover:border-border-strong hover:bg-white/[0.04]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border text-cyan">
                      {link.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-foreground">{link.label}</span>
                      <span className="block truncate text-xs text-subtle">{link.value}</span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
