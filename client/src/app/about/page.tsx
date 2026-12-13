import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = { title: "Our approach" };

export default function AboutPage() {
  return <InfoPage eyebrow="OUR APPROACH / LEARN WITH INTENTION" title="Make security make sense." intro="Cyber Alpha Security is being built around a simple idea: people make better security decisions when they understand the thinking behind them.">
    <div className="page-content"><h2>Learn with clarity</h2><p>Lessons should make complex subjects approachable while respecting their depth. Each learning path is designed to connect concepts to meaningful practice.</p><h2>Practice with care</h2><p>Good cyber-security education builds responsible judgment alongside technical understanding. Activities should be authorized, safe, and grounded in clear learning goals.</p><div className="notice">Instructor biographies, organization credentials, and specific program claims will be added after they are verified by the project owner.</div></div>
  </InfoPage>;
}
