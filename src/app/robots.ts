import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

/**
 * Preview builds (the default) disallow everything, and every page also carries a noindex
 * meta tag. Production (NEXT_PUBLIC_INDEXING=true) allows everything and points to the
 * sitemap; nothing is disallowed, so crawlers can read each page's own robots meta.
 */
export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
