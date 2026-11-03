import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Material ground: limestone for historic work, zinc for modern systems, paper for neutral. */
  tone?: "limestone" | "zinc" | "paper";
  id?: string;
  className?: string;
  labelledBy?: string;
};

/** Full-bleed section band with a material ground and the standard vertical rhythm. */
export function Band({ children, tone = "paper", id, className = "", labelledBy }: Props) {
  const ground = tone === "limestone" ? "bg-limestone" : tone === "zinc" ? "bg-zinc" : "bg-paper";
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${ground} py-band ${className}`}>
      {children}
    </section>
  );
}
