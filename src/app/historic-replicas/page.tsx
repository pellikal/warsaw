import type { Metadata } from "next";
import Link from "next/link";
import { inquiryHref } from "@/lib/inquiry-services";
import { ArchImage, hasPicture } from "@/components/art/ArchImage";
import { HeroPair } from "@/components/art/Diptych";
import { PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { business } from "@/content/site";
import { JsonLd, breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "Historic wood window replicas for landmark and preservation-sensitive buildings in New York, made with Cypress, a premium historic wood window manufacturer.";

export const metadata: Metadata = pageMetadata({
  path: "/historic-replicas/",
  title: "Historic Wood Window Replicas, NYC",
  description: DESCRIPTION,
});

/** Cypress positioning, as given in brief §6. No specifications, species claims beyond the brief, or approvals. */
const cypressFocus = [
  "Historic window replicas",
  "Historic wood windows",
  "Preservation projects",
  "Mahogany wood windows",
  "Collaboration with architects",
  "Historic architectural detailing",
  "Configurations that respect the original architecture",
];

/** What an on-site assessment looks at (as described on the restoration page). */
const assessed = ["The condition of the wood", "The joints", "Glazing and hardware", "How the sash runs"];

/** What a replication survey records. Describes documentation, not product capabilities. */
const surveyed = [
  "Muntin profiles and divided-light patterns",
  "Proportions of sash, rails and stiles",
  "How the window operates",
  "Exterior casing and trim",
  "Arched, segmental and special shapes",
  "Paint color and finish",
];

export default function HistoricReplicasPage() {
  // The landmarks section gains a photograph column once its slot has a photograph.
  const lpcPhoto = hasPicture({ name: "historic-replicas-lpc" });
  const lpcBody = (
    <>
      <p className="max-w-prose font-sans text-body">
        Window work on a designated New York City landmark or in a historic district may need a permit from the Landmarks Preservation
        Commission before it begins. What is required depends on the building and the work, and each application is decided by the
        Commission for that project: no window is approved in general, and no supplier can guarantee an approval.
      </p>
      <p className="mt-4 max-w-prose font-sans text-body">
        Preservation architects and consultants usually prepare these applications. We work with them and provide the product information
        they need.
      </p>
    </>
  );
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({ name: "Historic wood window replicas", serviceType: "Historic window replication", description: DESCRIPTION, path: "/historic-replicas/" }),
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Historic Window Replicas", path: "/historic-replicas/" }]),
        ]}
      />
      <PageIntro
        eyebrow="Historic window preservation"
        title="Historic wood window replicas for landmark and historic buildings."
        standfirst="Where original windows cannot be kept, a replica detailed to the building’s own profiles, sightlines and operation keeps the façade whole. We work with Cypress, a premium manufacturer of historic wood windows, and with the architects and preservation professionals on each project."
        audience="For historic property owners, landmark building owners, preservation architects and consultants."
        plate={<HeroPair first={{ name: "historic-replicas-hero", photo: "sash-lock-fitting" }} second={{ name: "historic-replicas-hero-2" }} aspect="aspect-[3/2]" />}
      />

      {/* Cypress */}
      <section id="cypress" aria-labelledby="cypress-heading" className="py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <p className="eyebrow">Premium historic wood windows</p>
              <h2 id="cypress-heading" className="mt-5 text-3xl lg:text-4xl">
                Cypress historic wood windows
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                Cypress is a premium manufacturer of historic wood windows, including mahogany wood windows, focused on replicas for preservation
                projects. It works in collaboration with architects, with historic architectural detailing and window configurations that respect
                the original character of each building.
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h3 className="font-sans text-xs font-medium uppercase tracking-label text-bronze-text">Focused on</h3>
              <ul className="mt-3 divide-y divide-limestone border-y border-limestone">
                {cypressFocus.map((f) => (
                  <li key={f} className="py-2.5 font-sans text-sm text-charcoal">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* How a replica is detailed */}
      <section aria-labelledby="compat-heading" className="bg-limestone py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <h2 id="compat-heading" className="text-3xl lg:text-4xl">
                Replicating historic windows, detail by detail.
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                A faithful replica begins with a record of what exists: the muntin profile, the depth of the sash, the proportion of rail to stile,
                the hardware, and the way the window meets the masonry. From that record the new window is detailed with the manufacturer and the
                project architect, so that it reads as the original did from the street.
              </p>
              <p className="mt-4 max-w-prose font-sans text-body">
                Depending on the condition of the frame and the requirements of the project, a replica may replace the whole window or the sash
                alone. Which applies is part of the assessment.
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h3 className="font-sans text-xs font-medium uppercase tracking-label text-bronze-text">What the survey records</h3>
              <ul className="mt-3 divide-y divide-limestone-deep border-y border-limestone-deep">
                {surveyed.map((s) => (
                  <li key={s} className="py-2.5 font-sans text-sm text-charcoal">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Restoration or replication */}
      <section id="restore-or-replicate" aria-labelledby="choice-heading" className="py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h2 id="choice-heading" className="text-3xl lg:text-4xl">
                Restoration or replication?
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                Not every historic window needs replacing. Whether to restore or replicate depends on the condition of the windows, what the
                building requires architecturally and the project itself. That judgment is made on site, by looking closely at the windows
                themselves — so we start with a professional assessment, not a checklist.
              </p>
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link href={inquiryHref("window-restoration")} className="btn-secondary" data-track="quote_cta" data-track-label="historic-replicas-assessment">
                  Request an assessment
                </Link>
                <Link href="/window-restoration/" className="link-rule font-sans text-sm">
                  Historic window restoration
                </Link>
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h3 className="font-sans text-xs font-medium uppercase tracking-label text-bronze-text">An assessment looks at</h3>
              <ul className="mt-3 divide-y divide-limestone border-y border-limestone">
                {assessed.map((a) => (
                  <li key={a} className="py-2.5 font-sans text-sm text-charcoal">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* LPC */}
      <section id="lpc" aria-labelledby="lpc-heading" className="border-t border-limestone py-band">
        <Container>
          {lpcPhoto ? (
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <h2 id="lpc-heading" className="text-3xl lg:text-4xl">
                  Landmark windows and the Landmarks Preservation Commission.
                </h2>
                <div className="mt-6">{lpcBody}</div>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <ArchImage name="historic-replicas-lpc" className="aspect-square" sizes="(min-width: 1024px) 30vw, 100vw" />
              </div>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
              <h2 id="lpc-heading" className="text-3xl lg:col-span-5 lg:text-4xl">
                Landmark windows and the Landmarks Preservation Commission.
              </h2>
              <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">{lpcBody}</div>
            </div>
          )}
        </Container>
      </section>

      {/* CTA */}
      <section id="inquire" aria-labelledby="inquire-heading" className="bg-olive py-band-sm text-ivory" data-section="historic-replicas">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 id="inquire-heading" className="text-3xl text-ivory lg:text-4xl">
                Discuss a historic window replication project.
              </h2>
              <p className="mt-4 max-w-prose font-sans text-on-dark-mute">
                Tell us about the building, its landmark status if you know it, roughly how many windows are involved and who the architect is. If you
                have drawings or photographs, mention them and we will arrange how to receive them.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <Link href={inquiryHref("historic-replicas")} className="btn-on-dark-solid" data-track="quote_cta" data-track-label="historic-replicas">
                Request a consultation
              </Link>
              <a href={business.phone.href} className="link-on-dark font-sans text-sm" data-track-label="historic-replicas">
                Call {business.phone.display}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
