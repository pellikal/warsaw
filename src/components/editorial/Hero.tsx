import Link from "next/link";
import { ArchImage } from "@/components/art/ArchImage";

/**
 * Homepage hero on deep olive. The headline and standfirst sit above a full-bleed pair of
 * photographs — historic on the left, modern on the right — so the two halves of the
 * headline each have their picture, and each picture opens its pathway.
 *
 * Each half is an image slot: `home-hero-historic.webp` / `home-hero-modern.webp` (real
 * photography, when supplied) override the illustrative manifest images automatically.
 * One orchestrated entrance; nothing else moves.
 */
const halves = [
  { slot: "home-hero-historic", photo: "brownstone-facade" as const, label: "Historic preservation", href: "#pathway-two" },
  { slot: "home-hero-modern", photo: "highrise-interior" as const, label: "Modern systems", href: "#pathway-one" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="flex flex-col bg-olive text-ivory">
      {/* Photographs lead on small screens; the headline leads on desktop. */}
      <div className="order-2 mx-auto grid w-full max-w-site gap-8 px-gutter pb-12 pt-10 lg:order-1 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="eyebrow eyebrow-on-dark animate-hero-in">Architectural windows, New York</p>
          <h1 id="hero-heading" className="animate-hero-in delay-150 mt-6 text-4xl text-ivory sm:text-5xl xl:text-6xl">
            Precision for new buildings. Patience for old ones.
          </h1>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:self-end xl:col-span-4 xl:col-start-9">
          <p className="animate-hero-in delay-300 max-w-[40ch] font-sans text-lg text-on-dark-mute">
            European and American window systems for developers and architects. Faithful replicas for landmark façades. And the repair of
            original sash wherever repair is still the right answer.
          </p>
          <div className="animate-hero-in delay-450 mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link href="/request-a-quote/modern-windows/" className="btn-on-dark-solid whitespace-nowrap">
              Upload a window schedule
            </Link>
            <Link href="#pathways" className="link-on-dark whitespace-nowrap font-sans text-sm">
              Find your way in
            </Link>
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
