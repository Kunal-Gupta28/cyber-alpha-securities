import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = { title: "Student access" };

export default function StudentAccessPage() {
  return <InfoPage eyebrow="LEARNER PORTAL / PREVIEW" title="Your next lesson is waiting." intro="The secure learner portal is part of the next build phase. Paid course access and private video playback will be enabled after account, payment, and media services are configured.">
    <div className="page-content"><div className="notice"><LockKeyhole size={16} style={{ verticalAlign: "-3px", marginRight: 8 }} /> Student sign-in is not enabled in this starter. No payment or login information is collected here.</div><h2>Already enrolled?</h2><p>Contact your course administrator through the support channel provided with your enrollment while the portal is being prepared.</p><Link className="button-secondary" style={{ marginTop: 14 }} href="/training">Browse training <ArrowRight size={15} /></Link></div>
  </InfoPage>;
}
