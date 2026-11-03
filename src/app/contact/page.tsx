import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a message to Warsaw Windows & Preservation, or start a quote request for modern window systems, historic replicas or window restoration.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Start a conversation."
        standfirst="A short message for questions, introductions and anything that is not yet a project. For quotations, the quote request forms collect what we need to respond properly."
      />
      <section className="pb-band pt-12">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl">Ways to reach us</h2>
              <ul className="mt-4 space-y-3 font-sans text-sm text-body">
                {site.contact.email ? <li>{site.contact.email}</li> : null}
                {site.contact.phone ? <li>{site.contact.phone}</li> : null}
                <li>
                  <Link href="/request-a-quote/" className="link-rule">
                    Request a quote
                  </Link>{" "}
                  for modern systems, historic replicas or restoration.
                </li>
                <li>{site.showroom.note}</li>
              </ul>
            </div>
            <div className="border border-limestone p-6 sm:p-10 lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
