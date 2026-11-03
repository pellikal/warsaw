import type { Metadata } from "next";
import Link from "next/link";
import { Band } from "@/components/editorial/Band";
import { DevelopmentNotice, PageIntro } from "@/components/editorial/PageIntro";
import { PlaceholderImage } from "@/components/editorial/PlaceholderImage";
import { Container } from "@/components/site/Container";

export const metadata: Metadata = {
  title: "Historic Window Restoration — Repair of Original Wood Windows",
  description:
    "Restoration of original wood windows in New York: Dutchman repairs, epoxy consolidation, historic glazing putty, restoration glass, sash rehabilitation, hardware restoration and weatherstripping.",
  alternates: { canonical: "/window-restoration/" },
};

const techniques: { name: string; what: string }[] = [
  {
    name: "Assessment",
    what: "Each window is surveyed sash by sash: species and condition of the timber, state of the joints and glazing, hardware, weight pockets and cords, how the sash runs. The survey decides what is repaired, what is consolidated and whether anything needs replacing.",
  },
  {
    name: "Dutchman repairs",
    what: "Where rot is localised, the decayed section is cut out cleanly and a matching piece of seasoned timber is let in, grain aligned, glued and shaped to the original profile. The repair is structural and, once painted, invisible.",
  },
  {
    name: "Epoxy consolidation",
    what: "Where fibre is weakened but mostly sound, a penetrating consolidant restores strength and a compatible filler rebuilds small losses. Used with judgement, alongside Dutchman repairs rather than instead of them.",
  },
  {
    name: "Glazing and putty",
    what: "Loose or failed putty is raked out and panes re-bedded in linseed oil putty. Original glass is kept wherever it survives; losses are made good with restoration glass whose slight waver matches the old.",
  },
  {
    name: "Sash rehabilitation",
    what: "Sash are removed, stripped where paint build-up has frozen the joints, re-glued and pinned, and rehung with new cords or chains and balanced weights so they run as they were meant to.",
  },
  {
    name: "Hardware",
    what: "Original locks, lifts, pulleys and hinges are cleaned, repaired and refitted. Missing pieces are matched in period-appropriate pattern and finish.",
  },
  {
    name: "Weatherstripping and air sealing",
    what: "Concealed weatherstripping in the sash and frame cuts air leakage substantially without changing the appearance, and is one of the most effective improvements a historic window can receive.",
  },
];

export default function WindowRestorationPage() {
  return (
    <>
      <PageIntro
        title="Restoration of original windows."
        standfirst="Original wood windows are made of old-growth timber and often hand-blown glass, and they can usually be returned to service. We repair and rehabilitate existing sash and frames and recommend replacement only where repair is no longer practical."
        audience="For owners of historic houses and landmark buildings, preservation architects and stewards of significant properties."
      />
      <DevelopmentNotice>
        Photographs of restoration work and the assessment request form are added in Stage 5. Technique
        descriptions below are drafted for editorial review.
      </DevelopmentNotice>

      <Band tone="limestone" labelledBy="why-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <PlaceholderImage
                tone="limestone"
                intent="Restored sash being rehung in a brownstone parlour window; original glass and hardware visible."
                className="aspect-[4/5]"
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 id="why-heading" className="text-3xl lg:text-4xl">
                Restoration or replacement.
              </h2>
              <p className="mt-6 max-w-prose text-body">
                Restoration keeps the historic material and corrects what has failed. Replacement removes it.
                For a building that matters, the difference is permanent: the timber, the glass and the
                proportions that give a façade its character cannot be put back once they are gone.
              </p>
              <p className="mt-4 max-w-prose text-body">
                Restored windows, fitted with weatherstripping and sound glazing, perform far better than their
                reputation suggests, and interior storm panels can close much of the remaining gap where
                thermal or acoustic performance is a priority. Where a window is truly past saving, we say so and
                can discuss a faithful replica.
              </p>
              <p className="mt-4 max-w-prose text-sm text-mute">
                On designated landmarks, ordinary repair and maintenance such as reglazing, weatherstripping,
                hardware work, Dutchman repairs and repainting in the existing colour can generally proceed
                without a Landmarks permit. Replacing a sash or a whole unit requires one, even with an exact
                match. The line is specific, and we confirm what applies before any work begins.
              </p>
            </div>
          </div>
        </Container>
      </Band>

      <section aria-labelledby="techniques-heading" className="py-band">
        <Container>
          <h2 id="techniques-heading" className="text-3xl lg:text-4xl">
            What restoration involves.
          </h2>
          <dl className="mt-10 grid gap-x-8 gap-y-8 hairline-t sm:grid-cols-2 lg:grid-cols-3">
            {techniques.map((t) => (
              <div key={t.name} className="pt-6">
                <dt className="font-serif text-2xl">{t.name}</dt>
                <dd className="mt-3 text-sm text-body">{t.what}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="assessment" aria-labelledby="assessment-heading" className="hairline-t py-band">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="assessment-heading" className="text-3xl lg:text-4xl">
                Request a restoration assessment.
              </h2>
              <p className="mt-6 max-w-prose text-body">
                Tell us about the property, the number of windows, their condition as you see it and whether the
                building is landmarked, and attach a few photographs. We will come back with next steps.
              </p>
            </div>
            <div className="flex items-start lg:col-span-5 lg:justify-end">
              <Link href="/request-a-quote/restoration/" className="btn-primary">
                Request a restoration assessment
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
