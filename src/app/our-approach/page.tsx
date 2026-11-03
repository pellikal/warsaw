import type { Metadata } from "next";
import Link from "next/link";
import { DevelopmentNotice, PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { partners } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How Warsaw Windows & Preservation works: consultative specification, a small network of manufacturers chosen for the work, and a preference for preserving original windows where practical.",
  alternates: { canonical: "/our-approach/" },
};

export default function OurApproachPage() {
  return (
    <>
      <PageIntro
        title="Our approach."
        standfirst="A window company that takes both sides of the question seriously: engineered systems for buildings that are being made, and the preservation of windows in buildings that were made long ago."
      />
      <DevelopmentNotice>
        Company history, people and credentials are published only as supplied and approved by Warsaw. Nothing
        on this page is invented; the sections below are a framework for the client&rsquo;s own material.
      </DevelopmentNotice>

      <section className="pb-band">
        <Container width="prose">
          <h2 className="text-3xl">Consultative, not transactional.</h2>
          <p className="mt-6 text-body">
            We begin with the project, not the product. A developer&rsquo;s schedule is priced by opening type
            against the design&rsquo;s thermal, acoustic and code requirements. A landmark owner&rsquo;s windows are
            surveyed before anyone talks about replacing them. The advice is the same whether it leads to a
            large order or to a repair.
          </p>

          <h2 className="mt-14 text-3xl">A small network, chosen for the work.</h2>
          <p className="mt-6 text-body">
            Rather than a catalogue of brands, we work with a few manufacturers whose products we know well
            enough to specify with confidence.
          </p>
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {partners.map((p) => (
              <li key={p.name} className="py-4">
                <span className="font-medium text-ink">{p.name}</span>
                <span className="text-body"> — {p.role}. </span>
                <span className="text-mute">{p.origin}.</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-14 text-3xl">Preservation first, where it is practical.</h2>
          <p className="mt-6 text-body">
            Historic windows are repaired where they can be, replicated faithfully where they cannot, and
            never replaced casually. On landmark buildings we work alongside preservation architects who
            handle submissions to the Landmarks Preservation Commission; approvals are specific to each
            project and we describe them that way.
          </p>

          <p className="mt-12">
            <Link href="/request-a-quote" className="btn-primary">
              Start a conversation
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
