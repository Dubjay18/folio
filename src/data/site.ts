// Single source of truth for the site's copy and links.

export const SITE = {
  name: "Jay",
  fullName: "Yanfunmi Jeje",
  title: "Jay (Yanfunmi Jeje) · Software & Applied AI Engineer",
  description:
    "Yanfunmi Jeje (Jay) is a software and applied AI engineer in Lagos building web apps, mobile apps and AI agents end to end in Go and TypeScript. Open to roles and contracts.",
  url: "https://jayfolio.dev",
  location: "Lagos, NG",
  email: "jejeniyi7@gmail.com",
  resume: "/resume.pdf",
  cal: "https://cal.com/dubjay/quick-chat",
  medium: "https://medium.com/@jejeniyi7",
  twitter: "@d_honouredOne",
  mediumFeed: "https://medium.com/feed/@jejeniyi7",
} as const;

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Dubjay18" },
  { label: "X", href: "https://x.com/d_honouredOne" },
  { label: "LinkedIn", href: "https://linkedin.com/in/dubjay" },
  { label: "Medium", href: SITE.medium },
] as const;

export const INDEX_ROWS: { name: string; type: string; stack: string; year: string; href?: string }[] = [
  { name: "Warden", type: "LLM gateway + observability", stack: "Self-hosted · single binary · Next.js", year: "2026 · in build" },
  { name: "PrivateTM", type: "Private payments + prediction market", stack: "Go · Chainlink CRE · Solidity · CCIP", year: "2026", href: "https://github.com/0xblocknerds/cre-private-market" },
  { name: "Specter", type: "Shadow traffic mirror + divergence analysis", stack: "Go · consistent hashing · gossip", year: "2026", href: "https://github.com/Dubjay18/Specter" },
  { name: "Sanctum", type: "Encrypted TUI chat", stack: "Go · NaCl · Bubble Tea", year: "2026", href: "https://github.com/Dubjay18/sanctumV3" },
];

export type Job = {
  co: string;
  date: string;
  role: string;
  tag: string;
  /** Company website; left out where I don't have a confirmed address yet. */
  url?: string;
  /** Square-ish screenshot shown when hovering the company link. */
  preview?: string;
  /** Tile color for the preview card when there is no screenshot yet. */
  brand?: string;
  /** The client product the work was for, when it differs from the employer. */
  client?: { name: string; url: string; preview?: string };
};

export const TIMELINE: Job[] = [
  { co: "Grupp", url: "https://trygrupp.africa", preview: "/companies/grupp.jpg", date: "Jul 2026 to Present", role: "Software Engineer: banking + BaaS platforms, consumer apps", tag: "Fintech" },
  { co: "Sovalabs", url: "https://www.sovalabsltd.com", brand: "#1f9d55", date: "Mar 2026 to Present", role: "Backend Engineer: loan repayment module, double-entry ledger", tag: "Fintech" },
  {
    co: "Gearsparks Consulting",
    client: { name: "WorkSage", url: "https://worksage.ai", preview: "/companies/worksage.jpg" },
    date: "Dec 2025 to Feb 2026",
    role: "Forward-Deployed Engineer: React/TypeScript, REST + GraphQL",
    tag: "Consulting",
  },
  { co: "Mission Sync (now Throughline)", url: "https://throughline.team", preview: "/companies/throughline.jpg", date: "Apr 2025 to Jan 2026", role: "Fullstack Engineer: V2 backend, observability, 40% faster incident resolution", tag: "SaaS" },
  { co: "Cleverfolks", url: "https://cleverfolks.ai", date: "Apr to Jul 2025", role: "Frontend Engineer: real-time agent comms, multi-agent dashboards", tag: "AI" },
  { co: "Shippack", url: "https://theshippack.com", preview: "/companies/shippack.jpg", date: "Sep 2023 to Mar 2024", role: "Software Developer: real-time shipment tracking, pricing engine", tag: "Logistics" },
  { co: "Codegarage Africa", url: "https://codegarage.africa", date: "Mar to Sep 2023", role: "Frontend Developer: Next.js + TypeScript product build", tag: "Product" },
];
