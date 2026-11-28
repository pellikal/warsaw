import type { Metadata } from "next";
import Link from "next/link";
import { inquiryHref } from "@/lib/inquiry-services";
import { ArchImage, ConceptPlate } from "@/components/art/ArchImage";
import { Diptych } from "@/components/art/Diptych";
import { DutchmanDetail, MeetingRailSection } from "@/components/art/drawings";
import { DevelopmentNotice, PageIntro, SectionHead } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { business } from "@/content/site";
import { JsonLd, breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "Historic wood window restoration in New York: sash restoration, Dutchman repairs, epoxy stabilization, frame, jamb and sill repairs. Request an assessment.";

export const metadata: Metadata = pageMetadata({
  path: "/window-restoration/",
  title: "Historic Window Restoration, NYC",
  description: DESCRIPTION,
});

/** Services from brief §7, each in one plain line. No outcome is guaranteed. */
const services: { name: string; what: string }[] = [
  { name: "Historic wood window restoration", what: "Repair and rehabilitation of original wood windows, keeping as much historic material as the condition allows." },
  { name: "Sash restoration", what: "Sash repaired, reglazed and rehung so it runs and closes as it was meant to." },
  { name: "Dutchman repairs", what: "Decayed sections cut out cleanly and replaced with new wood, shaped to the original profile." },
  { name: "Wood epoxy stabilization", what: "Weakened but largely sound wood consolidated and small losses rebuilt, used with judgment alongside traditional repair." },
  { name: "Window frame restoration", what: "Frames made sound and true before the sash goes back in." },
  { name: "Jamb repairs", what: "Damaged jamb sections repaired or replaced in matching wood." },
  { name: "Sill repairs", what: "Decayed sills repaired or replaced, detailed to shed water as the original did." },
  { name: "Wood carpentry", what: "Joinery, moldings and replacement parts made to match the existing work." },
  { name: "Preservation of original architectural details", what: "Profiles, original glass and hardware kept wherever they survive." },
];

/** The sequence a sash goes through. Numbered because it is a sequence; the assessment decides how much each window needs. */
const process: { name: string; what: string }[] = [
  {
    name: "Assessment",
    what: "Each window is assessed: the condition of the wood, the joints, the glazing and hardware, and how the sash runs. The assessment decides what is repaired, what is consolidated and whether restoration is the right course at all.",
  },
  { name: "Removal and preparation", what: "Sash are removed and labeled, and paint build-up is taken back where it has locked the joints or the sash." },
  { name: "Dutchman repairs", what: "Where decay is localized, the damaged section is cut out and a matching piece of wood is let in, grain aligned, glued and shaped to the original profile." },
  { name: "Epoxy stabilization, where appropriate", what: "Where wood is weakened but mostly sound, a consolidant restores strength and a compatible filler rebuilds small losses." },
  { name: "Joinery", what: "Loose mortise-and-tenon joints are re-glued and pinned; rails and stiles are trued so the sash sits square in its frame." },
  { name: "Frames, jambs and sills", what: "Decayed sills and jamb sections are repaired or replaced in matching wood, and the frame is made sound before rehanging." },
  { name: "Glazing and hardware", what: "Failed putty is raked out and panes re-bedded. Original glass and hardware are kept wherever they survive." },
  { name: "Weatherstripping and rehanging", what: "Weatherstripping is fitted, cords or chains and weights are renewed as needed, and the sash is rehung to run smoothly." },
];

export default function WindowRestorationPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({ name: "Historic window restoration", serviceType: "Historic wood window restoration", description: DESCRIPTION, path: "/window-restoration/" }),
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Historic Window Restoration", path: "/window-restoration/" }]),
        ]}
      />
      <PageIntro
        eyebrow="Historic window preservation"
        title="Historic wood window restoration."
        standfirst="Original wood windows can often be repaired and returned to service. We restore historic sash, frames, jambs and sills with traditional carpentry and preservation repairs, and every project starts with a professional assessment of the windows themselves."
        audience="For owners of historic homes and landmark buildings, preservation architects and property managers."
        plate={
          <Diptych>
            <ArchImage name="restoration-hero" photo="joinery-clamp" className="aspect-[4/3]" sizes="(min-width: 640px) 50vw, 100vw" priority />
            <ConceptPlate caption="sash corner with a Dutchman repair let into the rail" tone="olive" className="aspect-[4/3]">
              <DutchmanDetail />
            </ConceptPlate>
          </Diptych>
        }
      />
      <DevelopmentNotice>
        The photograph and drawings on this page illustrate techniques; they are not records of Warsaw&rsquo;s work. Photographs of actual
        restoration, including before-and-after examples, are added only from Warsaw&rsquo;s own projects with the owner&rsquo;s permission.
      </DevelopmentNotice>

      {/* Services */}
      <section aria-labelledby="services-heading" className="py-band">
        <Container>
          <SectionHead
            id="services-heading"
            title="Window restoration services."
            lede="The work a historic window may need, from a single sash repair to the restoration of every window in a building. Which of these a project needs is set by the assessment."
          />
          <dl className="mt-12 grid gap-x-10 border-t border-limestone md:grid-cols-2">
            {services.map((s) => (
              <div key={s.name} className="border-b border-limestone py-5">
                <dt className="font-display text-xl text-charcoal">{s.name}</dt>
                <dd className="mt-1.5 font-sans text-sm text-body">{s.what}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Restoration or replication */}
      <section id="restore-or-replicate" aria-labelledby="choice-heading" className="scroll-mt-28 bg-limestone py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <h2 id="choice-heading" className="text-3xl lg:text-4xl">
                Restoration or replication: an assessment decides.
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                Restoration keeps the historic material and corrects what has failed. Replication reproduces the original design in new windows. They
                are different options, and the right one depends on the condition of the windows, the architectural requirements of the building and
                the circumstances of the project.
              </p>
              <p className="mt-4 max-w-prose font-sans text-body">
                Windows that appear to be beyond repair can often be restored, and the reverse can also be true, so that judgment is best made on site by someone
                who works on historic windows. Please do not rule your windows out from a photograph: ask us to assess them. Not every window can be
                restored, and where restoration is not the right course we can discuss{" "}
                <Link href="/historic-replicas/" className="link-rule">
                  historic wood window replicas
                </Link>
                .
              </p>
              <p className="mt-4 max-w-prose font-sans text-sm text-mute">
                Permit requirements depend on the building and the work. On designated landmarks and in historic districts, the Landmarks Preservation
                Commission decides what is needed; owners usually confirm the requirements through their architect or preservation consultant before
                work begins.
              </p>
              <p className="mt-8">
                <Link href={inquiryHref("window-restoration")} className="btn-primary" data-track="quote_cta" data-track-label="restoration-choice">
                  Request an assessment
                </Link>
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <ConceptPlate caption="section through the meeting rails of a double-hung sash" tone="olive" className="aspect-[4/5]">
                <MeetingRailSection />
              </ConceptPlate>
            </div>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="py-band">
        <Container>
          <SectionHead id="process-heading" eyebrow="Process" title="How a historic window is restored." lede="The usual sequence for a restored sash. The assessment decides how much of it each window needs." />
          <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {process.map((step, i) => (
              <li key={step.name} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-limestone pt-5">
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
      <section id="assessment" aria-labelledby="assessment-heading" className="bg-olive py-band-sm text-ivory" data-section="window-restoration">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 id="assessment-heading" className="text-3xl text-ivory lg:text-4xl">
                Request a window restoration assessment.
              </h2>
              <p className="mt-4 max-w-prose font-sans text-on-dark-mute">
                Tell us about the property, roughly how many windows there are, and whether the building is landmarked. If you have photographs, mention
                them and we will arrange how to receive them. We will come back to you to discuss next steps.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <Link href={inquiryHref("window-restoration")} className="btn-on-dark-solid" data-track="quote_cta" data-track-label="window-restoration">
                Request an assessment
              </Link>
              <a href={business.phone.href} className="link-on-dark font-sans text-sm" data-track-label="window-restoration">
                Call {business.phone.display}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
