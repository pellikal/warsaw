/**
 * Site content model — the one place to change business information.
 *
 * Everything an editor is likely to change lives here as plain typed data, so phone,
 * hours, service areas, navigation and manufacturer wording can be updated without
 * touching components. If the Supabase admin is adopted later, `business` maps to the
 * `site_settings` table in supabase/proposed/ (see docs/SUPABASE_ADMIN_REVIEW.md).
 *
 * Source of truth for business facts: the client brief of 27 Nov 2026 (§2).
 * Nothing here is invented: unconfirmed details are null and are not displayed.
 */
import { publicConfig } from "@/lib/config";

export const business = {
  name: "Warsaw Windows & Preservation",
  phone: {
    display: "516-661-0183",
    href: "tel:+15166610183",
    /** E.164 form for structured data. */
    e164: "+1-516-661-0183",
  },
  /** As supplied. Days of the week have not been given, so none are shown or encoded. */
  hours: "8 AM–6 PM",
  /** Pending final confirmation (brief §2). Not displayed anywhere while null. */
  email: null as string | null,
  // Address: not displayed (brief §2). Showroom: not announced (brief §2).
  serviceAreas: [
    "New York City",
    "Manhattan",
    "Queens",
    "Brooklyn",
    "Bronx",
    "Staten Island",
    "Nassau County",
    "Suffolk County",
    "New Jersey",
    "Pennsylvania",
    "Connecticut",
  ],
} as const;

export const site = {
  name: business.name,
  shortName: "Warsaw Windows",
  tagline: "Architectural window distribution and historic window preservation, New York",
  url: publicConfig.siteUrl,
  /** Indexing is opt-in so preview deployments are never treated as the production site. */
  indexable: process.env.NEXT_PUBLIC_INDEXING === "true",
} as const;

/** Kept for existing imports: the service areas, in the order the client listed them. */
export const territories: readonly string[] = business.serviceAreas;

/** Service areas as a readable sentence: "New York City, Manhattan, … and Connecticut". */
export function serviceAreaSentence() {
  const a = [...business.serviceAreas];
  return `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`;
}

export type NavItem = { label: string; href: string; description?: string };

/** The Expertise menu: the three services, in the order the homepage introduces them. */
export const expertiseNav: NavItem[] = [
  { label: "Modern windows", href: "/modern-windows/", description: "Oknoplast European windows for commercial and multifamily projects." },
  { label: "Historic window replicas", href: "/historic-replicas/", description: "Wood window replicas with Cypress for historic and landmark buildings." },
  { label: "Historic window restoration", href: "/window-restoration/", description: "Repair of original wood windows: sash, frames, sills and joinery." },
];

/** Quieter row beneath the three services in the Expertise menu. */
export const expertiseSecondary: NavItem[] = [
  { label: "Restoration or replication? Request an assessment", href: "/window-restoration/#restore-or-replicate" },
];

export const primaryNav: NavItem[] = [
  { label: "Our approach", href: "/our-approach/" },
  { label: "For professionals", href: "/for-professionals/" },
  { label: "Contact", href: "/contact/" },
];

export const navCta: NavItem = { label: "Request a quote", href: "/contact/#inquiry" };

export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Expertise",
    items: expertiseNav.map(({ label, href }) => ({ label, href })),
  },
  {
    heading: "Company",
    items: [
      { label: "Our approach", href: "/our-approach/" },
      { label: "For professionals", href: "/for-professionals/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: "Privacy policy", href: "/privacy/" },
  { label: "Terms of use", href: "/terms/" },
];

/**
 * Manufacturers: Oknoplast (architectural window distribution) and Cypress (historic window
 * preservation) are the only manufacturers (client update of 27 Nov 2026; see WARSAW_PROGRESS.md).
 * Do not add another manufacturer without the client's written confirmation. `role` is public
 * wording; `verify` holds internal notes that are never rendered. No specifications, lead times,
 * pricing or certifications.
 */
export type Partner = {
  name: string;
  role: string;
  /** Manufacturer website. Omitted until the correct company is confirmed. */
  url?: string;
  verify?: string;
};

export const partners: Partner[] = [
  {
    name: "Oknoplast",
    role: "A premium European window manufacturer: tilt-and-turn and architectural window systems for developers, builders and large commercial projects.",
    url: "https://oknoplast.us/",
    verify: "Obtain written confirmation of the dealer/distribution relationship and permission to use Oknoplast photography and logos.",
  },
  {
    name: "Cypress",
    role: "A premium manufacturer of historic wood windows and replicas for preservation projects, working in collaboration with architects.",
    url: "https://www.cypresswd.com/",
    verify: "Confirm partnership wording and whether Warsaw may use Cypress photography.",
  },
];
