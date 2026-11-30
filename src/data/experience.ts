export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

/*
 * Most recent first. Only roles confirmed in the existing portfolio are listed;
 * add earlier positions here using the same shape and they will render in the timeline.
 */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "Nubra",
    role: "React Native / Software Engineer",
    period: "Jan 2026 – Oct 2026",
    summary: "Fintech & trading platform · Mobile (React Native) & Web (React)",
    highlights: [
      "Built and maintained core trading and investment features — portfolio/holdings, order flows, watchlists, and pledge management — in a production React Native app used by retail investors.",
      "Designed a WebSocket-based real-time market data layer using channel- and key-based subscriptions with a listener registry, keeping components in sync without redundant connections or re-renders.",
      "Implemented Mutual Fund, SIP, IPO, and G-Sec bond flows end-to-end — purchase, mandate/autopay, payments, and redemptions — integrated with backend REST APIs.",
      "Optimized real-time and list-heavy screens using FlashList, lazy mounting, and InteractionManager/requestAnimationFrame scheduling to reduce dropped frames on frequently updating data.",
      "Built a reusable, feature-based component architecture using Zustand for local/UI state and TanStack React Query for server state across trading, investment, and account modules.",
      "Contributed to the app's PWA/Capacitor web build, sharing UI and business logic between the React Native app and the browser-based experience.",
      "Investigated and resolved production issues using Android Studio Profiler, and contributed to Android, iOS, and web build/release workflows.",
    ],
    tech: ["React Native", "TypeScript", "Zustand", "TanStack Query", "WebSockets", "Capacitor"],
  },
];
