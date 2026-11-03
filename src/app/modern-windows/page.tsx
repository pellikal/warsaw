import type { Metadata } from "next";
import Link from "next/link";
import { ArchImage, ConceptPlate } from "@/components/art/ArchImage";
import { GlazingSection, SashElevation, TiltTurnElevation } from "@/components/art/drawings";
import { DevelopmentNotice, PageIntro, SectionHead } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";

export const metadata: Metadata = {
  title: "Modern Architectural Windows — Oknoplast and Aurora",
  description:
    "European tilt-and-turn, fixed and lift-slide window systems from Oknoplast, and American-made uPVC windows from Aurora, supplied to developers, contractors and architects in New York.",
  alternates: { canonical: "/modern-windows/" },
};

/**
 * Product categories as published on each manufacturer's own site (research-notes/01).
 * No performance figures are shown: none have been authorised with NFRC references.
 */
const oknoplastLines = [
  { name: "uPVC tilt-and-turn windows", note: "PAVA and PIXEL systems; double or triple glazing." },
  { name: "Aluminium windows", note: "MIRU EVO, thermally broken; fixed, tilt-and-turn and storefront formats." },
  { name: "Sliding and lift-slide doors", note: "COMPACT (sliding) and HORIZON (lift-slide) patio systems; Aluview aluminium range." },
  { name: "Entrance doors", note: "uPVC and aluminium front doors to match the window systems." },
];

const auroraLines = [
  { name: "Tilt-and-turn windows", note: "uPVC on German-engineered profile systems." },
  { name: "Double-hung and picture windows", note: "Conventional American formats; egress and hopper variants." },
  { name: "Sliding, bay and bow windows", note: "With custom shapes available for arched and round openings." },
  { name: "Doors", note: "Tilt-and-turn, French, sliding and multi-slide patio doors." },
];

export default function ModernWindowsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Modern windows"
        title="Engineered systems for buildings being made."
        standfirst="Oknoplast systems from Europe and Aurora systems from the United States, supplied and specified for new multifamily and commercial buildings and for large renovations. Priced from your window schedule, not from a price list."
        audience="For developers, general contractors, architects and multifamily owners."
        plate={
          <ArchImage
            name="modern-architecture"
            alt="Contemporary building with floor-to-ceiling glazing"
            conceptCaption="three-light European window with tilt-and-turn sashes, elevation"
            concept={<TiltTurnElevation />}
            tone="olive"
            className="aspect-[16/9]"
            priority
          />
        }
      />
      <DevelopmentNotice>
        Performance specifications (U-factor, SHGC, STC/OITC), lead times and finish ranges are published only once each manufacturer
        confirms the figures with NFRC references and the lines Warsaw may supply. Until then they are available on request.
      </DevelopmentNotice>

      {/* Fit */}
      <section aria-labelledby="fit-heading" className="py-band">
        <Container>
          <SectionHead
            id="fit-heading"
            title="Which system for which project."
            lede="Both manufacturers make good windows. The choice is about the project: its scale, its programme, its supply chain and what the façade is asking for."
          />
          <div className="mt-12 grid gap-px overflow-hidden border border-limestone bg-limestone lg:grid-cols-2">
            <div className="bg-ivory p-8 lg:p-10">
              <h3 className="font-display text-2xl">Commercial and multifamily</h3>
              <p className="mt-4 font-sans text-sm text-body">
                Dozens to hundreds of openings, repeated types, energy and acoustic targets written into the specification, procurement on a
                construction schedule. European systems with narrow sightlines and large fixed lights tend to suit this work; a domestic
                line can be the right answer where supply-chain length or local servicing weighs more.
              </p>
            </div>
            <div className="bg-ivory p-8 lg:p-10">
              <h3 className="font-display text-2xl">Residential and smaller renovation</h3>
              <p className="mt-4 font-sans text-sm text-body">
                A townhouse, a single building, a conversion. Familiar operating styles, matching an existing appearance, and a shorter lead
                time often matter more than scale economics. Either manufacturer can serve; we say which, and why, against the drawings.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Oknoplast */}
      <section id="oknoplast" aria-labelledby="oknoplast-heading" className="bg-limestone py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <p className="eyebrow">Manufactured in Poland</p>
              <h2 id="oknoplast-heading" className="mt-5 text-3xl lg:text-4xl">
                Oknoplast
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                Oknoplast builds uPVC and aluminium window and door systems to European norms, with tilt-and-turn operation, double or triple
                insulated glazing, multipoint locking and a wide range of colours and finishes. For New York projects the appeal is
                architectural flexibility at scale: large fixed lights, narrow sightlines, inward-opening sash that is simple to clean from
                inside, and thermal performance that supports energy targets.
              </p>
              <p className="mt-4 max-w-prose font-sans text-body">
                Imported European systems can represent attractive value against domestic premium brands on large schedules. We quote from
                your schedule so the comparison is made on the real project, not on list prices.
              </p>
              <h3 className="mt-10 font-sans text-xs font-medium uppercase tracking-label text-bronze-text">Product categories, as published by Oknoplast</h3>
              <dl className="mt-4 divide-y divide-limestone-deep border-y border-limestone-deep">
                {oknoplastLines.map((l) => (
                  <div key={l.name} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]">
                    <dt className="font-sans text-sm font-medium text-charcoal">{l.name}</dt>
                    <dd className="font-sans text-sm text-mute">{l.note}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link href="/request-a-quote/modern-windows/" className="btn-primary">
                  Request a commercial bid
                </Link>
                <Link href="/resources/#request" className="link-rule font-sans text-sm">
                  Request technical documents
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <ArchImage
                name="modern-glazing-detail"
                alt="Manufacturer-approved photograph of an Oknoplast window detail"
                conceptCaption="section through a triple-glazed unit in a thermally broken frame"
                concept={<GlazingSection />}
                tone="olive"
                className="aspect-[4/5]"
                width={1200}
                height={1500}
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Aurora */}
      <section id="aurora" aria-labelledby="aurora-heading" className="py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <ConceptPlate caption="double-hung sash in a conventional American format, elevation" tone="limestone" className="aspect-[4/5]">
                <SashElevation />
              </ConceptPlate>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
              <p className="eyebrow">Fabricated in the United States</p>
              <h2 id="aurora-heading" className="mt-5 text-3xl lg:text-4xl">
                Aurora Doors &amp; Windows
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                Aurora offers a domestic route to the same project: uPVC tilt-and-turn, double-hung, picture, sliding, hopper and egress
                windows fabricated in Illinois on German-engineered profile systems, with NFRC-rated glazing options. It suits projects where
                a shorter supply chain, a conventional double-hung appearance or domestic production is a priority, and it lets a developer
                specify both manufacturers across a portfolio with one supplier relationship.
              </p>
              <h3 className="mt-10 font-sans text-xs font-medium uppercase tracking-label text-bronze-text">Product categories, as published by Aurora</h3>
              <dl className="mt-4 divide-y divide-limestone border-y border-limestone">
                {auroraLines.map((l) => (
                  <div key={l.name} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]">
                    <dt className="font-sans text-sm font-medium text-charcoal">{l.name}</dt>
                    <dd className="font-sans text-sm text-mute">{l.note}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8">
                <Link href="/for-professionals/" className="link-rule font-sans text-sm">
                  How we support specification and procurement
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Energy law */}
      <section aria-labelledby="ll97-heading" className="border-t border-limestone py-band">
        <Container width="prose">
          <h2 id="ll97-heading" className="text-3xl">
            Windows and New York&rsquo;s energy laws.
          </h2>
          <p className="mt-6 font-sans text-body">
            Local Law 97 sets carbon emissions limits for most buildings over 25,000 square feet, assessed building-wide from reported energy
            use. High-performance windows reduce heating and cooling loads and are often part of a compliance plan, but window selection
            alone does not establish compliance. We provide manufacturer performance data for your energy consultant and design team; the
            compliance picture belongs to the whole building.
          </p>
          <p className="mt-4 font-sans text-body">
            Replacement windows in New York City must also meet the New York City Energy Conservation Code, with performance shown on NFRC
            ratings rather than European test values. We confirm the applicable fenestration requirements for each project with the design
            team.
          </p>
          <p className="mt-4 font-sans text-sm text-mute">
            On designated landmarks and in historic districts, the Landmarks Preservation Commission&rsquo;s rules govern what may be
            installed on visible façades, and vinyl or uPVC frames are not permitted there. For those buildings we start with the historic
            replica and restoration services.
          </p>
        </Container>
      </section>
    </>
  );
}
