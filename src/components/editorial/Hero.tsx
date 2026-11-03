import Link from "next/link";
import { Container } from "@/components/site/Container";
import { PlaceholderImage } from "./PlaceholderImage";

/**
 * Homepage hero: a diptych. The headline is two sentences and the company is two
 * practices, so each sentence sits above the photograph that belongs to it —
 * historic work on the left (limestone), modern systems on the right (zinc).
 * One orchestrated entrance on load; nothing else moves.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pb-band pt-12 lg:pt-16">
      <Container>
        <h1
          id="hero-heading"
          className="animate-hero-in grid gap-x-10 gap-y-3 text-4xl sm:text-5xl lg:grid-cols-2 lg:text-6xl"
        >
          <span className="block">Preserving architectural heritage.</span>
          <span className="block">Advancing modern performance.</span>
        </h1>

        <div className="animate-hero-in delay-150 mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-10">
          <PlaceholderImage
            tone="limestone"
            intent="Restored or replicated double-hung wood sash in a landmarked masonry façade — natural light, warm afternoon, no people."
            className="aspect-[5/4] md:aspect-[4/5] lg:aspect-[3/2]"
          />
          <PlaceholderImage
            tone="zinc"
            intent="Floor-to-ceiling tilt-and-turn and fixed glazing in a new multifamily building — clean frame geometry, daylight, city beyond."
            className="aspect-[5/4] md:aspect-[4/5] lg:aspect-[3/2]"
          />
        </div>

        <div className="animate-hero-in delay-300 mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12">
          <p className="max-w-prose text-lg text-body lg:col-span-7">
            Warsaw Windows &amp; Preservation supplies European and American architectural window systems to
            developers, contractors and architects, and restores or replicates historic windows for landmark
            and period buildings across New York City and the Northeast.
          </p>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
            <Link href="/request-a-quote" className="btn-primary">
              Request a quote
            </Link>
            <Link href="#services" className="link-rule text-sm">
              Find the right service for your project
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
