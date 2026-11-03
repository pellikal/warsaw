import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Start a quotation with Warsaw Windows & Preservation: modern window systems from a window schedule, a historic replication project, or a restoration assessment.",
  alternates: { canonical: "/request-a-quote/" },
};

const routes = [
  {
    href: "/request-a-quote/modern-windows/",
    name: "Modern window systems",
    who: "Developers, contractors and architects with a schedule or drawings.",
    what: "Oknoplast and Aurora systems priced from your window schedule. Attach schedules, elevations and plans.",
    cta: "Submit a window schedule",
  },
  {
    href: "/request-a-quote/historic-replicas/",
    name: "Historic replication",
    who: "Preservation architects, consultants and landmark building owners.",
    what: "Full-frame replicas of original windows, with photographs and any drawings of what exists now.",
    cta: "Discuss a replication project",
  },
  {
    href: "/request-a-quote/restoration/",
    name: "Window restoration",
    who: "Owners and stewards of historic houses and buildings.",
    what: "An assessment of the windows you have, from photographs and a short description of their condition.",
    cta: "Request an assessment",
  },
];

export default function RequestQuotePage() {
  return (
    <>
      <PageIntro
        eyebrow="Request a quote"
        title="Three ways in, depending on the building."
        standfirst="Each form asks only for what we need to respond, and attachments are stored privately. If none fits, send a short message instead."
      />
      <section className="pb-band pt-12">
        <Container>
          <ul className="grid gap-10 border-t border-limestone lg:grid-cols-3 lg:gap-8">
            {routes.map((r) => (
              <li key={r.href} className="pt-6">
                <h2 className="font-serif text-2xl">
                  <Link href={r.href} className="transition-colors hover:text-bronze-text">
                    {r.name}
                  </Link>
                </h2>
                <p className="mt-3 font-sans text-sm text-mute">
                  <span className="text-body">For </span>
                  {r.who}
                </p>
                <p className="mt-3 font-sans text-sm text-body">{r.what}</p>
                <p className="mt-6">
                  <Link href={r.href} className="btn-secondary">
                    {r.cta}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-14 max-w-prose font-sans text-body">
            Not sure which applies, or have a question first?{" "}
            <Link href="/contact/" className="link-rule">
              Send a message
            </Link>{" "}
            and we will point you the right way.
          </p>
        </Container>
      </section>
    </>
  );
}
