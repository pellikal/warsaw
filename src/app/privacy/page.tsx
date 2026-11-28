import type { Metadata } from "next";
import Link from "next/link";
import { DevelopmentNotice, PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { business, site } from "@/content/site";
import { analyticsConfig } from "@/lib/analytics";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/privacy/",
  title: "Privacy Policy",
  description: "How Warsaw Windows & Preservation handles information sent through its inquiry form, and how analytics cookies work on this website.",
});

const LAST_UPDATED = "November 27, 2026 (draft)";

/**
 * DRAFT for client and legal review (brief §14). It describes what the website actually
 * does: a Formspree inquiry form, optional Google Analytics behind consent, Cloudflare
 * hosting. It makes no compliance claims and states no retention period, because none
 * has been confirmed. Items awaiting confirmation are listed in the preview-only notice.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageIntro eyebrow="Legal" title="Privacy policy" standfirst="What information this website collects, why, and the choices you have." />
      <DevelopmentNotice>
        Draft for client and legal review before launch. To confirm: how long inquiry emails are kept; the business email address for privacy questions; whether
        inquiry details are shared with manufacturers as described; whether any state privacy law notices are required; the final list of service providers.
      </DevelopmentNotice>
      <section className="pb-band pt-12">
        <Container width="prose">
          <div className="legal-prose">
            <p className="text-sm text-mute">Last updated: {LAST_UPDATED}</p>

            <h2>Who we are</h2>
            <p>
              This website is operated by {site.name} (“Warsaw”, “we”). You can reach us by phone at{" "}
              <a href={business.phone.href} className="link-rule">
                {business.phone.display}
              </a>
              , {business.hours}.
            </p>

            <h2>Information you send us</h2>
            <p>When you use the inquiry form we receive the details you enter:</p>
            <ul>
              <li>your full name, email address and phone number;</li>
              <li>the service you are asking about;</li>
              <li>if you choose to give them, your company name, the project location and a description of the project;</li>
              <li>the page of the website the form was sent from.</li>
            </ul>
            <p>
              We use this information to reply to your inquiry, to discuss your project, and to prepare any quotation or assessment you ask for. Please do not
              include payment details or other sensitive personal information in the form. The form does not accept file uploads; if you have drawings or a
              window schedule, mention it and we will tell you how to send it.
            </p>

            <h2>How the form is delivered</h2>
            <p>
              The inquiry form is processed by Formspree, a form-handling service, which delivers each submission to us by email. Formspree may keep a copy of
              submissions in our account with them. Formspree also screens submissions for spam. Their handling of data is described in{" "}
              <a href="https://formspree.io/legal/privacy-policy/" className="link-rule" rel="noopener noreferrer" target="_blank">
                Formspree’s privacy policy
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
            <p>If you call us, we use what you tell us in the same way: to respond and to discuss your project.</p>

            <h2 id="analytics">Analytics and cookies</h2>
            <p>
              With your permission, we use Google Analytics 4 to understand how visitors use the website: which pages are viewed, roughly where visitors are
              (to city level), what kind of device and browser they use, how they arrived, and whether they call us or send an inquiry. We do not send the
              contents of the inquiry form to Google Analytics.
            </p>
            <ul>
              <li>
                Google Analytics is loaded only after you choose <strong>Accept analytics</strong>. If you decline, or make no choice, it is not loaded and no
                analytics cookies are set. If you accept and later decline, analytics is switched off straight away and its cookies are removed.
              </li>
              <li>
                When accepted, Google Analytics sets first-party cookies named <code>_ga</code> and <code>_ga_…</code> to distinguish visits.
              </li>
              <li>
                Advertising features are switched off on this site: advertising storage is denied, and Google signals and ad personalization are disabled.
              </li>
              <li>
                Your choice is remembered in your browser’s local storage (<code>{analyticsConfig.storageKey}</code>). You can change it at any time with the{" "}
                <strong>Cookie preferences</strong> link at the foot of every page; declining removes the analytics cookies.
              </li>
            </ul>
            <p>
              Google processes this information as described in{" "}
              <a href="https://policies.google.com/privacy" className="link-rule" rel="noopener noreferrer" target="_blank">
                Google’s privacy policy
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>

            <h2>Website hosting</h2>
            <p>
              The website is hosted on Cloudflare Pages. As with any website, Cloudflare processes technical information such as IP addresses and browser
              details in order to deliver pages and protect the site against abuse.
            </p>

            <h2>Sharing</h2>
            <p>
              We share inquiry details with others only where needed to respond to your project, for example with a window manufacturer when preparing a
              quotation for their products, or where the law requires it.
            </p>

            <h2>Your choices</h2>
            <p>
              You can change your analytics choice at any time from the footer. To ask about information you have sent us, or to ask us to update or delete
              it, call{" "}
              <a href={business.phone.href} className="link-rule">
                {business.phone.display}
              </a>
              .
            </p>

            <h2>Changes to this policy</h2>
            <p>
              If we change how the website handles information, we will update this page and the date above. See also our{" "}
              <Link href="/terms/" className="link-rule">
                terms of use
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
