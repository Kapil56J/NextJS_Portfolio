import { Activity, CalendarClock, Smartphone } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

// Only verifiable facts here — no invented counts.
const STATS = [
  {
    icon: CalendarClock,
    value: "3+ years",
    label: "Experience",
    detail: "Building production mobile and web applications.",
  },
  {
    icon: Smartphone,
    value: "Production",
    label: "Mobile applications",
    detail: "React Native apps shipped to Android, iOS and the web.",
  },
  {
    icon: Activity,
    value: "Fintech",
    label: "& real-time systems",
    detail: "Trading, investments and live market data over WebSockets.",
  },
];

export default function StatsSection() {
  return (
    <section aria-label="Experience highlights" className="relative">
      <AnimatedSection className="container-page grid gap-4 md:grid-cols-3">
        {STATS.map(({ icon: Icon, value, label, detail }) => (
          <div key={label} className="card flex gap-4 p-5 md:flex-col lg:flex-row">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-gradient-to-br from-purple/20 to-blue/10 text-cyan">
              <Icon size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-semibold tracking-tight text-foreground">
                {value} <span className="font-normal text-muted">{label}</span>
              </p>
              <p className="mt-1 text-sm leading-relaxed text-subtle">{detail}</p>
            </div>
          </div>
        ))}
      </AnimatedSection>
    </section>
  );
}
