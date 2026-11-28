import type { Metadata } from "next";
import { QuotePage } from "@/future/components/QuotePage";

export const metadata: Metadata = {
  title: "Request a Restoration Assessment",
  description: "Request an assessment of original wood windows for repair and restoration in New York City and the Northeast, with photographs and a short description of their condition.",
  alternates: { canonical: "/request-a-quote/restoration/" },
};

export default function RestorationQuotePage() {
  return (
    <QuotePage
      type="restoration"
      title="Request a restoration assessment."
      standfirst="Tell us about the property, the number of windows, their condition as you see it and whether the building is landmarked, and attach a few photographs. We will come back with next steps."
      aside={{
        heading: "Helpful photographs",
        items: [
          "One window from inside and one from outside, showing the whole opening.",
          "Close-ups of any rot, loose joints, cracked glass or failed putty.",
          "The meeting rail and lock, and the sill.",
          "Where a window can be repaired, we will recommend repairing it.",
        ],
      }}
    />
  );
}
