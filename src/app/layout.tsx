import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { organizationJsonLd } from "@/lib/seo";
import { site } from "@/content/site";
import "./globals.css";

// Self-hosted typefaces (see src/fonts/LICENSE.md). No third-party font requests.
const caslonDisplay = localFont({
  src: "../fonts/libre-caslon-display-latin-400-normal.woff2",
  variable: "--font-caslon-display",
  display: "swap",
  weight: "400",
});

// Used for h3 and editorial passages, mostly below the fold: not preloaded, so the
// header mark and the display face reach the screen first on slow connections.
const caslonText = localFont({
  src: [
    { path: "../fonts/libre-caslon-text-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/libre-caslon-text-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/libre-caslon-text-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-caslon-text",
  display: "swap",
  preload: false,
});

// Variable weight axis; the italic cut is omitted deliberately (interface copy is upright).
const archivo = localFont({
  src: "../fonts/archivo-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Architectural Windows and Historic Preservation, New York`,
    template: `%s — ${site.name}`,
  },
  description:
    "European and American architectural window systems for developers and architects, custom historic replicas, and restoration of original windows for landmark buildings in New York City and the Northeast.",
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: {
    // Favicon candidate A (Royal Castle clock tower) is the working default pending approval.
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
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${caslonDisplay.variable} ${caslonText.variable} ${archivo.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          // Organization schema; LocalBusiness fields are added once the showroom address is public.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
