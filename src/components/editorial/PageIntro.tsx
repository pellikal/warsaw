import type { ReactNode } from "react";
import { Container } from "@/components/site/Container";
import { site } from "@/content/site";

type Props = {
  eyebrow?: string;
  title: string;
  standfirst: string;
  audience?: string;
  /** Optional full-width plate (ArchImage / ConceptPlate) shown beneath the intro. */
  plate?: ReactNode;
};

/** Opening of every inner page: eyebrow, Playfair title, Inter standfirst, optional plate. */
export function PageIntro({ eyebrow, title, standfirst, audience, plate }: Props) {
  return (
    <section className="pt-12 lg:pt-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-9">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className={`${eyebrow ? "mt-5" : ""} text-4xl sm:text-5xl lg:text-6xl`}>{title}</h1>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-measure font-sans text-lg text-body">{standfirst}</p>
            {audience && <p className="mt-4 font-sans text-sm text-mute">{audience}</p>}
          </div>
        </div>
        {plate && <div className="mt-12 lg:mt-16">{plate}</div>}
      </Container>
    </section>
  );
}

/**
 * Discreet notice for content that arrives later. Shown on preview builds only: a
 * production build (NEXT_PUBLIC_INDEXING=true) never renders it, so an unfinished note can
 * never reach the public site. Delete the usage when the page is complete.
 */
export function DevelopmentNotice({ children }: { children: ReactNode }) {
  if (site.indexable) return null;
  return (
    <Container>
      <p className="mt-10 border-l-2 border-bronze pl-4 font-sans text-sm text-mute">
        <span className="font-medium text-charcoal">Awaiting client material. </span>
        {children}
      </p>
    </Container>
  );
}

/** Section heading pair used across inner pages: title left, lede right. */
export function SectionHead({ id, title, lede, eyebrow }: { id: string; title: string; lede?: string; eyebrow?: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id} className={`${eyebrow ? "mt-5" : ""} text-3xl lg:text-4xl`}>
          {title}
        </h2>
      </div>
      {lede && <p className="max-w-prose font-sans text-body lg:col-span-6 lg:col-start-7">{lede}</p>}
    </div>
  );
}
