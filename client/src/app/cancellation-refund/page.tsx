import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = { title: "Cancellation and refunds" };

export default function CancellationRefundPage() {
  return <InfoPage eyebrow="POLICY / CANCELLATION & REFUNDS" title="A clear path if plans change." intro="The cancellation and refund rules depend on the final course format, access model, payment process, and applicable consumer law.">
    <div className="page-content"><div className="notice">Draft required: no refund period or eligibility rule has been set in this starter. Publish the actual policy, aligned with applicable law, before taking payment.</div><h2>What the final policy should explain</h2><ul><li>How and when a learner may cancel a purchase or enrollment.</li><li>Whether access to digital lessons affects cancellation or refund eligibility.</li><li>How to submit a request, what information is needed, and expected response and processing times.</li><li>How course cancellations, rescheduling, technical issues, and duplicate payments are handled.</li></ul><p>Provide a support contact for course and payment questions when the operator details are confirmed.</p></div>
  </InfoPage>;
}
