/**
 * Everything about the company that is likely to change lives here.
 * Leave a value as an empty string until you have it: the site hides
 * or adapts whatever depends on it, so visitors never see a dead link.
 */
export const site = {
  name: "Taqero Solutions",
  description:
    "Taqero Solutions builds custom AI chatbots and business automation that save time, cut repetitive work and help companies respond to customers faster.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://taqerosolutions.com",

  /** Shown in the footer and legal pages once set. */
  contactEmail: "taqerosolutions@gmail.com",

  /** Shown on the privacy and terms pages once set. */
  legal: {
    entity: "",
    address: "",
    registration: "",
    governingLaw: "",
    updated: "29 December 2026",
  },

  /** Add the full profile URL to turn each one into a link. */
  social: [
    { label: "Instagram @taqerosolutions", href: "https://www.instagram.com/taqerosolutions/" },
    { label: "LinkedIn", href: "" },
    { label: "X", href: "" },
  ],
} as const;

export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Our work", href: "/#work" },
  { label: "How it works", href: "/#process" },
  { label: "Why Taqero", href: "/#why" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
] as const;
