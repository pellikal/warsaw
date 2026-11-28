import type { Metadata } from "next";
import { business, site } from "@/content/site";

/**
 * Central SEO configuration (brief §12).
 *
 * - Every page builds its metadata with pageMetadata(): one title, one description,
 *   a canonical URL on the configured domain, and matching Open Graph / Twitter tags.
 * - Structured data is generated from src/content/site.ts, so the phone number and
 *   service areas can never drift from what the pages show.
 * - Nothing is invented: no address (brief §2), no opening-hours schema (days not
 *   supplied), no ratings, founding date or certifications.
 */

export const DEFAULT_OG_IMAGE = { url: "/brand/og-default.png", width: 1200, height: 630, alt: `${site.name} logo` };

/** Absolute URL on the configured site origin. Paths keep their trailing slash. */
export function absoluteUrl(path: string) {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageSeo = {
  /** Path with leading and trailing slash, e.g. "/modern-windows/". */
  path: string;
  /** Page part of the title; the brand is appended by the layout template. */
  title: string;
  /** 70–160 characters, unique per page. */
  description: string;
  /** Use the full title as given, without the brand suffix (the homepage). */
  absoluteTitle?: boolean;
  ogImage?: { url: string; width: number; height: number; alt: string };
};

export function pageMetadata({ path, title, description, absoluteTitle, ogImage = DEFAULT_OG_IMAGE }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage.url] },
  };
}

const ORG_ID = () => `${site.url}/#organization`;

/** Service areas typed for schema.org: the city, its boroughs, two counties, three states. */
function areaServed() {
  const typeFor = (name: string) => {
    if (name === "New York City") return "City";
    if (["New Jersey", "Pennsylvania", "Connecticut"].includes(name)) return "State";
    return "AdministrativeArea"; // boroughs and counties
  };
  return business.serviceAreas.map((name) => ({ "@type": typeFor(name), name }));
}

/**
 * Organization structured data, on every page. Deliberately not LocalBusiness: that type
 * expects a street address, which the client does not want displayed (brief §2).
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID(),
    name: site.name,
    url: `${site.url}/`,
    logo: `${site.url}/brand/warsaw-logo-black-960.png`,
    telephone: business.phone.e164,
    ...(business.email ? { email: business.email } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: business.phone.e164,
      contactType: "sales",
      areaServed: "US",
      availableLanguage: ["English"],
    },
    areaServed: areaServed(),
    knowsAbout: [
      "Architectural window distribution",
      "Oknoplast windows",
      "European tilt-and-turn windows",
      "Modern architectural window systems",
      "Commercial and multifamily window projects",
      "Historic wood window replicas",
      "Mahogany windows",
      "Historic window restoration",
      "Wood window repairs",
      "Architectural preservation",
    ],
  };
}

/** Service structured data for a service page. */
export function serviceJsonLd({ name, serviceType, description, path }: { name: string; serviceType: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    serviceType,
    description,
    url: absoluteUrl(path),
    provider: { "@id": ORG_ID() },
    areaServed: areaServed(),
  };
}

/** Breadcrumb list for inner pages. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Render one or more JSON-LD objects. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
