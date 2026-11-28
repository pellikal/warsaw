import Link from "next/link";
import { ArchImage, hasPicture } from "@/components/art/ArchImage";
import { Container } from "@/components/site/Container";
import { business } from "@/content/site";
import { inquiryHref } from "@/lib/inquiry-services";

/** Quiet hairline list used for the audience/theme bullets in each pathway. */
function ThemeList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="mt-6 grid gap-x-6 border-t border-limestone sm:grid-cols-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3 border-b border-limestone py-2.5 font-sans text-sm text-body">
          <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-bronze" />
          {t}
        </li>
      ))}
    </ul>
  );
}

/**
 * The two sides of the business (brief §5), each an editorial spread — photograph on one
 * side, text on the other — with its own H2 so the homepage outline reads:
 * Architectural Window Distribution / Historic Window Preservation.
 */
export function Pathways() {
  return (
    <section id="pathways" aria-label="What we do" className="py-band">
      <Container>
        <p className="max-w-measure font-sans text-lg text-body">
          One company, two practices. New buildings need engineered window systems chosen against a schedule, a budget and the code. Historic
          buildings need their windows understood before anything is replaced.
        </p>

        {/* Architectural window distribution */}
        <article id="architectural-distribution" className="mt-14 grid scroll-mt-24 gap-10 border-t border-limestone pt-12 lg:mt-16 lg:grid-cols-12 lg:gap-8 lg:pt-16" aria-labelledby="distribution-heading" data-section="home-distribution">
          <div className="lg:col-span-6 lg:self-center xl:col-span-7">
            <ArchImage name="home-distribution" photo="loft-windows" className="aspect-[4/3]" sizes="(min-width: 1280px) 56vw, (min-width: 1024px) 50vw, 100vw" />
          </div>
          <div className="lg:col-span-6 lg:pl-6 xl:col-span-5">
            <p className="eyebrow">For developers, builders and architects</p>
            <h2 id="distribution-heading" className="mt-5 text-3xl lg:text-4xl">
              Architectural window distribution
            </h2>
            <p className="mt-5 max-w-prose font-sans text-body">
              Premium European windows from Oknoplast for commercial developments, multifamily and high-rise buildings: tilt-and-turn and modern
              architectural window systems, selected with the design team and quoted to the project.
            </p>
            <ThemeList
              label="Architectural window distribution covers"
              items={["European tilt-and-turn windows", "Modern architectural window systems", "Commercial developments", "Multifamily and high-rise buildings", "Condominiums and hospitality projects", "Architects, developers, builders and contractors"]}
            />
            <dl className="mt-8 divide-y divide-limestone border-y border-limestone">
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-display text-xl text-charcoal">Oknoplast</dt>
                <dd className="font-sans text-sm text-mute">A premium European manufacturer of tilt-and-turn windows and architectural window systems.</dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-display text-xl text-charcoal">Coordination</dt>
                <dd className="font-sans text-sm text-mute">Product selection, commercial quotations and manufacturer information, worked out with architects and builders.</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="/modern-windows/" className="btn-secondary whitespace-nowrap">
                Modern windows
              </Link>
              <Link href={inquiryHref("modern-windows")} className="link-rule font-sans text-sm" data-track="quote_cta" data-track-label="home-distribution">
                Request a commercial quote
              </Link>
            </div>
          </div>
        </article>

        {/* Historic window preservation */}
        <article id="historic-preservation" className="mt-16 grid scroll-mt-24 gap-10 border-t border-limestone pt-12 lg:mt-20 lg:grid-cols-12 lg:gap-8 lg:pt-16" aria-labelledby="preservation-heading" data-section="home-preservation">
          <div className="order-2 lg:order-1 lg:col-span-6 lg:pr-6 xl:col-span-5">
            <p className="eyebrow">For historic properties and preservation professionals</p>
            <h2 id="preservation-heading" className="mt-5 text-3xl lg:text-4xl">
              Historic window preservation
            </h2>
            <p className="mt-5 max-w-prose font-sans text-body">
              For brownstones, pre-war buildings and designated landmarks: restoration of original wood windows, and historic wood window replicas
              where replication is the right course — decided after a professional assessment of the windows themselves.
            </p>
            <ThemeList
              label="Historic window preservation covers"
              items={["Historic wood window replicas", "Mahogany windows", "Historic window restoration", "Wood window repairs", "Architectural preservation", "Landmark and preservation-sensitive buildings"]}
            />
            <dl className="mt-8 divide-y divide-limestone border-y border-limestone">
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-display text-xl text-charcoal">Restoration</dt>
                <dd className="font-sans text-sm text-mute">Repair of original sash and frames: Dutchman repairs, epoxy stabilization, jamb and sill repairs, and wood carpentry.</dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-display text-xl text-charcoal">Replicas</dt>
                <dd className="font-sans text-sm text-mute">Historic wood windows from Cypress, including mahogany, detailed with the architect to the character of the original windows.</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/window-restoration/" className="btn-secondary whitespace-nowrap">
                Historic window restoration
              </Link>
              <Link href="/historic-replicas/" className="link-rule font-sans text-sm">
                Historic window replicas
              </Link>
              <Link href={inquiryHref("window-restoration")} className="link-rule font-sans text-sm" data-track="quote_cta" data-track-label="home-preservation">
                Request an assessment
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-6 lg:self-center xl:col-span-7">
            <ArchImage name="home-preservation" photo="wood-sash-detail" className="aspect-[4/3]" sizes="(min-width: 1280px) 56vw, (min-width: 1024px) 50vw, 100vw" />
          </div>
        </article>
      </Container>
    </section>
  );
}

/**
 * Editorial introduction: the company's stance, in its own voice. The photograph column
 * appears once the "home-approach" slot has a photograph; until then the text runs wider.
 */
export function Introduction() {
  const photo = hasPicture({ name: "home-approach" });
  return (
    <section aria-labelledby="intro-heading" className="bg-limestone py-band">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className={photo ? "lg:col-span-7" : "lg:col-span-10"}>
            <p className="eyebrow">Our approach</p>
            <h2 id="intro-heading" className="mt-5 text-3xl lg:text-4xl">
              Precision for new buildings. Patience for old ones.
            </h2>
            <div className="mt-8 columns-1 gap-10 font-sans text-body md:columns-2">
              <p>
                New buildings deserve window systems chosen for the loads, the code and the schedule they will actually face, and a quotation
                organized the way the architect&rsquo;s window schedule is organized. Old buildings deserve something different: an assessment
                before a recommendation, repair where the original can be kept, and a replica that respects the original design where it
                cannot.
              </p>
              <p className="mt-5">
                Warsaw rebuilt its Old Town after the war from paintings and measured drawings, window by window. We take that as the standard on
                a historic façade. On a new building it translates into something plainer: careful selection, clear information, and no claim we
                cannot support.
              </p>
            </div>
            <p className="mt-8">
              <Link href="/our-approach/" className="link-rule font-sans text-sm">
                How we work
              </Link>
            </p>
          </div>
          {photo && (
            <div className="lg:col-span-4 lg:col-start-9">
              <ArchImage name="home-approach" className="aspect-[3/4]" sizes="(min-width: 1024px) 30vw, 100vw" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/** The professional band: one sentence, one action, on olive. */
export function BidBand() {
  return (
    <section aria-labelledby="bid-heading" className="bg-olive py-band-sm text-ivory" data-section="home-professionals">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-8">
            <h2 id="bid-heading" className="text-3xl text-ivory lg:text-4xl">
              Windows for architects, developers and builders.
            </h2>
            <p className="mt-4 max-w-prose font-sans text-on-dark-mute">
              Product selection, commercial window quotations and manufacturer information for your project. If you have architectural drawings or a
              window schedule, mention them in your inquiry and we will arrange how to receive them.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <Link href={inquiryHref("professional")} className="btn-on-dark-solid" data-track="quote_cta" data-track-label="home-professionals">
              Start a professional inquiry
            </Link>
            <Link href="/for-professionals/" className="link-on-dark font-sans text-sm">
              How we work with professionals
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Materials and craft: photographs captioned as techniques (never as a project or a product).
 * Two photographs side by side; a third, the Dutchman repair, joins them once the
 * "home-craft-dutchman" slot has a photograph.
 */
export function CraftDetails() {
  const dutchman = hasPicture({ name: "home-craft-dutchman" });
  return (
    <section aria-labelledby="craft-heading" className="py-band">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="craft-heading" className="text-3xl lg:col-span-5 lg:text-4xl">
            The window details that decide how long a window lasts.
          </h2>
          <p className="max-w-prose font-sans text-body lg:col-span-6 lg:col-start-7">
            Joinery that stays square. Hardware that pulls a sash tight to its seals. Decayed wood cut out and replaced with matching timber rather
            than filled and painted over.
          </p>
        </div>
        <div className={`mt-12 grid gap-8 lg:grid-cols-12 lg:gap-8 ${dutchman ? "" : "md:grid-cols-2"}`}>
          <figure className={dutchman ? "lg:col-span-7" : "lg:col-span-6"}>
            <ArchImage
              name="home-craft-joinery"
              photo="mortise-tenon-joint"
              className="aspect-[4/3]"
              sizes={dutchman ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
            />
            <figcaption className="mt-3 font-sans text-sm text-mute">Pegged mortise-and-tenon joinery: a sash is only as true as its corners.</figcaption>
          </figure>
          <div className={dutchman ? "grid gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1" : "lg:col-span-6"}>
            <figure>
              <ArchImage
                name="home-craft-hardware"
                photo="multipoint-hardware"
                className="aspect-[4/3]"
                sizes={dutchman ? "(min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
              />
              <figcaption className="mt-3 font-sans text-sm text-mute">Multipoint locking hardware along the edge of a tilt-and-turn sash.</figcaption>
            </figure>
            {dutchman && (
              <figure>
                <ArchImage name="home-craft-dutchman" className="aspect-[4/3]" sizes="(min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw" />
                <figcaption className="mt-3 font-sans text-sm text-mute">A Dutchman repair let into a sash rail, grain aligned with the original.</figcaption>
              </figure>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Closing contact section: the inquiry form and the phone. */
export function ContactClose() {
  return (
    <section aria-labelledby="contact-heading" className="py-band" data-section="home-contact">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h2 id="contact-heading" className="text-3xl lg:text-4xl">
              Request a quote or an assessment.
            </h2>
            <p className="mt-6 max-w-prose font-sans text-body">
              Tell us about the building and the windows — new construction, a renovation, or original windows that need attention — and we will be
              in touch to discuss the next step.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:col-start-8 lg:items-end lg:pt-3">
            <Link href={inquiryHref()} className="btn-primary" data-track="quote_cta" data-track-label="home-contact">
              Send an inquiry
            </Link>
            <p className="font-sans text-sm text-mute lg:text-right">
              Or call{" "}
              <a href={business.phone.href} className="link-rule whitespace-nowrap text-charcoal" data-track-label="home-contact">
                {business.phone.display}
              </a>
              , {business.hours}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
