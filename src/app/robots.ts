import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** Previews disallow everything; production (NEXT_PUBLIC_INDEXING=true) allows the site and points to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/privacy/", "/projects/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
