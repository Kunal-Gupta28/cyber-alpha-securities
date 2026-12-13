import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return <InfoPage eyebrow="POLICY / PRIVACY" title="Privacy policy" intro="This page is a structure for explaining how learner and visitor information is handled. It is not a final privacy notice.">
    <div className="page-content"><div className="notice">Draft required: document the actual data collected, purposes, legal bases where required, retention periods, processors, user rights, and contact details before launch.</div><h2>Information and use</h2><p>Describe information submitted by visitors and learners, account and course activity data, security logs, and the purposes for which each category is used.</p><h2>Sharing and storage</h2><p>List the actual service providers and data locations used for identity, payments, video delivery, email, analytics, and hosting. Explain retention and deletion practices.</p><h2>Your choices</h2><p>Provide the rights and request process that apply in the operating jurisdictions, and name a privacy contact who can respond to requests.</p></div>
  </InfoPage>;
}
