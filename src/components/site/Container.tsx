import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** `wide` runs to the site max width; `prose` is a comfortable reading measure. */
  width?: "wide" | "prose";
};

export function Container({ children, className = "", width = "wide" }: Props) {
  const max = width === "prose" ? "max-w-measure" : "max-w-site";
  return <div className={`mx-auto w-full ${max} px-gutter ${className}`}>{children}</div>;
}
