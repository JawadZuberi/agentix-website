/**
 * Central site configuration. Swap real values here as they're confirmed.
 */
export const site = {
  name: "Agentix Solution",
  shortName: "Agentix",
  // Public deployment used by metadata, structured data, robots and sitemap.
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://agentix-website-three.vercel.app",
  tagline: "AI automation, agents & software that ship to production",
  description:
    "Agentix Solution is an AI automation and technology development agency. We build AI agents, automate business workflows, and deliver custom software, websites, mobile apps, SaaS platforms, CRMs and dashboards, API integrations, and digital marketing — engineered to ship to production.",
  email: "info@agentixsolution.com",
  phone: "+92 311 3857797",
  location: "Fortune Tower, Shahrah-e-Faisal, Karachi, Pakistan",
  // Year the company was founded — used for JSON-LD and footer copyright.
  foundingYear: "2025",
  // Real profile URLs only. Leave empty strings until a real profile exists —
  // bare roots (https://twitter.com/) pollute JSON-LD sameAs. The SEO layer
  // filters out empties; keep the keys so the Footer map doesn't break.
  social: {
    twitter: "",
    linkedin: "",
    github: "https://github.com/JawadZuberi/agentix-website",
    dribbble: "",
  },
  keywords: [
    "AI automation agency",
    "AI agent development",
    "business automation",
    "custom software development",
    "website development company",
    "mobile app development",
    "SaaS development",
    "CRM development",
    "dashboard development",
    "API integration",
    "digital marketing agency",
    "technology development agency",
  ],
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "AI Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
