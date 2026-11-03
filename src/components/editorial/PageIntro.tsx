import { Container } from "@/components/site/Container";

type Props = {
  title: string;
  /** One or two sentences that set the page's purpose. */
  standfirst: string;
  /** Short line naming who the page serves. */
  audience?: string;
};

/** Opening of every inner page: title, standfirst and the audience line, left-aligned on paper. */
export function PageIntro({ title, standfirst, audience }: Props) {
  return (
    <section className="pb-12 pt-12 lg:pb-16 lg:pt-16">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-prose text-lg text-body">{standfirst}</p>
            {audience && <p className="mt-4 text-sm text-mute">{audience}</p>}
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Discreet notice for pages whose full content, photography or forms arrive in a
 * later stage. Delete the usage when the page is complete.
 */
export function DevelopmentNotice({ children }: { children: React.ReactNode }) {
  return (
    <Container>
      <p className="mb-12 border-l-2 border-bronze pl-4 text-sm text-mute">
        <span className="font-medium text-body">Stage note. </span>
        {children}
      </p>
    </Container>
  );
}
