import type { Metadata } from "next";
import Link from "next/link";
import { ArchImage, ConceptPlate } from "@/components/art/ArchImage";
import { Diptych } from "@/components/art/Diptych";
import { DutchmanDetail, MeetingRailSection } from "@/components/art/drawings";
import { DevelopmentNotice, PageIntro, SectionHead } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";

export const metadata: Metadata = {
  title: "Historic Window Restoration — Repair of Original Wood Windows",
  description:
    "Restoration of original wood windows in New York: sash repair, Dutchman repairs, epoxy stabilization where appropriate, historic glazing putty and restoration glass, hardware and weatherstripping.",
  alternates: { canonical: "/window-restoration/" },
};

/** The sequence a sash actually goes through. Numbered because it is a sequence. */
const process: { name: string; what: string }[] = [
  {
    name: "Survey",
    what: "Each window is assessed sash by sash: species and condition of the timber, state of the joints and glazing, hardware, weight pockets and cords, how the sash runs. The survey decides what is repaired, what is consolidated and whether anything needs replacing.",
  },
  {
    name: "Removal and stripping",
    what: "Sash are removed and labelled. Where paint build-up has frozen the joints, it is stripped back to sound timber with lead-safe methods.",
  },
  {
    name: "Dutchman repairs",
    what: "Where rot is localised, the decayed section is cut out cleanly and a matching piece of seasoned timber is let in, grain aligned, glued and shaped to the original profile. The repair is structural and, once painted, invisible.",
  },
  {
    name: "Epoxy stabilization, where appropriate",
    what: "Where fibre is weakened but mostly sound, a penetrating consolidant restores strength and a compatible filler rebuilds small losses. Used with judgement, alongside Dutchman repairs rather than instead of them.",
  },
  {
    name: "Joinery",
    what: "Loose mortise-and-tenon joints are re-glued and pinned; meeting rails and stiles are trued so the sash sits square in its frame.",
  },
  {
    name: "Glazing and putty",
    what: "Failed putty is raked out and panes re-bedded in linseed oil putty. Original glass is kept wherever it survives; losses are made good with restoration glass whose slight waver matches the old.",
  },
  {
    name: "Hardware",
    what: "Original locks, lifts, pulleys and hinges are cleaned, repaired and refitted. Missing pieces are matched in period-appropriate pattern and finish.",
  },
  {
    name: "Weatherstripping and rehanging",
    what: "Concealed weatherstripping is let into the sash and frame; new cords or chains and balanced weights are fitted; the sash is rehung to run as it was meant to, and sealed without changing how it looks.",
  },
];

export default function WindowRestorationPage() {
  return (
    <>
      <PageIntro
        eyebrow="Window restoration"
        title="The original window is usually worth keeping."
        standfirst="Original wood windows are made of old-growth timber and often hand-blown glass, and they can usually be returned to service. We repair and rehabilitate existing sash and frames and recommend replacement only where repair is no longer practical."
        audience="For owners of historic houses and landmark buildings, preservation architects and stewards of significant properties."
        plate={
          <Diptych>
            <ArchImage name="restoration-bench" photo="workshop-chisel" className="aspect-[4/3]" sizes="(min-width: 640px) 50vw, 100vw" priority />
            <ConceptPlate caption="sash corner with a Dutchman repair let into the rail" tone="olive" className="aspect-[4/3]">
              <DutchmanDetail />
            </ConceptPlate>
          </Diptych>
        }
      />
      <DevelopmentNotice>
        The photographs and drawings on this page illustrate the techniques; they are not records of Warsaw&rsquo;s work. Photographs of actual
        restoration, including before-and-after examples, are added only from Warsaw&rsquo;s own projects with the owner&rsquo;s permission.
      </DevelopmentNotice>

      {/* Why */}
      <section aria-labelledby="why-heading" className="py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <h2 id="why-heading" className="text-3xl lg:text-4xl">
                Restoration or replacement.
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                Restoration keeps the historic material and corrects what has failed. Replacement removes it. For a building that matters, the
                difference is permanent: the timber, the glass and the proportions that give a façade its character cannot be put back once
                they are gone.
              </p>
              <p className="mt-4 max-w-prose font-sans text-body">
                Restored windows, fitted with weatherstripping and sound glazing, perform far better than their reputation suggests, and
                interior storm panels can close much of the remaining gap where thermal or acoustic performance is a priority. Where a window
                is truly past saving, we say so and can discuss a faithful replica.
              </p>
              <p className="mt-4 max-w-prose font-sans text-sm text-mute">
                On designated landmarks, ordinary repair and maintenance such as reglazing, weatherstripping, hardware work, Dutchman repairs
                and repainting in the existing colour can generally proceed without a Landmarks permit. Replacing a sash or a whole unit
                requires one, even with an exact match. The line is specific, and we confirm what applies before any work begins.
              </p>
              <p className="mt-6">
                <Link href="/historic-replicas/#decision" className="link-rule font-sans text-sm">
                  The restoration-or-replica guide
                </Link>
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <ConceptPlate caption="section through the meeting rails of a double-hung sash" tone="limestone" className="aspect-[4/5]">
                <MeetingRailSection />
              </ConceptPlate>
            </div>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="bg-limestone py-band">
        <Container>
          <SectionHead id="process-heading" eyebrow="Process" title="What a restored sash goes through." lede="The same sequence, in the same order, on every window. The survey decides how much of it each sash needs." />
          <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {process.map((step, i) => (
              <li key={step.name} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-limestone-deep pt-5">
                <span className="font-display text-2xl text-bronze-text" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl text-charcoal">{step.name}</h3>
                  <p className="mt-2 font-sans text-sm text-body">{step.what}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* CTA */}
      <section id="assessment" aria-labelledby="assessment-heading" className="bg-olive py-band-sm text-ivory">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 id="assessment-heading" className="text-3xl text-ivory lg:text-4xl">
                Request a restoration assessment.
              </h2>
              <p className="mt-4 max-w-prose font-sans text-on-dark-mute">
                Tell us about the property, the number of windows, their condition as you see it and whether the building is landmarked, and
                attach a few photographs. We will come back with next steps.
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link href="/request-a-quote/restoration/" className="btn-on-dark-solid">
                Request an assessment
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
