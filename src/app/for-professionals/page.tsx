import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";

export const metadata: Metadata = {
  title: "For Architects, Developers and Contractors",
  description:
    "Submit window schedules and drawings, request technical documents and specification support, and set up an ongoing procurement relationship with Warsaw Windows & Preservation.",
  alternates: { canonical: "/for-professionals/" },
};

const offers: { name: string; what: string }[] = [
  {
    name: "Project pricing from your schedule",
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
    name: "Showroom and samples",
    what: "Corner samples and finish samples now; full-size units to operate once the Ridgewood showroom opens.",
  },
  {
    name: "Ongoing procurement",
    what: "Developers with several projects underway work with one point of contact who holds the history of each, so the second and third schedules move faster than the first.",
  },
];

export default function ForProfessionalsPage() {
  return (
    <>
      <PageIntro
        title="For architects, developers and contractors."
        standfirst="One place to send a window schedule, request technical documents and talk through a specification. Submissions are reviewed personally and answered with questions or a quotation, not an automated price."
      />

      <section aria-labelledby="offers-heading" className="pb-band">
        <Container>
          <h2 id="offers-heading" className="sr-only">
            What we offer
          </h2>
          <dl className="grid gap-x-8 gap-y-8 hairline-t sm:grid-cols-2 lg:grid-cols-3">
            {offers.map((o) => (
              <div key={o.name} className="pt-6">
                <dt className="font-serif text-2xl">{o.name}</dt>
                <dd className="mt-3 text-sm text-body">{o.what}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="window-schedule" aria-labelledby="schedule-heading" className="bg-zinc py-band">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 id="schedule-heading" className="text-3xl lg:text-4xl">
                Submit your window schedule.
              </h2>
              <p className="mt-6 max-w-prose text-body">
                A schedule, elevations and a few project facts are enough to start. If drawings are not ready,
                opening sizes and counts will do, and we will ask for the rest.
              </p>
              <p className="mt-4 text-sm text-mute">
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
            <div className="bg-paper p-6 sm:p-10 lg:col-span-8">
              <InquiryForm type="modern_windows" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
