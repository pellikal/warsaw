import Link from "next/link";
import { ArchImage } from "@/components/art/ArchImage";
import { business } from "@/content/site";
import { inquiryHref } from "@/lib/inquiry-services";

/**
 * Homepage hero on deep olive. The headline names both sides of the business (brief §5) and
 * sits beside a full-bleed pair of photographs — historic on the left, modern on the right —
 * each opening its pathway below.
 *
 * Each half is an image slot: `home-hero-historic.webp` / `home-hero-modern.webp` (real
 * photography, when supplied) override the illustrative manifest images automatically.
 * One orchestrated entrance; nothing else moves.
 */
const halves = [
  { slot: "home-hero-historic" as const, photo: "brownstone-facade" as const, label: "Historic window preservation", href: "#historic-preservation" },
  { slot: "home-hero-modern" as const, photo: "highrise-interior" as const, label: "Architectural window distribution", href: "#architectural-distribution" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="flex flex-col bg-olive text-ivory">
      {/* Photographs lead on small screens; the headline leads on desktop. */}
      <div className="order-2 mx-auto grid w-full max-w-site gap-8 px-gutter pb-12 pt-10 lg:order-1 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="eyebrow eyebrow-on-dark animate-hero-in">Warsaw Windows &amp; Preservation · New York</p>
          <h1 id="hero-heading" className="animate-hero-in delay-150 mt-6 text-4xl text-ivory sm:text-5xl xl:text-6xl">
            Architectural windows and historic window preservation.
          </h1>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:self-end xl:col-span-4 xl:col-start-9">
          <p className="animate-hero-in delay-300 max-w-[40ch] font-sans text-lg text-on-dark-mute">
            Premium European window systems from Oknoplast for developers, builders and architects. Historic wood window replicas with
            Cypress, and restoration of original windows, for landmark and preservation-sensitive buildings.
          </p>
          <div className="animate-hero-in delay-450 mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link href={inquiryHref()} className="btn-on-dark-solid whitespace-nowrap" data-track="quote_cta" data-track-label="home-hero">
              Request a quote
            </Link>
            <a href={business.phone.href} className="link-on-dark whitespace-nowrap font-sans text-sm" data-track-label="home-hero">
              Call {business.phone.display}
            </a>
          </div>
        </div>
      </div>

      <div className="animate-hero-in delay-300 order-1 mx-auto grid w-full max-w-[1920px] grid-cols-2 gap-px bg-olive-deep lg:order-2">
        {halves.map((h, i) => (
          // The visible label is the link; its ::after stretches the click area over the photo.
          <div key={h.slot} className="group relative">
            <ArchImage
              name={h.slot}
              photo={h.photo}
              priority={i === 0}
              eager={i === 1}
              sizes="50vw"
              tag="top-right"
              className="aspect-[3/4] sm:aspect-[4/3] lg:aspect-[3/2]"
            />
            <a href={h.href} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-bronze">
              <span className="absolute bottom-0 left-0 bg-olive px-4 py-2.5 font-sans text-xs font-medium tracking-[0.02em] text-ivory transition-colors duration-200 group-hover:bg-olive-deep sm:px-5 sm:py-3 sm:text-sm">
                {h.label}
              </span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
