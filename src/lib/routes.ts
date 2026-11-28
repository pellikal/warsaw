/**
 * The public pages, in one list (brief §4). The sitemap is generated from this list and the
 * e2e tests check every entry renders. Parked pages (src/future/) are deliberately absent.
 */
export type PublicRoute = { path: string; name: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

export const publicRoutes: PublicRoute[] = [
  { path: "/", name: "Home", priority: 1, changeFrequency: "monthly" },
  { path: "/modern-windows/", name: "Modern Windows", priority: 0.9, changeFrequency: "monthly" },
  { path: "/historic-replicas/", name: "Historic Window Replicas", priority: 0.9, changeFrequency: "monthly" },
  { path: "/window-restoration/", name: "Historic Window Restoration", priority: 0.9, changeFrequency: "monthly" },
  { path: "/for-professionals/", name: "For Professionals", priority: 0.8, changeFrequency: "monthly" },
  { path: "/our-approach/", name: "Our Approach", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact/", name: "Contact and Request a Quote", priority: 0.8, changeFrequency: "yearly" },
  { path: "/privacy/", name: "Privacy Policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms/", name: "Terms of Use", priority: 0.2, changeFrequency: "yearly" },
];
