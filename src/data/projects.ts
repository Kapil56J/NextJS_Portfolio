import type { CaseStudy, Project, ProjectCategory, ProjectImage } from "@/types/project";

/*
 * All project content below is taken from the existing portfolio copy.
 * To add screenshots, drop .webp files in /public/work and add entries to `images`.
 */

const SCREENS = {
  home: {
    src: "/work/nubra-home-dashboard.webp",
    alt: "Trading app home screen with live NIFTY/SENSEX data and quick-access feature grid",
    caption: "Home dashboard with live index data",
    width: 923,
    height: 2000,
  },
  commodities: {
    src: "/work/nubra-commodities.webp",
    alt: "Commodities screen showing crude oil, gold, silver, and metals contracts",
    caption: "Commodities: crude oil, gold, silver and metals",
    width: 923,
    height: 2000,
  },
  mutualFunds: {
    src: "/work/nubra-mutual-funds.webp",
    alt: "Mutual funds screen showing active SIPs, fund screener, and popular funds",
    caption: "Mutual funds: active SIPs, screener and popular funds",
    width: 923,
    height: 2000,
  },
  ipo: {
    src: "/work/nubra-ipo-list.webp",
    alt: "IPO listing screen showing open, applied, listed, and upcoming issues",
    caption: "IPO listing: open, applied, listed and upcoming issues",
    width: 923,
    height: 2000,
  },
} satisfies Record<string, ProjectImage>;

const CASE_STUDIES = {
  websocket: {
    title: "Real-Time WebSocket Architecture",
    problem:
      "Market data (prices, index and option quotes) changes continuously, and the UI needs to reflect it instantly without creating unnecessary renders or excessive connection overhead.",
    constraints:
      "Many screens need overlapping but different subsets of live data; components mount and unmount frequently as users navigate; mobile network and battery cost of connections matters.",
    approach:
      "Use a single shared WebSocket connection for the whole app, with channel-based subscriptions (e.g. OPTION, INDEX) and key-based subscriptions so each screen only subscribes to the instruments it actually needs.",
    implementation:
      "A listener/registry layer sits between the socket and the components — components register interest in specific keys on mount and unregister on unmount. Incoming delta updates are merged into existing per-key state rather than replacing full objects, and renders are scoped to the components that own the changed key.",
    tradeoffs:
      "Adds the complexity of a subscription registry compared to naive per-screen sockets, and requires careful handling of subscribe/unsubscribe timing around navigation to avoid leaks or stale subscriptions.",
    result:
      "This pattern is live in production, powering real-time price, index, and option data across trading and watchlist screens without the app opening a separate connection per screen.",
  },
  performance: {
    title: "React Native Performance Optimization",
    problem:
      "Screens with long, frequently-updating lists — watchlists, order books — caused dropped frames and sluggish scrolling, especially on mid-range Android devices.",
    constraints:
      "Underlying data can change multiple times per second on some screens; the app needs to stay smooth without over-fetching or over-rendering.",
    approach:
      "Migrate heavy lists to FlashList with estimated item sizes, lazy-mount off-screen/secondary content, and use InteractionManager/requestAnimationFrame to defer non-critical work until after interactions and animations complete.",
    implementation:
      "Combined list virtualization with reduced re-render scope (memoization, targeted state/ref usage) and used Android Studio Profiler to find and fix specific hot paths in mount/unmount and update cycles.",
    tradeoffs:
      "Lazy mounting improves initial render and scroll performance but adds complexity around when content actually becomes available, and required care to avoid layout shift.",
    result:
      "Watchlist and order-related screens now scroll and update smoothly on mid-range Android devices under continuous data changes, with no further rework needed since the optimization shipped.",
  },
  architecture: {
    title: "Feature-Based Mobile Architecture",
    problem:
      "A single app spans several distinct domains — trading, mutual funds, IPO, bonds, account — that needed to grow independently without becoming tangled together.",
    constraints:
      "Multiple engineers working across features concurrently; shared components and state needed without tight coupling between domains.",
    approach:
      "Organize the codebase by feature (trading, MF, IPO, bonds, account), with shared UI and utility layers kept separate from feature-specific logic.",
    implementation:
      "A reusable component library for common patterns (forms, cards, lists), a shared state layer with Zustand for cross-cutting concerns, and TanStack React Query for server state and caching per feature.",
    tradeoffs:
      "More upfront structure and boilerplate per feature compared to a flatter structure, which paid off in easier ownership boundaries and fewer merge conflicts across a growing team.",
    result:
      "New feature areas (IPO, G-Sec bonds, commodities) were added on top of this structure without needing to restructure the existing trading or mutual fund modules.",
  },
  investmentFlows: {
    title: "Complex Investment Flows",
    problem:
      "Flows like MF purchase, SIP setup, mandate/autopay, and redemption involve multiple sequential steps, external payment/mandate confirmation, and several possible failure points.",
    constraints:
      "State has to survive navigation between steps and app backgrounding while the user completes payment or a UPI mandate outside the app; errors must be surfaced clearly without losing progress.",
    approach:
      "Model each flow as an explicit multi-step structure with persisted in-progress state, reconciling status when the user returns to the app (e.g. refetching order or mandate status after a redirect).",
    implementation:
      "Reusable step/flow components integrated with backend REST APIs for order, mandate, and payment status, with explicit handling for partial completion, expired sessions, and retries.",
    tradeoffs:
      "More engineering investment than a simple linear form, but necessary given that financial flows can't silently fail or duplicate an order.",
    result:
      "These flows run in production for live MF, SIP, and IPO investments, correctly resuming and reconciling status after users complete payment or a UPI mandate outside the app.",
  },
} satisfies Record<string, CaseStudy>;

export const PROJECTS: Project[] = [
  {
    slug: "trading-application",
    title: "Production Trading Application",
    tagline: "Equity trading and investment products in one React Native app.",
    summary:
      "A fintech mobile app covering equity trading alongside mutual funds, IPOs, G-Sec bonds and commodities — built with React Native for Android and iOS.",
    category: "Trading",
    context: "Nubra · Fintech & trading platform",
    platforms: ["Android", "iOS", "Web (PWA)"],
    role: "React Native / Software Engineer, contributing across the trading and investment feature surface.",
    featured: true,
    overview: [
      "A production fintech application used by retail investors, covering equity trading alongside investment products — mutual funds, IPOs, G-Sec bonds and commodities.",
      "The app is built with React Native for Android and iOS, with a PWA/Capacitor web build that shares UI and business logic with the native app.",
    ],
    responsibilities: [
      "Built and maintained core trading and investment features — portfolio/holdings, order flows, watchlists, and pledge management.",
      "Built a reusable, feature-based component architecture using Zustand for local/UI state and TanStack React Query for server state across trading, investment, and account modules.",
      "Contributed to the app's PWA/Capacitor web build, sharing UI and business logic between the React Native app and the browser-based experience.",
      "Investigated and resolved production issues using Android Studio Profiler, and contributed to Android, iOS, and web build/release workflows.",
    ],
    features: [
      "Trading dashboard with live index data",
      "Portfolio and holdings",
      "Watchlists",
      "Order-management flows",
      "Pledge flows",
      "Commodities",
      "G-Sec bonds",
      "Real-time market data screens",
    ],
    tech: ["React Native", "TypeScript", "Zustand", "TanStack Query", "WebSockets", "REST APIs", "Capacitor"],
    images: [SCREENS.home, SCREENS.commodities, SCREENS.mutualFunds, SCREENS.ipo],
    caseStudies: [CASE_STUDIES.architecture],
  },
  {
    slug: "mutual-funds-ipo",
    title: "Mutual Funds & IPO Flows",
    tagline: "Multi-step investment flows that never lose state or duplicate an order.",
    summary:
      "Mutual Fund, SIP, mandate/autopay and IPO flows that survive navigation, app backgrounding and external confirmation steps.",
    category: "Mutual Funds & IPO",
    context: "Nubra · Investment products",
    platforms: ["Android", "iOS"],
    role: "Built the flow logic and UI end-to-end.",
    featured: true,
    overview: [
      "Multi-step Mutual Fund and IPO investment flows that survive navigation, app backgrounding, and external confirmation steps without losing state or duplicating orders.",
      "The flows are integrated with backend REST APIs for orders, mandates and payment status, and run in production for live MF, SIP and IPO investments.",
    ],
    responsibilities: [
      "Implemented Mutual Fund, SIP, IPO, and G-Sec bond flows end-to-end — purchase, mandate/autopay, payments, and redemptions — integrated with backend REST APIs.",
      "Designed persisted, resumable flow state that reconciles order and mandate status when the user returns to the app.",
      "Handled partial completion, expired sessions, and retries explicitly so financial flows never fail silently.",
    ],
    features: [
      "MF purchase and SIP setup",
      "Mandate / autopay setup and payment flow",
      "IPO listing, application and allotment tracking",
      "Order status tracking",
      "Pledge and redemption flows",
    ],
    tech: ["React Native", "TypeScript", "REST APIs", "TanStack Query"],
    images: [SCREENS.mutualFunds, SCREENS.ipo],
    caseStudies: [CASE_STUDIES.investmentFlows],
  },
  {
    slug: "real-time-market-data",
    title: "Real-Time Market Data Architecture",
    tagline: "Streaming live prices to the UI without wasted renders or connections.",
    summary:
      "The client-side system that streams live market data — prices, indices and option quotes — over a single shared WebSocket.",
    category: "Real-Time Data",
    context: "Nubra · Trading & watchlist screens",
    platforms: ["Android", "iOS"],
    role: "Designed and implemented the real-time data layer.",
    featured: true,
    overview: [
      "The client-side system that streams live market data to the UI without excessive re-renders or redundant connections.",
      "It powers real-time price, index, and option data across trading and watchlist screens, and works alongside list-level performance work to keep frequently updating screens smooth on mid-range Android devices.",
    ],
    responsibilities: [
      "Designed a WebSocket-based real-time market data layer using channel- and key-based subscriptions with a listener registry.",
      "Optimized real-time and list-heavy screens using FlashList, lazy mounting, and InteractionManager/requestAnimationFrame scheduling to reduce dropped frames.",
      "Profiled hot paths in mount/unmount and update cycles with Android Studio Profiler.",
    ],
    features: [
      "Single shared WebSocket connection",
      "Channel- and key-based subscriptions",
      "Listener registry: subscribe on mount, unsubscribe on unmount",
      "Delta updates merged into per-key state",
      "Renders scoped to the owning component",
      "Virtualized, frequently updating lists",
    ],
    tech: ["React Native", "TypeScript", "WebSockets", "Zustand", "FlashList"],
    images: [SCREENS.home, SCREENS.commodities],
    caseStudies: [CASE_STUDIES.websocket, CASE_STUDIES.performance],
  },
  {
    slug: "wellness360",
    title: "Wellness360",
    tagline: "Cross-platform health & wellness app, published on the Play Store.",
    summary:
      "Cross-platform health & wellness app with activity tracking, Health Connect integration, and Firebase push notifications for personalized reminders.",
    category: "Mobile Apps",
    context: "Health & wellness",
    platforms: ["Android", "iOS"],
    role: "React Native developer.",
    featured: false,
    overview: [
      "Cross-platform health & wellness app with activity tracking, Health Connect integration, and Firebase push notifications for personalized reminders.",
    ],
    responsibilities: [],
    features: ["Activity tracking", "Health Connect integration", "Firebase push notifications", "Personalized reminders"],
    tech: ["React Native", "TypeScript", "Redux", "Firebase"],
    images: [],
    caseStudies: [],
    externalLink: {
      label: "View on Play Store",
      href: "https://play.google.com/store/apps/details?id=com.wellness360.app&hl=en_IN",
    },
  },
  {
    slug: "healthier-901",
    title: "Healthier 901",
    tagline: "Cross-platform health & fitness app, published on the Play Store.",
    summary:
      "Cross-platform health & fitness app with personalized dashboards, REST API integration with JWT auth, and Redux-driven state management.",
    category: "Mobile Apps",
    context: "Health & fitness",
    platforms: ["Android", "iOS"],
    role: "React Native developer.",
    featured: false,
    overview: [
      "Cross-platform health & fitness app with personalized dashboards, REST API integration with JWT auth, and Redux-driven state management.",
    ],
    responsibilities: [],
    features: ["Personalized dashboards", "REST API integration with JWT auth", "Redux-driven state management"],
    tech: ["React Native", "TypeScript", "Redux", "REST API"],
    images: [],
    caseStudies: [],
    externalLink: {
      label: "View on Play Store",
      href: "https://play.google.com/store/apps/details?id=com.healthier901.app&hl=en_IN",
    },
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Trading",
  "Mutual Funds & IPO",
  "Real-Time Data",
  "Mobile Apps",
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return PROJECTS.filter((p) => p.featured);
}

/** Same-category projects first, then the rest, excluding the current one. */
export function getRelatedProjects(slug: string, limit = 2) {
  const current = getProject(slug);
  const others = PROJECTS.filter((p) => p.slug !== slug);
  const sameCategory = others.filter((p) => p.category === current?.category);
  const rest = others.filter((p) => p.category !== current?.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
