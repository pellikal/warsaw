import type { Metadata } from "next";
import Link from "next/link";
import { Band } from "@/components/editorial/Band";
import { DevelopmentNotice, PageIntro } from "@/components/editorial/PageIntro";
import { PlaceholderImage } from "@/components/editorial/PlaceholderImage";
import { Container } from "@/components/site/Container";

export const metadata: Metadata = {
  title: "Historic Window Replicas — Custom Wood Windows for Landmark Buildings",
  description:
    "Custom full-frame historic replica wood windows, made with Cypress Windows & Doors to match original profiles, sightlines and operation for landmark and period buildings in New York.",
  alternates: { canonical: "/historic-replicas/" },
};

export default function HistoricReplicasPage() {
  return (
    <>
      <PageIntro
        title="Historic full-frame replicas."
        standfirst="When an original window is beyond repair, a replica made to the building's own profiles, sightlines and operation keeps the façade whole. We fabricate custom wood windows with Cypress Windows & Doors and work with preservation architects on landmark submissions."
        audience="For preservation architects, landmark and historic building owners, and preservation consultants."
      />
      <DevelopmentNotice>
        Cypress fabrication details, wood species, glazing options and a process walkthrough are added in Stage
        5 once partnership wording and photography rights are confirmed.
      </DevelopmentNotice>

      <Band tone="limestone" labelledBy="replica-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <h2 id="replica-heading" className="text-3xl lg:text-4xl">
                Made to the building, not to a catalogue.
              </h2>
              <p className="mt-6 max-w-prose text-body">
                A faithful replica begins with measurement and documentation of what exists: the muntin profile,
                the depth of the sash, the proportion of rail to stile, the glazing rebate, the hardware. From
                that record the new window is drawn, then built in premium timber with traditional joinery,
                finished to match, and glazed to the performance the project needs while keeping the historic
                sightlines.
              </p>
              <p className="mt-4 max-w-prose text-body">
                Full-frame replacement removes the old frame entirely and sets a new one that reproduces the
                original, which is usually what a landmark review expects when a window cannot be saved.
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <PlaceholderImage
                tone="limestone"
                intent="Cypress workshop: replica sash in clamps, joinery visible, raking light."
                className="aspect-[4/5]"
              />
            </div>
          </div>
        </Container>
      </Band>

      <section id="lpc" aria-labelledby="lpc-heading" className="py-band">
        <Container width="prose">
          <h2 id="lpc-heading" className="text-3xl">
            Working with the Landmarks Preservation Commission.
          </h2>
          <p className="mt-6 text-body">
            Window replacement on a designated New York City landmark or in a historic district requires a
            permit from the Landmarks Preservation Commission before work begins. Approval is project-specific:
            the Commission reviews the proposed window against the building&rsquo;s historic windows, not against
            a manufacturer&rsquo;s product line, so no window is &ldquo;LPC approved&rdquo; in general.
          </p>
          <p className="mt-4 text-body">
            Preservation architects and consultants prepare these submissions. We provide the drawings,
            samples and documentation they need and build to what is approved. We are developing relationships
            with preservation architects across the city and are glad to introduce owners to them.
          </p>
        </Container>
      </section>

      <section id="inquire" aria-labelledby="inquire-heading" className="hairline-t py-band">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="inquire-heading" className="text-3xl lg:text-4xl">
                Discuss a historic replication project.
              </h2>
              <p className="mt-6 max-w-prose text-body">
                Tell us the building, its designation if known, roughly how many windows are involved, who the
                architect is, and the condition of what is there now. Photographs and any drawings help.
              </p>
            </div>
            <div className="flex items-start lg:col-span-5 lg:justify-end">
              <Link href="/request-a-quote/historic-replicas/" className="btn-primary">
                Discuss a historic replication project
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
