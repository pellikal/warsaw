import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { site } from "@/content/site";

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/modern-windows", priority: 0.9, changeFrequency: "monthly" },
  { path: "/historic-replicas", priority: 0.9, changeFrequency: "monthly" },
  { path: "/window-restoration", priority: 0.9, changeFrequency: "monthly" },
  { path: "/for-professionals", priority: 0.9, changeFrequency: "monthly" },
  { path: "/our-approach", priority: 0.6, changeFrequency: "yearly" },
  { path: "/showroom", priority: 0.5, changeFrequency: "monthly" },
  { path: "/request-a-quote", priority: 0.8, changeFrequency: "yearly" },
  { path: "/request-a-quote/modern-windows", priority: 0.8, changeFrequency: "yearly" },
  { path: "/request-a-quote/historic-replicas", priority: 0.8, changeFrequency: "yearly" },
  { path: "/request-a-quote/restoration", priority: 0.8, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({
    url: `${site.url}${r.path === "/" ? "/" : `${r.path}/`}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
