import type { Metadata } from "next";
import Link from "next/link";
import { DevelopmentNotice, PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { business, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/terms/",
  title: "Terms of Use",
  description: "The terms that apply to using the Warsaw Windows & Preservation website, its product information, images and inquiry form.",
});

const LAST_UPDATED = "November 27, 2026 (draft)";

/**
 * DRAFT for client and legal review (brief §14). Plain-language terms that match what the
 * site does. Governing law, liability wording and any dispute clause are left to counsel
 * and listed in the preview-only notice rather than guessed.
 */
export default function TermsPage() {
  return (
    <>
      <PageIntro eyebrow="Legal" title="Terms of use" standfirst="The terms that apply when you use this website." />
      <DevelopmentNotice>
        Draft for client and legal review before launch. Counsel to add or confirm: governing law and venue, limitation-of-liability wording, and any
        dispute-resolution clause. The manufacturer wording in section 4 depends on the written relationship with each manufacturer.
      </DevelopmentNotice>
      <section className="pb-band pt-12">
        <Container width="prose">
          <div className="legal-prose">
            <p className="text-sm text-mute">Last updated: {LAST_UPDATED}</p>

            <h2>1. About this website</h2>
            <p>
              This website is operated by {site.name} (“Warsaw”, “we”). By using it you agree to these terms. If you do not agree, please do not use the
              website.
            </p>

            <h2>2. Information on this website</h2>
            <p>
              The website describes our services and the products we work with in general terms. It is not a specification, a technical recommendation for a
              particular building, or professional advice. Product ranges, options and performance depend on the manufacturer and on each project, so please
              confirm any detail with us before relying on it. Nothing on the website is an offer to sell or a quotation; quotations are given only in writing
              for a specific project.
            </p>
            <p>
              Whether an existing window can be restored, or should be replicated, depends on an assessment of the actual windows. The website does not replace
              that assessment. Permits and approvals, including any from the New York City Landmarks Preservation Commission, are decided by the relevant
              authority for each project.
            </p>

            <h2>3. Images</h2>
            <p>
              Some images on this website are illustrative. They are labeled “Illustrative image” and do not show Warsaw projects, Warsaw staff or specific
              manufacturer products. Drawings labeled “Concept drawing” are diagrams, not records of real buildings.
            </p>

            <h2>4. Manufacturers and trademarks</h2>
            <p>
              Oknoplast, Cypress and other product or company names belong to their respective owners. Their mention on this website describes the
              products we supply or work with and does not imply any other endorsement.
            </p>

            <h2>5. Our content</h2>
            <p>
              The text, drawings, design and logo on this website belong to {site.name} or are used with permission. You may view and print pages for your own
              reference, but please do not copy or republish them without our permission.
            </p>

            <h2>6. Inquiries</h2>
            <p>
              When you send an inquiry, please give accurate contact details and do not include payment details or information you are not entitled to share.
              Sending an inquiry does not create a contract. How we handle inquiry information is described in our{" "}
              <Link href="/privacy/" className="link-rule">
                privacy policy
              </Link>
              .
            </p>

            <h2>7. Links to other websites</h2>
            <p>
              The website links to other websites, such as those of manufacturers. We are not responsible for their content or for how they handle your
              information.
            </p>

            <h2>8. Availability</h2>
            <p>
              We aim to keep the website accurate and available, but we do not promise that it will always be complete, current or free of errors, and we may
              change or withdraw any part of it at any time.
            </p>

            <h2>9. Changes to these terms</h2>
            <p>We may update these terms from time to time. The date above shows when they last changed.</p>

            <h2>10. Contact</h2>
            <p>
              Questions about these terms:{" "}
              <a href={business.phone.href} className="link-rule">
                {business.phone.display}
              </a>
              , {business.hours}.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
