/**
 * Site content model.
 *
 * Everything an editor is likely to change lives here (or in the sibling files)
 * as plain typed data, so copy, partners, territories and showroom status can be
 * updated without touching components. If a CMS is adopted later, these types
 * become the content schema (see docs/IMPLEMENTATION_PLAN.md).
 *
 * Fields marked `verify` are claims that must be confirmed with the client or a
 * manufacturer before launch. They are listed in docs/CLIENT_QUESTIONS.md.
 */

export const site = {
  name: "Warsaw Windows & Preservation",
  shortName: "Warsaw Windows",
  tagline: "Architectural windows and historic preservation, New York",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.warsawwindows.com",
  // Contact details: pull from the live site before launch (see docs/CLIENT_QUESTIONS.md).
  contact: {
    phone: "", // verify — not yet confirmed
    email: "", // verify — not yet confirmed
    serviceAreaSummary: "New York City and the Northeast",
  },
  showroom: {
    status: "coming-soon" as const,
    neighborhood: "Ridgewood, Queens",
    // The client anticipates roughly six months out; do not publish a date.
    note: "A showroom in Ridgewood, Queens is in preparation and is not yet open. We will share an opening date once it is confirmed.",
  },
} as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Modern windows", href: "/modern-windows" },
  { label: "Historic replicas", href: "/historic-replicas" },
  { label: "Window restoration", href: "/window-restoration" },
  { label: "For professionals", href: "/for-professionals" },
  { label: "Our approach", href: "/our-approach" },
];

export const navCta: NavItem = { label: "Request a quote", href: "/request-a-quote" };

export const footerNav: NavItem[] = [
  ...primaryNav,
  { label: "Showroom", href: "/showroom" },
  { label: "Request a quote", href: "/request-a-quote" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

/** The three service categories, in the order they are introduced. */
export type Service = {
  slug: string;
  name: string;
  /** Short, plain description for the homepage index. */
  summary: string;
  /** Who the service is for, in the audience's own words. */
  audience: string;
  /** Section ground: historic work sits on limestone, modern on zinc. */
  tone: "limestone" | "zinc" | "paper";
  cta: { label: string; href: string };
};

export const services: Service[] = [
  {
    slug: "modern-windows",
    name: "Modern architectural windows",
    summary:
      "European tilt-and-turn, fixed and lift-slide systems from Oknoplast, with a domestic option from Aurora. Double and triple glazing, specified to the project.",
    audience: "Developers, general contractors and architects planning multifamily and commercial projects.",
    tone: "zinc",
    cta: { label: "Submit your window schedule", href: "/request-a-quote/modern-windows/" },
  },
  {
    slug: "historic-replicas",
    name: "Historic full-frame replicas",
    summary:
      "Custom wood windows made to match original profiles, sightlines and operation, fabricated with Cypress Windows & Doors for landmark and historic buildings.",
    audience: "Preservation architects, landmark building owners and consultants.",
    tone: "limestone",
    cta: { label: "Discuss a historic replication project", href: "/request-a-quote/historic-replicas/" },
  },
  {
    slug: "window-restoration",
    name: "Restoration of existing windows",
    summary:
      "Repair and rehabilitation of original sash and frames: Dutchman repairs, epoxy stabilization, glazing putty, hardware and weatherstripping. Replacement only where repair is no longer practical.",
    audience: "Owners of historic houses and landmark buildings who want to keep original material.",
    tone: "limestone",
    cta: { label: "Request a restoration assessment", href: "/request-a-quote/restoration/" },
  },
];

/** Manufacturer relationships. Role text is written to be accurate before verification. */
export type Partner = {
  name: string;
  role: string;
  origin: string;
  url: string;
  /** Claim still to be confirmed with the client / manufacturer before launch. */
  verify?: string;
};

export const partners: Partner[] = [
  {
    name: "Oknoplast",
    role: "European window and door systems",
    origin: "Manufactured in Poland",
    url: "https://oknoplast.us/",
    verify:
      "Warsaw does not appear in Oknoplast USA's public dealer locator. Obtain written confirmation of authorized-dealer status and the product lines Warsaw may sell. Oknoplast's site says factories are in Poland and Spain.",
  },
  {
    name: "Aurora Doors & Windows",
    role: "uPVC windows and doors fabricated in the United States",
    origin: "Fabricated in Illinois",
    url: "https://auroradoorsandwindows.com/",
    verify:
      "Aurora's site states factory-direct sales in Illinois with no dealer program and no out-of-state shipping. Confirm the relationship (and that this is the right Aurora) before publishing.",
  },
  {
    name: "Cypress Windows & Doors",
    role: "Custom architectural wood windows and historic replicas",
    origin: "Made to order in the United States",
    url: "https://www.cypresswd.com/",
    verify: "Confirm partnership wording and whether Warsaw may use Cypress photography.",
  },
];

/** Service territories, listed plainly. Local pages are only published where content is genuinely distinct. */
export const territories: string[] = [
  "Manhattan",
  "Brooklyn",
  "Queens",
  "The Bronx",
  "Staten Island",
  "Long Island",
  "Westchester and the Hudson Valley",
  "New Jersey",
  "Connecticut",
  "Pennsylvania",
];
