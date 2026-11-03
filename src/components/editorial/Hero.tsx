import Link from "next/link";
import { ArchImage } from "@/components/art/ArchImage";
import { HeroComposition } from "@/components/art/drawings";

/**
 * Homepage hero on deep olive: a five-column text block and a seven-column image
 * slot that bleeds to the right edge. The slot shows `home-hero.webp` (16:9, with a
 * 4:5 mobile variant) when the photograph is supplied; until then, a drawn composition
 * of the two practices on one sheet. One orchestrated entrance; nothing else moves.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-olive text-ivory">
      <div className="mx-auto grid w-full max-w-site lg:grid-cols-12">
        <div className="order-2 px-gutter pb-14 pt-10 lg:order-1 lg:col-span-5 lg:py-24 lg:pr-12">
          <p className="eyebrow eyebrow-on-dark animate-hero-in">Architectural windows, New York</p>
          <h1 id="hero-heading" className="animate-hero-in delay-150 mt-6 text-4xl text-ivory sm:text-5xl xl:text-6xl">
            Precision for new buildings. Patience for old ones.
          </h1>
          <p className="animate-hero-in delay-300 mt-7 max-w-[40ch] font-sans text-lg text-on-dark-mute">
            European and American window systems for developers and architects. Faithful replicas for landmark façades. And the repair of
            original sash wherever repair is still the right answer.
          </p>
          <div className="animate-hero-in delay-450 mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link href="/request-a-quote/modern-windows/" className="btn-on-dark-solid">
              Upload a window schedule
            </Link>
            <Link href="#pathways" className="link-on-dark font-sans text-sm">
              Find your way in
            </Link>
          </div>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-7">
          <ArchImage
            name="home-hero"
            alt="Architectural windows in a New York building"
            conceptCaption="a historic six-over-six sash and a modern three-light system on one sheet"
            concept={<HeroComposition />}
            tone="olive"
            priority
            className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[560px]"
            conceptClassName="aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[560px]"
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
