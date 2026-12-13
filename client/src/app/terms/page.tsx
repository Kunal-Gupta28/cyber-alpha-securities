import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = { title: "Terms of service" };

export default function TermsPage() {
  return <InfoPage eyebrow="POLICY / TERMS" title="Terms of service" intro="This page is a publication-ready structure for the future terms. It is not final legal advice or an operative agreement.">
    <div className="page-content"><div className="notice">Draft required: replace this notice with terms reviewed for the operating organization, its jurisdiction, and the services actually offered before accepting registrations or payments.</div><h2>About these terms</h2><p>Identify the legal operator, the website and learning services covered, the effective date, and how users can contact the operator.</p><h2>Accounts and course access</h2><p>Specify eligibility, account responsibilities, permitted use of course materials, access duration, suspension rules, and any limitations that apply to purchased access.</p><h2>Payments and changes</h2><p>Describe the payment and enrollment process, taxes if applicable, service changes, termination, dispute handling, and governing law after these details are confirmed.</p></div>
  </InfoPage>;
}
