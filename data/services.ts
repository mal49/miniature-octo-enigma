import type { IconName } from "@/components/icons";

export interface Service {
  id: string;
  title: string;
  /** How a project page's CTA names this kind of work: "E-commerce builds start from…". */
  builds: string;
  icon: IconName;
  blurb: string;
  points: string[];
  /** "From" for a starting price, "Price" when the figure is fixed or quoted. */
  priceLabel: "From" | "Price";
  price: string;
}

export const services: Service[] = [
  {
    id: "web",
    title: "Web apps & sites",
    builds: "Web builds",
    icon: "globe",
    blurb: "Marketing sites, landing pages and company profiles.",
    points: ["Next.js and React builds", "Fast and responsive", "Search-friendly"],
    priceLabel: "From",
    price: "RM 1,200",
  },
  {
    id: "payments",
    title: "E-commerce & payments",
    builds: "E-commerce builds",
    icon: "cart",
    blurb: "Online stores and checkouts that take local payments.",
    points: [
      "FPX, DuitNow QR, cards, e-wallets",
      "CHIP, Bayarcash or Xendit",
      "Receipts and reconciliation",
    ],
    priceLabel: "From",
    price: "RM 2,500",
  },
  {
    id: "systems",
    title: "Custom systems",
    builds: "Custom systems",
    icon: "dashboard",
    blurb: "Internal tools built around how your business runs.",
    points: ["Tracking and inventory", "Bookings and dashboards", "User accounts and reports"],
    priceLabel: "From",
    price: "RM 5,000",
  },
  {
    id: "ai",
    title: "AI-integrated systems",
    builds: "AI-integrated systems",
    icon: "cpu",
    blurb: "Custom systems with AI built into the workflow.",
    points: [
      "Assistants trained on your content",
      "Reads documents and receipts",
      "Smart search and automation",
    ],
    priceLabel: "From",
    price: "RM 5,000",
  },
  {
    id: "mobile",
    title: "Mobile & PWA",
    builds: "Mobile apps",
    icon: "phone-device",
    blurb: "Installable apps without an app-store queue.",
    points: ["Add to home screen", "Works offline", "Push notifications"],
    priceLabel: "Price",
    price: "On quote",
  },
];

export const care = {
  title: "Maintenance & consulting",
  points: [
    "Updates and fixes to your site",
    "Performance, SEO and accessibility audits",
    "Advice on stack and hosting choices",
  ],
  retainer: {
    label: "Monthly retainer",
    price: "RM 200",
    unit: "/ month",
    copy: "Regular updates and fixes every month, so the site stays healthy without you asking.",
  },
  hourly: {
    label: "Pay as you go",
    price: "RM 50",
    unit: "/ hour",
    copy: "Ad-hoc work by the hour, for one-off changes or a second opinion before you commit to a build.",
  },
} as const;

export const pricingSteps = [
  { n: "01", icon: "phone", title: "Short call", copy: "Tell me what you need, when you need it and your budget." },
  { n: "02", icon: "file", title: "Fixed quote", copy: "You get one price in writing before any payment is taken." },
  { n: "03", icon: "rocket", title: "Build & launch", copy: "I build it, launch it, and can keep it running after." },
] as const satisfies readonly { n: string; icon: IconName; title: string; copy: string }[];

/** The lowest quoted starting price, so the bento tile cannot drift from the cards. */
export const startingPrice = services
  .filter((s) => s.priceLabel === "From")
  .map((s) => s.price)
  .sort((a, b) => Number(a.replace(/\D/g, "")) - Number(b.replace(/\D/g, "")))[0];
