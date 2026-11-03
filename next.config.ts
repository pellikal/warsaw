import type { NextConfig } from "next";

/**
 * Static HTML export for Cloudflare Pages.
 *
 * - `output: "export"` writes the whole site to `out/` at build time. There is no Node
 *   server in production, so no server actions, no `headers()`/`redirects()` here
 *   (those live in `public/_headers`), and no on-demand image optimisation.
 * - `trailingSlash: true` emits `route/index.html`, which every static host serves at
 *   `/route/` without special-casing `.html` files.
 * - All form handling happens in the browser against Supabase Edge Functions and
 *   Formspree; see docs/ARCHITECTURE_PROPOSAL.md.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
