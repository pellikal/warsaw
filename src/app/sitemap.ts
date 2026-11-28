import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { publicRoutes } from "@/lib/routes";

export const dynamic = "force-static";

/**
 * XML sitemap of the public pages (src/lib/routes.ts) on the configured domain.
 * No lastmod: the build time is not a meaningful modification date, and Google ignores
 * lastmod values that are not accurate.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((r) => ({
    url: absoluteUrl(r.path),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
