import Link from "next/link";
import { ArchImage, ConceptPlate } from "@/components/art/ArchImage";
import { DutchmanDetail, FacadeBay, GlazingSection, MeetingRailSection, SashElevation, TiltTurnElevation } from "@/components/art/drawings";
import { Container } from "@/components/site/Container";
import { site, territories } from "@/content/site";

/**
 * Two audience pathways. Each is an editorial spread — plate on one side, text and
 * the divisions it contains on the other — so all three services are reachable from
 * the first screen after the hero without a three-card grid.
 */
export function Pathways() {
  return (
    <section id="pathways" aria-labelledby="pathways-heading" className="py-band">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="pathways-heading" className="text-3xl lg:col-span-5 lg:text-4xl">
            Two ways in, depending on the building.
          </h2>
          <p className="max-w-prose font-sans text-body lg:col-span-6 lg:col-start-7">
            A building being made needs engineered systems chosen against a schedule and a code. A building worth keeping needs its windows
            understood before anything is replaced. Start on the side that describes yours.
          </p>
        </div>

        {/* Pathway A — modern */}
        <article className="mt-16 grid gap-10 border-t border-limestone pt-12 lg:mt-20 lg:grid-cols-12 lg:gap-8 lg:pt-16" aria-labelledby="pathway-modern">
          <div className="lg:col-span-7">
            <ArchImage
              name="modern-architecture"
              alt="Contemporary multifamily façade with large glazed openings"
              conceptCaption="three-light European window with tilt-and-turn sashes, elevation"
              concept={<TiltTurnElevation />}
              tone="limestone"
              className="aspect-[4/3]"
              width={1600}
              height={1200}
              sizes="(min-width: 1024px) 56vw, 100vw"
            />
          </div>
          <div className="lg:col-span-5 lg:pl-6">
            <p className="eyebrow">Pathway one</p>
            <h3 id="pathway-modern" className="mt-5 text-3xl">
              Modern commercial &amp; European systems
            </h3>
            <p className="mt-5 max-w-prose font-sans text-body">
              For multifamily, commercial and large residential projects: tilt-and-turn, fixed and lift-slide systems priced from your window
              schedule, with glazing and finishes specified to the energy, acoustic and code requirements of the design.
            </p>
            <dl className="mt-8 divide-y divide-limestone border-y border-limestone">
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-display text-xl text-charcoal">Oknoplast</dt>
                <dd className="font-sans text-sm text-mute">European uPVC and aluminium systems, manufactured in Poland, for projects that want large openings and narrow sightlines at scale.</dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-display text-xl text-charcoal">Aurora</dt>
                <dd className="font-sans text-sm text-mute">A domestic option fabricated in the United States, in familiar American formats, where a shorter supply chain or local servicing matters.</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="/modern-windows/" className="btn-secondary">
                Modern windows
              </Link>
              <Link href="/request-a-quote/modern-windows/" className="link-rule font-sans text-sm">
                Upload a window schedule
              </Link>
            </div>
          </div>
        </article>

        {/* Pathway B — historic */}
        <article className="mt-16 grid gap-10 border-t border-limestone pt-12 lg:mt-20 lg:grid-cols-12 lg:gap-8 lg:pt-16" aria-labelledby="pathway-historic">
          <div className="order-2 lg:order-1 lg:col-span-5 lg:pr-6">
            <p className="eyebrow">Pathway two</p>
            <h3 id="pathway-historic" className="mt-5 text-3xl">
              Historic preservation &amp; landmark replicas
            </h3>
            <p className="mt-5 max-w-prose font-sans text-body">
              For brownstones, pre-war apartment buildings and designated landmarks: the original windows surveyed first, repaired where they
              can be, and replicated to the building&rsquo;s own profiles only where repair is no longer practical.
            </p>
            <dl className="mt-8 divide-y divide-limestone border-y border-limestone">
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-display text-xl text-charcoal">Replicas</dt>
                <dd className="font-sans text-sm text-mute">Full-frame wood replicas fabricated with Cypress Windows &amp; Doors to match muntin profiles, sightlines and operation.</dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-display text-xl text-charcoal">Restoration</dt>
                <dd className="font-sans text-sm text-mute">Sash rehabilitation by Warsaw: Dutchman repairs, epoxy consolidation, linseed putty, restoration glass, hardware and weatherstripping.</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="/historic-replicas/" className="btn-secondary">
                Historic replicas
              </Link>
              <Link href="/window-restoration/" className="link-rule font-sans text-sm">
                Window restoration
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <ArchImage
              name="historic-brownstone"
              alt="Brownstone façade with original arched windows"
              conceptCaption="brownstone bay with three round-arched openings, elevation"
              concept={<FacadeBay />}
              tone="olive"
              className="aspect-[4/3]"
              width={1600}
              height={1200}
              sizes="(min-width: 1024px) 56vw, 100vw"
            />
          </div>
        </article>
      </Container>
    </section>
  );
}

/** Editorial introduction: what the company believes about windows, in its own words. */
export function Introduction() {
  return (
    <section aria-labelledby="intro-heading" className="bg-limestone py-band">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="eyebrow">Warsaw Windows &amp; Preservation</p>
            <h2 id="intro-heading" className="mt-5 text-3xl lg:text-4xl">
              A window company that takes both sides of the question seriously.
            </h2>
            <div className="mt-8 columns-1 gap-10 font-sans text-body md:columns-2">
              <p>
                Most window companies sell one answer. We hold two. New buildings deserve systems engineered for the loads, the code and the
                schedule they will actually face: tested units, confirmed lead times, a quotation organised the way an architect&rsquo;s
                window schedule is organised. Old buildings deserve something different: a survey before a sales pitch, a Dutchman before a
                replacement, and a replica that reproduces the original sightlines only when the original is truly past saving.
              </p>
              <p className="mt-5">
                Warsaw rebuilt its Old Town after the war from paintings and measured drawings, window by window. We take that as the
                standard on a landmark façade. On a new multifamily building it translates into something plainer: precision, and no claim
                we cannot show on a datasheet.
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ConceptPlate caption="six-over-six double-hung sash in a masonry opening, elevation" tone="olive" className="aspect-[3/4]">
              <SashElevation />
            </ConceptPlate>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** The professional CTA band: one sentence, one action, on olive. */
export function BidBand() {
  return (
    <section aria-labelledby="bid-heading" className="bg-olive py-band-sm text-ivory">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-8">
            <h2 id="bid-heading" className="text-3xl text-ivory lg:text-4xl">
              Have a window schedule or drawings?
            </h2>
            <p className="mt-4 max-w-prose font-sans text-on-dark-mute">
              Send the schedule and elevations as PDF, DWG or Excel. We return a quotation by opening type, with manufacturer lead times
              confirmed at the time of quotation and the questions that need answering before an order is placed.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <Link href="/request-a-quote/modern-windows/" className="btn-on-dark-solid">
              Upload a window schedule
            </Link>
            <Link href="/for-professionals/" className="link-on-dark font-sans text-sm">
              What we offer architects and developers
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Materials and craft, as drawings until photography arrives. An asymmetric trio, not three cards. */
export function CraftDetails() {
  return (
    <section aria-labelledby="craft-heading" className="py-band">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="craft-heading" className="text-3xl lg:col-span-5 lg:text-4xl">
            The details that decide whether a window lasts.
          </h2>
          <p className="max-w-prose font-sans text-body lg:col-span-6 lg:col-start-7">
            A meeting rail that seals without changing its profile. A glazing unit whose spacer does not sweat. A rotted corner cut out and
            let in with matching timber rather than filled and painted. These are the places we look first.
          </p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-8">
          <figure className="lg:col-span-7">
            <ArchImage
              name="restoration-detail"
              alt="Hands bedding a pane of glass in linseed putty on a restored sash"
              conceptCaption="section through the meeting rails of a double-hung sash"
              concept={<MeetingRailSection />}
              tone="limestone"
              className="aspect-[4/3]"
              width={1600}
              height={1200}
              sizes="(min-width: 1024px) 56vw, 100vw"
            />
            <figcaption className="mt-3 font-sans text-sm text-mute">Meeting rail, parting bead and putty bevel. The weatherstrip sits in a channel the eye never sees.</figcaption>
          </figure>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <figure>
              <ArchImage
                name="modern-glazing-detail"
                alt="Corner section of a triple-glazed window unit"
                conceptCaption="section through a triple-glazed unit in a thermally broken frame"
                concept={<GlazingSection />}
                tone="olive"
                className="aspect-[4/3]"
                width={1200}
                height={900}
                sizes="(min-width: 1024px) 36vw, 100vw"
              />
              <figcaption className="mt-3 font-sans text-sm text-mute">Three panes, two cavities, a thermal break in the frame: where the performance figures come from.</figcaption>
            </figure>
            <figure>
              <ConceptPlate caption="sash corner with a Dutchman repair let into the rail" tone="limestone" className="aspect-[4/3]">
                <DutchmanDetail />
              </ConceptPlate>
              <figcaption className="mt-3 font-sans text-sm text-mute">A Dutchman: the decayed corner removed cleanly and replaced with seasoned timber, grain aligned.</figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Showroom announcement: coming soon, no date or address. */
export function ShowroomNotice() {
  return (
    <section aria-labelledby="showroom-heading" className="bg-limestone py-band">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="eyebrow">Coming soon</p>
            <h2 id="showroom-heading" className="mt-5 text-3xl lg:text-4xl">
              New York showroom — {site.showroom.neighborhood}.
            </h2>
            <p className="mt-6 max-w-prose font-sans text-body">
              {site.showroom.note} It will hold full-size Oknoplast and Aurora units alongside Cypress replica sash and a restored original
              window, so architects and owners can compare operation, profiles and glazing in person. Private appointments and
              presentations for practices will follow once it opens.
            </p>
            <p className="mt-8">
              <Link href="/showroom/" className="link-rule font-sans text-sm">
                About the showroom
              </Link>
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h3 className="font-sans text-xs font-medium uppercase tracking-label text-bronze-text">Where we work</h3>
            <ul className="mt-5 columns-2 gap-8 font-sans text-sm text-body">
              {territories.map((t) => (
                <li key={t} className="py-1">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Closing contact section: two routes in, nothing invented. */
export function ContactClose() {
  return (
    <section aria-labelledby="contact-heading" className="py-band">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h2 id="contact-heading" className="text-3xl lg:text-4xl">
              Start a conversation.
            </h2>
            <p className="mt-6 max-w-prose font-sans text-body">
              A question, an introduction, or a project that is not yet a schedule: send a short message and we will point you the right way.
              Quotations and assessments have their own forms so we can respond properly the first time.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:col-start-8 lg:items-end lg:pt-3">
            <Link href="/contact/" className="btn-primary">
              Send a message
            </Link>
            <Link href="/request-a-quote/" className="link-rule font-sans text-sm">
              Request a quote
            </Link>
            {(site.contact.email || site.contact.phone) && (
              <p className="font-sans text-sm text-mute">
                {site.contact.email} {site.contact.phone}
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
