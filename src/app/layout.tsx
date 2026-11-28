import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ConsentBootScript, ConsentManager } from "@/components/site/ConsentManager";
import { publicConfig } from "@/lib/config";
import { JsonLd, organizationJsonLd } from "@/lib/seo";
import { site } from "@/content/site";
import "./globals.css";

// Self-hosted typefaces (see src/fonts/LICENSE.md). No third-party font requests.
// Headings use the regular weight only; italic and 500 were removed as unused.
const playfair = localFont({
  src: "../fonts/playfair-display-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Pages set their own title and description through pageMetadata() in src/lib/seo.tsx.
  title: {
    default: `${site.name} | Architectural & Historic Windows, NYC`,
    template: `%s | ${site.name}`,
  },
  description:
    "Architectural window distribution and historic window preservation in New York: European window systems, historic wood window replicas and restoration.",
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  // Search Console HTML-tag verification, only when a token is configured (none is invented).
  ...(publicConfig.googleSiteVerification ? { verification: { google: publicConfig.googleSiteVerification } } : {}),
  // Preview deployments are never indexed; production opts in with NEXT_PUBLIC_INDEXING=true.
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  icons: {
    icon: [
      { url: "/brand/favicon-A-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-A-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/brand/favicon-A-180.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F2EB",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <ConsentBootScript />
      </head>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={organizationJsonLd()} />
        <Header />
        {/* Early in the DOM so keyboard and screen-reader users reach it before the page content. */}
        <ConsentManager />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
