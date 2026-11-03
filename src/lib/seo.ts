import { site, territories } from "@/content/site";

/**
 * Organization structured data. Kept deliberately conservative: no ratings, no
 * invented founding date, no address until the showroom is public. Switch to
 * LocalBusiness/HomeAndConstructionBusiness with address and hours at launch.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/brand/warsaw-logo-black-960.png`,
    areaServed: territories.map((name) => ({ "@type": "Place", name })),
    knowsAbout: [
      "Architectural window systems",
      "Tilt-and-turn windows",
      "Historic window replication",
      "Historic window restoration",
      "NYC Landmarks Preservation Commission window permits",
    ],
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    ...(site.contact.email ? { email: site.contact.email } : {}),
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
      item: `${site.url}${item.path}`,
    })),
  };
}
