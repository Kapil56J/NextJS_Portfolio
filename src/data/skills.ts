export type SkillGroupIcon =
  | "mobile"
  | "frontend"
  | "state"
  | "architecture"
  | "performance"
  | "fintech";

export interface SkillGroup {
  title: string;
  description: string;
  icon: SkillGroupIcon;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Mobile Development",
    description: "Cross-platform apps shipped to Android, iOS and the web.",
    icon: "mobile",
    items: ["React Native", "React Native Navigation", "Capacitor", "PWA", "Android", "iOS"],
  },
  {
    title: "Frontend",
    description: "Typed, component-driven interfaces for the browser.",
    icon: "frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    title: "State Management",
    description: "Predictable client state and cached server state.",
    icon: "state",
    items: ["Redux", "Zustand", "RTK Query", "TanStack Query"],
  },
  {
    title: "Architecture & Integration",
    description: "Real-time data, APIs and the pipeline that ships them.",
    icon: "architecture",
    items: ["REST APIs", "WebSockets", "CI/CD", "Feature-based architecture"],
  },
  {
    title: "Performance",
    description: "Keeping list-heavy, live-updating screens smooth.",
    icon: "performance",
    items: ["FlashList", "Render optimization", "Lazy mounting", "Android Studio Profiler"],
  },
  {
    title: "Fintech Domain",
    description: "Investment and trading workflows where correctness matters.",
    icon: "fintech",
    items: [
      "Trading",
      "IPO",
      "Mutual funds",
      "SIP & autopay mandates",
      "G-Sec bonds",
      "Options chain",
      "Real-time market data",
    ],
  },
];

/** Compact list shown as badges in the hero. */
export const HERO_TECH = ["React Native", "TypeScript", "Next.js", "WebSockets", "Zustand", "Redux"];
