import type { Metadata } from "next";
import Link from "next/link";
import { ArchImage, ConceptPlate } from "@/components/art/ArchImage";
import { FacadeBay, MeetingRailSection, SashElevation } from "@/components/art/drawings";
import { DevelopmentNotice, PageIntro, SectionHead } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";

export const metadata: Metadata = {
  title: "Historic Window Replicas — Custom Wood Windows for Landmark Buildings",
  description:
    "Custom full-frame historic replica wood windows, made with Cypress Windows & Doors to match original profiles, sightlines and operation for landmark and period buildings in New York. Includes a restoration-versus-replica guide.",
  alternates: { canonical: "/historic-replicas/" },
};

/** Restoration-versus-replica decision matrix. Plain criteria, no scores. */
const matrix: { question: string; restoration: string; replica: string }[] = [
  {
    question: "Condition of the timber",
    restoration: "Sound or locally decayed: Dutchman repairs and consolidation return it to service.",
    replica: "Decay through the joints, stiles or frame, beyond what repair can hold.",
  },
  {
    question: "What survives of the original",
    restoration: "Original sash, glass and hardware largely present: the material itself is the value.",
    replica: "Earlier replacements of the wrong profile, or openings with nothing original left to keep.",
  },
  {
    question: "Landmarks Preservation Commission",
    restoration: "In-kind repair and maintenance generally need no permit. Reglazing, weatherstripping, hardware, Dutchman repairs, same-colour repainting.",
    replica: "Replacing a sash or a unit needs a permit even when it matches. Approval is project-specific and reviewed against the building's historic windows.",
  },
  {
    question: "Thermal and acoustic performance",
    restoration: "Weatherstripping and sound glazing recover most of the gap; interior storms close more where targets are strict.",
    replica: "Insulated glazing within the historic sightlines, where the profile can carry it; performance figures per unit on request.",
  },
  {
    question: "Cost and time",
    restoration: "Usually the lower cost per opening; scheduled around occupancy; work can proceed in phases.",
    replica: "Fabrication lead time plus approvals; higher cost per opening; one visit to install.",
  },
  {
    question: "Our recommendation",
    restoration: "Our default wherever it is practical. We say so even when a replacement would be the larger order.",
    replica: "When repair is no longer practical, or when the existing windows are not the historic ones.",
  },
];

export default function HistoricReplicasPage() {
  return (
    <>
      <PageIntro
        eyebrow="Historic replicas"
        title="Made to the building, not to a catalogue."
        standfirst="When an original window is beyond repair, a replica made to the building's own profiles, sightlines and operation keeps the façade whole. We fabricate custom wood windows with Cypress Windows & Doors and work alongside preservation architects on landmark submissions."
        audience="For preservation architects, landmark and historic building owners, and preservation consultants."
        plate={
          <ArchImage
            name="historic-brownstone"
            alt="Brownstone façade with original arched windows"
            conceptCaption="brownstone bay with three round-arched openings, elevation"
            concept={<FacadeBay />}
            tone="olive"
            className="aspect-[16/9]"
            priority
          />
        }
      />
      <DevelopmentNotice>
        Cypress fabrication details, wood species, glazing options and photographs are published once partnership wording and photography
        rights are confirmed.
      </DevelopmentNotice>

      {/* Compatibility */}
      <section aria-labelledby="compat-heading" className="py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <h2 id="compat-heading" className="text-3xl lg:text-4xl">
                Architectural compatibility, profile by profile.
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                A faithful replica begins with measurement and documentation of what exists: the muntin profile, the depth of the sash, the
                proportion of rail to stile, the glazing rebate, the hardware, the way the window meets the masonry. From that record the new
                window is drawn, then built in premium timber with traditional joinery, finished to match, and glazed to the performance the
                project needs while keeping the historic sightlines.
              </p>
              <p className="mt-4 max-w-prose font-sans text-body">
                Full-frame replacement removes the old frame entirely and sets a new one that reproduces the original, which is usually what
                a landmark review expects when a window cannot be saved. Sash-only replacement, where the frame is sound, is sometimes the
                lighter and better answer; we say which applies.
              </p>
              <ul className="mt-8 grid gap-x-8 gap-y-3 font-sans text-sm text-body sm:grid-cols-2">
                <li className="border-t border-limestone pt-3">Muntin profiles and true or simulated divided lights</li>
                <li className="border-t border-limestone pt-3">Weights-and-chains or spring balance operation</li>
                <li className="border-t border-limestone pt-3">Sash horns, ogee and lamb&rsquo;s-tongue details</li>
                <li className="border-t border-limestone pt-3">Brickmould, subsill and exterior casing to match</li>
                <li className="border-t border-limestone pt-3">Arched, segmental and special shapes</li>
                <li className="border-t border-limestone pt-3">Paint or stain finish to a matched colour</li>
              </ul>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <ConceptPlate caption="six-over-six double-hung sash in a masonry opening, elevation" tone="limestone" className="aspect-[4/5]">
                <SashElevation />
              </ConceptPlate>
            </div>
          </div>
        </Container>
      </section>

      {/* Decision matrix */}
      <section id="decision" aria-labelledby="decision-heading" className="bg-limestone py-band">
        <Container>
          <SectionHead
            id="decision-heading"
            eyebrow="A guide"
            title="Restoration or replica?"
            lede="Six questions we ask on every historic building. Where restoration is practical, it is our recommendation, because the original material cannot be put back once it is gone."
          />
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse font-sans text-sm">
              <thead>
                <tr className="text-left">
                  <th scope="col" className="w-[22%] border-b border-limestone-deep py-3 pr-6 align-bottom font-medium text-mute">
                    Question
                  </th>
                  <th scope="col" className="w-[39%] border-b border-limestone-deep py-3 pr-6 align-bottom font-display text-xl font-normal text-charcoal">
                    Restoration
                  </th>
                  <th scope="col" className="w-[39%] border-b border-limestone-deep py-3 align-bottom font-display text-xl font-normal text-charcoal">
                    Full-frame replica
                  </th>
                </tr>
              </thead>
              <tbody>
                {matrix.map((row) => (
                  <tr key={row.question} className="align-top">
                    <th scope="row" className="border-b border-limestone-deep py-4 pr-6 text-left font-medium text-charcoal">
                      {row.question}
                    </th>
                    <td className="border-b border-limestone-deep py-4 pr-6 text-body">{row.restoration}</td>
                    <td className="border-b border-limestone-deep py-4 text-body">{row.replica}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-prose font-sans text-sm text-mute">
            Permit guidance summarises the Landmarks Preservation Commission&rsquo;s published rules and fact sheets; it is general information,
            not a determination for a specific building.
          </p>
        </Container>
      </section>

      {/* LPC */}
      <section id="lpc" aria-labelledby="lpc-heading" className="py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h2 id="lpc-heading" className="text-3xl lg:text-4xl">
                Working with the Landmarks Preservation Commission.
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                Window replacement on a designated New York City landmark or in a historic district requires a permit from the Landmarks
                Preservation Commission before work begins. Approval is project-specific: the Commission reviews the proposed window against
                the building&rsquo;s historic windows, not against a manufacturer&rsquo;s product line, so no window is &ldquo;LPC
                approved&rdquo; in general. Most applications are decided at staff level; work that does not meet the published rules goes to a
                public hearing.
              </p>
              <p className="mt-4 max-w-prose font-sans text-body">
                Preservation architects and consultants prepare these submissions. We provide the drawings, samples and documentation they
                need and build to what is approved. We are developing relationships with preservation architects across the city and are glad
                to introduce owners to them.
              </p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <ConceptPlate caption="section through the meeting rails of a double-hung sash" tone="olive" className="aspect-square">
                <MeetingRailSection />
              </ConceptPlate>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section id="inquire" aria-labelledby="inquire-heading" className="bg-olive py-band-sm text-ivory">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 id="inquire-heading" className="text-3xl text-ivory lg:text-4xl">
                Discuss a historic replication project.
              </h2>
              <p className="mt-4 max-w-prose font-sans text-on-dark-mute">
                Tell us the building, its designation if known, roughly how many windows are involved, who the architect is, and the condition
                of what is there now. Photographs and any drawings help.
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link href="/request-a-quote/historic-replicas/" className="btn-on-dark-solid">
                Request a consultation
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
