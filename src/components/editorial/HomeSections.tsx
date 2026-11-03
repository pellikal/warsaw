import Link from "next/link";
import { Band } from "./Band";
import { PlaceholderImage } from "./PlaceholderImage";
import { Container } from "@/components/site/Container";
import { partners, site, territories } from "@/content/site";

/**
 * Developers and contractors: the commercial priority. A plain statement of what
 * we do with a window schedule and a short list of what to send. Zinc ground.
 */
export function DeveloperBand() {
  return (
    <Band tone="zinc" id="developers" labelledBy="developers-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 id="developers-heading" className="text-3xl lg:text-4xl">
              Send a window schedule. Get a project-level response.
            </h2>
            <p className="mt-6 max-w-prose text-body">
              For multifamily and commercial projects, from a dozen openings to several hundred units, we price
              from your schedule and drawings, confirm operating styles and glazing, and return a quotation with
              manufacturer lead times and the questions that need answering before an order is placed. Developers
              running several projects can work with one point of contact across all of them.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="/for-professionals#window-schedule" className="btn-primary">
                Submit your window schedule
              </Link>
              <Link href="/for-professionals" className="link-rule text-sm">
                What we offer architects and developers
              </Link>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="font-sans text-sm font-medium text-ink">Useful to include</h3>
            <ul className="mt-4 divide-y divide-zinc-deep border-y border-zinc-deep text-sm text-body">
              <li className="py-3">Window schedule, or opening sizes and counts</li>
              <li className="py-3">Elevations or plans, PDF or DWG</li>
              <li className="py-3">Project stage and target installation window</li>
              <li className="py-3">Preferred operating styles and glazing, if known</li>
              <li className="py-3">Energy or acoustic targets the design must meet</li>
            </ul>
          </div>
        </div>
      </Container>
    </Band>
  );
}

/** Manufacturer partners as a quiet row. Logos appear only once licensing is confirmed. */
export function PartnersRow() {
  return (
    <section aria-labelledby="partners-heading" className="py-band">
      <Container>
        <h2 id="partners-heading" className="text-3xl lg:text-4xl">
          Manufacturers we work with.
        </h2>
        <ul className="mt-10 grid gap-8 hairline-t sm:grid-cols-3 sm:gap-6">
          {partners.map((p) => (
            <li key={p.name} className="pt-6 sm:border-l sm:border-rule sm:pl-6 sm:first:border-l-0 sm:first:pl-0">
              <h3 className="font-serif text-2xl">{p.name}</h3>
              <p className="mt-2 text-sm text-body">{p.role}</p>
              <p className="mt-1 text-sm text-mute">{p.origin}</p>
              <p className="mt-5">
                <a
                  href={p.url}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="link-rule text-sm"
                >
                  Manufacturer site<span className="sr-only"> for {p.name} (opens in a new tab)</span>
                </a>
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/**
 * Preservation: the ethic that distinguishes Warsaw from a window seller. Limestone
 * ground, one photograph, one long paragraph in the serif text face.
 */
export function PreservationStatement() {
  return (
    <Band tone="limestone" id="preservation" labelledBy="preservation-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <PlaceholderImage
              tone="limestone"
              intent="Close detail of a Dutchman repair in an original sash rail, or a glazier's hand bedding a pane in linseed putty."
              className="aspect-[4/5]"
            />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <h2 id="preservation-heading" className="text-3xl lg:text-4xl">
              The original window is usually worth keeping.
            </h2>
            <p className="mt-6 font-serif text-lg leading-relaxed text-body">
              Old-growth timber, hand-blown glass and a sash that has worked for a century are not easily
              replaced. Where a window can be repaired, we repair it: a Dutchman set into the rotted corner of a
              rail, epoxy consolidation where the fibre is sound but weakened, new putty and restored hardware,
              weatherstripping that lets the sash seal without changing how it looks. Replacement is a
              considered decision, not a default.
            </p>
            <p className="mt-5 max-w-prose text-body">
              Where replacement is the right answer, a full-frame replica made to the building&rsquo;s own
              profiles and sightlines keeps the façade honest. We work alongside preservation architects on
              landmark buildings; approvals are project-specific and we say so plainly.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="/window-restoration#assessment" className="btn-secondary">
                Request a restoration assessment
              </Link>
              <Link href="/historic-replicas" className="link-rule text-sm">
                Historic full-frame replicas
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Band>
  );
}

/** Showroom announcement: coming soon, no date promised. */
export function ShowroomNotice() {
  return (
    <section aria-labelledby="showroom-heading" className="hairline-t py-band">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-sm text-mute">Coming soon</p>
            <h2 id="showroom-heading" className="mt-2 text-3xl lg:text-4xl">
              A showroom in {site.showroom.neighborhood}.
            </h2>
            <p className="mt-6 max-w-prose text-body">
              {site.showroom.note} It will hold full-size Oknoplast and Aurora units alongside Cypress replica
              sash and restored historic windows, so architects and owners can compare operation, profiles and
              glazing in person. Private appointments and presentations for architectural practices will be
              available once it opens.
            </p>
            <p className="mt-8">
              <Link href="/showroom" className="link-rule text-sm">
                Be notified when the showroom opens
              </Link>
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="font-sans text-sm font-medium text-ink">Where we work</h3>
            <ul className="mt-4 columns-2 gap-6 text-sm text-body">
              {territories.map((t) => (
                <li key={t} className="py-1">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
