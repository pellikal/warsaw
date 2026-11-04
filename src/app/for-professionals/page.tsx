import type { Metadata } from "next";
import Link from "next/link";
import { ArchImage, ConceptPlate } from "@/components/art/ArchImage";
import { Diptych } from "@/components/art/Diptych";
import { TiltTurnElevation } from "@/components/art/drawings";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { PageIntro, SectionHead } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";

export const metadata: Metadata = {
  title: "For Architects, Developers and Builders",
  description:
    "Submit window schedules and drawings, request technical documents and specification support, understand lead-time planning by project stage, and set up an ongoing procurement relationship with Warsaw Windows & Preservation.",
  alternates: { canonical: "/for-professionals/" },
};

const offers: { name: string; what: string }[] = [
  {
    name: "Pricing from your schedule",
    what: "Send the window schedule and elevations; we return a quotation organised by opening type with manufacturer lead times confirmed at the time of quotation.",
  },
  {
    name: "Specification support",
    what: "Operating styles, glazing build-ups, frame finishes and hardware chosen against the project's thermal, acoustic and code requirements, with manufacturer data to back the specification.",
  },
  {
    name: "Technical documents",
    what: "Section drawings, performance data and installation details from each manufacturer on request, so the design team is working from the same information we quote against.",
  },
  {
    name: "Samples and the showroom",
    what: "Corner samples and finish samples now; full-size units to operate once the Ridgewood showroom opens.",
  },
  {
    name: "Ongoing procurement",
    what: "Developers with several projects underway work with one point of contact who holds the history of each, so the second and third schedules move faster than the first.",
  },
];

/** When to involve us, by stage. Lead times are deliberately not quoted here; they are confirmed per quotation. */
const stages: { stage: string; what: string }[] = [
  { stage: "Concept and schematic design", what: "Operating styles, sightlines, glazing strategy and manufacturer fit. Budget ranges by opening type from a preliminary schedule." },
  { stage: "Design development", what: "Section details, performance data for the energy consultant, finish samples, a priced schedule to carry into coordination." },
  { stage: "Construction documents and bidding", what: "A bid against the final schedule with lead times confirmed in writing, installation details and submittal support." },
  { stage: "Procurement and construction", what: "Order placement, shop-drawing review, delivery sequencing to the construction schedule, and the questions that arise on site." },
];

export default function ForProfessionalsPage() {
  return (
    <>
      <PageIntro
        eyebrow="For professionals"
        title="For architects, developers and builders."
        standfirst="One place to send a window schedule, request technical documents and talk through a specification. Submissions are reviewed personally and answered with questions or a quotation, not an automated price."
        plate={
          <Diptych>
            <ArchImage name="professional-drawings" photo="specification-samples" className="aspect-[4/3]" sizes="(min-width: 640px) 50vw, 100vw" priority />
            <ConceptPlate caption="three-light European window with tilt-and-turn sashes, elevation" tone="limestone" className="aspect-[4/3]">
              <TiltTurnElevation />
            </ConceptPlate>
          </Diptych>
        }
      />

      <section aria-labelledby="offers-heading" className="py-band">
        <Container>
          <SectionHead id="offers-heading" title="What we offer." />
          <dl className="mt-10 grid gap-x-8 gap-y-8 border-t border-limestone sm:grid-cols-2 lg:grid-cols-3">
            {offers.map((o) => (
              <div key={o.name} className="pt-6">
                <dt className="font-display text-xl text-charcoal">{o.name}</dt>
                <dd className="mt-3 font-sans text-sm text-body">{o.what}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="stages-heading" className="bg-limestone py-band">
        <Container>
          <SectionHead
            id="stages-heading"
            eyebrow="Timing"
            title="When to involve us, by project stage."
            lede="Earlier is cheaper. Window decisions taken at schematic design shape the façade, the energy model and the construction schedule; taken at bidding, they are constrained by all three. Lead times are confirmed in writing with each quotation rather than published here."
          />
          <ol className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {stages.map((s, i) => (
              <li key={s.stage} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-limestone-deep pt-5">
                <span className="font-display text-2xl text-bronze-text" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl text-charcoal">{s.stage}</h3>
                  <p className="mt-2 font-sans text-sm text-body">{s.what}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10">
            <Link href="/resources/" className="link-rule font-sans text-sm">
              Technical resources and document requests
            </Link>
          </p>
        </Container>
      </section>

      <section id="window-schedule" aria-labelledby="schedule-heading" className="py-band">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="eyebrow">Upload</p>
              <h2 id="schedule-heading" className="mt-5 text-3xl lg:text-4xl">
                Submit your window schedule.
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                A schedule, elevations and a few project facts are enough to start. If drawings are not ready, opening sizes and counts will
                do, and we will ask for the rest.
              </p>
              <p className="mt-4 font-sans text-sm text-mute">
                Historic replication and restoration projects have their own forms:{" "}
                <Link href="/request-a-quote/historic-replicas/" className="link-rule">
                  historic replicas
                </Link>{" "}
                and{" "}
                <Link href="/request-a-quote/restoration/" className="link-rule">
                  restoration
                </Link>
                .
              </p>
            </div>
            <div className="border border-limestone p-6 sm:p-10 lg:col-span-8">
              <InquiryForm type="modern_windows" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
