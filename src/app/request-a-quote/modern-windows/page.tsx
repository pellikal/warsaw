import type { Metadata } from "next";
import { QuotePage } from "@/components/forms/QuotePage";

export const metadata: Metadata = {
  title: "Submit a Window Schedule — Modern Window Systems",
  description: "Send a window schedule and drawings for pricing of Oknoplast and Aurora window systems for multifamily, commercial and residential projects in New York.",
  alternates: { canonical: "/request-a-quote/modern-windows/" },
};

export default function ModernWindowsQuotePage() {
  return (
    <QuotePage
      type="modern_windows"
      title="Submit your window schedule."
      standfirst="A schedule, elevations and a few project facts are enough to start. If drawings are not ready, opening sizes and counts will do, and we will ask for the rest."
      aside={{
        heading: "Useful to include",
        items: [
          "Window schedule, or opening sizes and counts.",
          "Elevations or plans as PDF, DWG or DXF.",
          "Project stage and target installation window.",
          "Preferred operating styles and glazing, if known.",
          "Energy or acoustic targets the design must meet.",
          "Files up to 25 MB in total; larger sets by file-transfer link in the notes.",
        ],
      }}
    />
  );
}
