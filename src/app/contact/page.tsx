import type { Metadata } from "next";
import { GeneralInquiryForm } from "@/components/forms/GeneralInquiryForm";
import { PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { business } from "@/content/site";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/contact/",
  title: "Contact & Request a Quote",
  description:
    "Request a quote for modern or commercial windows, historic window replicas or historic window restoration in NYC, Nassau and Suffolk, NJ, PA and CT.",
});

/** Contact / Request a Quote (brief §4, §9): the single inquiry form, phone and hours, service areas. */
export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact and Request a Quote", path: "/contact/" }])} />
      <PageIntro
        eyebrow="Contact"
        title="Contact us and request a quote."
        standfirst="Tell us about your building and your windows: modern or commercial windows, historic replicas, or the restoration of original wood windows. We will respond to discuss the next step."
      />
      <section className="pb-band pt-12" data-section="contact">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <aside className="space-y-10 lg:col-span-4" aria-label="Other ways to reach us">
              <div>
                <h2 className="font-serif text-2xl">Call us</h2>
                <p className="mt-3 font-sans">
                  <a href={business.phone.href} className="text-2xl text-charcoal underline decoration-limestone-deep underline-offset-4 hover:decoration-olive" data-track-label="contact-page">
                    {business.phone.display}
                  </a>
                </p>
                <p className="mt-1 font-sans text-sm text-mute">Hours: {business.hours}</p>
              </div>
              <div>
                <h2 className="font-serif text-2xl">Drawings and window schedules</h2>
                <p className="mt-3 font-sans text-sm text-body">
                  If you have architectural drawings, a window schedule or technical documents, mention them in your inquiry or by phone and we will
                  arrange how to receive them.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-2xl">Service areas</h2>
                <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 font-sans text-sm text-body">
                  {business.serviceAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>
            </aside>
            <div id="inquiry" className="scroll-mt-28 border border-limestone p-6 sm:p-10 lg:col-span-8">
              <h2 className="font-serif text-3xl">Send an inquiry</h2>
              <div className="mt-6">
                <GeneralInquiryForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
