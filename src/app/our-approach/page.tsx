import type { Metadata } from "next";
import Link from "next/link";
import { ArchImage } from "@/components/art/ArchImage";
import { HeroComposition } from "@/components/art/drawings";
import { Photo } from "@/components/art/ArchImage";
import { DevelopmentNotice, PageIntro, SectionHead } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { partners } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How Warsaw Windows & Preservation works: survey before proposal, specification against the real project, a small network of manufacturers chosen for the work, and a preference for preserving original windows where practical.",
  alternates: { canonical: "/our-approach/" },
};

/** The business process as it actually runs. Numbered because it is a sequence. */
const steps: { name: string; what: string }[] = [
  { name: "Understand the building", what: "A schedule and drawings for a new building; a window-by-window survey for an old one. We do not price what we have not understood." },
  { name: "Recommend, in writing", what: "Which manufacturer and system, or repair versus replica, with the reasons. Where the honest answer is the smaller job, that is the answer we give." },
  { name: "Specify and document", what: "Operating styles, glazing, finishes and hardware against the thermal, acoustic and code requirements; drawings and samples for the design team or the preservation architect." },
  { name: "Quote by opening type", what: "A quotation organised the way the schedule is organised, with manufacturer lead times confirmed at the time of quotation." },
  { name: "Deliver and stay reachable", what: "Order, shop-drawing review and delivery sequencing for new systems; bench and site work for restoration; one point of contact throughout, and for the next project." },
];

export default function OurApproachPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our approach"
        title="Survey first. Then recommend. Then build."
        standfirst="A window company that takes both sides of the question seriously: engineered systems for buildings that are being made, and the preservation of windows in buildings that were made long ago. The process is the same in spirit for both: understand before proposing."
        plate={
          <ArchImage
            name="window-joinery"
            alt="Detail of wood window joinery"
            conceptCaption="a historic six-over-six sash and a modern three-light system on one sheet"
            concept={<HeroComposition />}
            tone="olive"
            className="aspect-[16/9] lg:aspect-[21/9]"
            priority
          />
        }
      />
      <DevelopmentNotice>
        Company history, people, credentials and experience are published only as supplied and approved by Warsaw. Nothing on this page is
        invented; the process and philosophy below are the framework for the client&rsquo;s own material.
      </DevelopmentNotice>

      <section aria-labelledby="process-heading" className="py-band">
        <Container>
          <SectionHead id="process-heading" eyebrow="Process" title="How a project runs." />
          <ol className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.name} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-limestone pt-5">
                <span className="font-display text-2xl text-bronze-text" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl text-charcoal">{s.name}</h3>
                  <p className="mt-2 font-sans text-sm text-body">{s.what}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="philosophy-heading" className="bg-limestone py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="eyebrow">Philosophy</p>
              <h2 id="philosophy-heading" className="mt-5 text-3xl lg:text-4xl">
                Two practices, one standard.
              </h2>
              <div className="mt-10 grid grid-cols-2 gap-4">
                <figure>
                  <Photo id="wood-corner-sample" className="aspect-square" sizes="(min-width: 1024px) 20vw, 50vw" />
                  <figcaption className="mt-2 font-sans text-xs text-mute">Timber: profile, rebate, hinge.</figcaption>
                </figure>
                <figure>
                  <Photo id="profile-section" className="aspect-square" sizes="(min-width: 1024px) 20vw, 50vw" />
                  <figcaption className="mt-2 font-sans text-xs text-mute">Modern frame: chambers, seals, insulated glass.</figcaption>
                </figure>
              </div>
            </div>
            <div className="font-sans text-body lg:col-span-6 lg:col-start-7">
              <p>
                On a new building, the standard is precision: tested units, confirmed figures, a schedule met. On an old one, it is restraint:
                the original window repaired where it can be, replicated to its own profiles only where it cannot, and never replaced
                casually. On designated buildings we work alongside preservation architects who handle submissions to the Landmarks
                Preservation Commission; approvals are specific to each project and we describe them that way.
              </p>
              <p className="mt-5">
                We make no claim we cannot show on a datasheet, a drawing or a permit. Where a figure has not been verified, it is not on this
                site.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="partners-heading" className="py-band">
        <Container>
          <SectionHead
            id="partners-heading"
            title="A small network, chosen for the work."
            lede="Rather than a catalogue of brands, we work with a few manufacturers whose products we know well enough to specify with confidence."
          />
          <ul className="mt-10 divide-y divide-limestone border-y border-limestone">
            {partners.map((p) => (
              <li key={p.name} className="grid gap-2 py-5 sm:grid-cols-[16rem_1fr_auto] sm:items-baseline sm:gap-6">
                <span className="font-display text-xl text-charcoal">{p.name}</span>
                <span className="font-sans text-sm text-body">
                  {p.role}. <span className="text-mute">{p.origin}.</span>
                </span>
                <a href={p.url} rel="noopener noreferrer" target="_blank" className="link-rule font-sans text-sm">
                  Manufacturer site<span className="sr-only"> for {p.name} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-12">
            <Link href="/contact/" className="btn-primary">
              Start a conversation
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
