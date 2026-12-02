export const site = {
  name: "Neko Labz",
  fullName: "Neko Labz Solutions",
  /** Canonical origin: share cards and canonical links resolve against it. */
  url: "https://nekolabz.my",
  author: "Ikhmal Hanif",
  /** How the founder signs the contact chip. */
  firstName: "Ikhmal",
  descriptor: ["Software studio", "Malaysia"],
  city: "Malaysia",
  entity: "SSM 202603210521 (IP0630481-A)",
  address: "Kg Belukut, Jalan Bebuloh Darat, W.P. Labuan, Malaysia",
  /** Shown in the footer; the full address stays in the privacy policy. */
  region: "W.P. Labuan, Malaysia",
  email: "ikhmalhanif60@gmail.com",
  phone: "+60 12-817 6934",
  whatsapp: "https://wa.me/60128176934",
  github: "https://github.com/mal49",
  linkedin: "https://linkedin.com/in/ikhmalhanif",
} as const;

/** Absolute paths, so the same list works from every page. */
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "#contact" },
] as const;

export const socialLinks = [
  { label: "WhatsApp", href: site.whatsapp },
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
] as const;

export const hero = {
  eyebrow: "Built with love",
  headline: "Small businesses, shipped on the open web.",
} as const;
