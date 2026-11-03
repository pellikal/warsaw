import type { Metadata } from "next";
import { PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Warsaw Windows & Preservation handles the information and files submitted through this website.",
  alternates: { canonical: "/privacy/" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Privacy"
        title="Privacy notice."
        standfirst="What we collect through this website, why, and how long we keep it. This draft is for the client's and counsel's review before launch."
      />
      <section className="pb-band pt-12">
        <Container width="prose">
          <h2 className="text-3xl">Inquiry forms</h2>
          <p className="mt-6 font-sans text-body">
            When you submit a project inquiry, {site.name} receives the details you enter and any files you
            attach. We use them only to respond to the inquiry, prepare a quotation or assessment, and, where
            you ask us to, to keep in touch about the project. Drawings and schedules are treated as
            confidential project material.
          </p>
          <h2 className="mt-12 text-3xl">Retention and sharing</h2>
          <p className="mt-6 font-sans text-body">
            Inquiry records are kept for as long as needed to serve the project and meet our legal and
            accounting obligations. Drawings and photographs are deleted a set period after an inquiry is
            closed (currently 365 days). We share project details with the relevant manufacturer only when
            needed to price or produce an order, and never sell personal information.
          </p>
          <h2 className="mt-12 text-3xl">Services we use</h2>
          <p className="mt-6 font-sans text-body">
            Quote requests and attachments are stored with Supabase (database and private file storage, United
            States). Confirmation and notification emails are sent through Resend. The short contact form is
            delivered by Formspree. Forms are protected against automated abuse by Cloudflare Turnstile, which
            may process connection data to tell people from bots. Each provider acts on our instructions.
          </p>
          <h2 className="mt-12 text-3xl">Analytics and cookies</h2>
          <p className="mt-6 font-sans text-body">
            Analytics, if enabled at launch, will be described here together with any cookies set. The site
            currently sets no advertising cookies.
          </p>
          <h2 className="mt-12 text-3xl">Contact</h2>
          <p className="mt-6 font-sans text-body">
            Questions about this notice can be sent to the address published on our contact page.
          </p>
        </Container>
      </section>
    </>
  );
}
