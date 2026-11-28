import type { Metadata } from "next";
import { QuotePage } from "@/future/components/QuotePage";

export const metadata: Metadata = {
  title: "Discuss a Historic Replication Project",
  description: "Start a conversation about full-frame historic replica windows for a landmark or period building in New York, with photographs and drawings of the existing windows.",
  alternates: { canonical: "/request-a-quote/historic-replicas/" },
};

export default function HistoricReplicaQuotePage() {
  return (
    <QuotePage
      type="historic_replica"
      title="Discuss a historic replication project."
      standfirst="Tell us about the building, its designation if known, roughly how many windows are involved, who the architect is, and the condition of what is there now. Photographs and any drawings help."
      aside={{
        heading: "Before you send",
        items: [
          "The building address and, if you know it, whether it is an individual landmark or within a historic district.",
          "Two or three photographs of a typical window, inside and out, and any survey drawings.",
          "The architect or preservation consultant already involved, if any.",
          "Approvals on designated buildings are project-specific; we will say plainly what that means for yours.",
        ],
      }}
    />
  );
}
