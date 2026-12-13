import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = { title: "Training" };

const courses = [
  {
    label: "PATHWAY / 01",
    title: "OACP training",
    status: "PROGRAM DETAILS IN DEVELOPMENT",
    summary: "A guided study route for learners exploring the OACP pathway. We’ll keep the supplied acronym as written until its official course information is confirmed.",
    audience: "For learners who want to explore and prepare for the OACP pathway. Eligibility and entry requirements will be published once they are verified.",
    focus: ["Confirmed pathway scope", "Study structure and preparation approach", "Course level and learning outcomes"],
    details: "The syllabus, prerequisites, schedule, teaching format, and any assessment details are not confirmed yet. We’ll publish the verified information before enrollment opens.",
  },
  {
    label: "PATHWAY / 02",
    title: "Cyber-security foundations",
    status: "FOUNDATION PATHWAY",
    summary: "A structured introduction to digital risk and the habits that support safer choices online. It is intended to make essential concepts easier to understand before learners move into more specialized topics.",
    audience: "A starting point for new learners, or for anyone who wants a clearer, more organized understanding of everyday cyber-security concepts.",
    focus: ["Recognizing digital risk and common threat patterns", "Safer account, device, and information habits", "Making thoughtful, privacy-aware decisions"],
    details: "These are overview areas, not a finalized syllabus. Exact lessons, level, prerequisites, format, instructor information, and pricing will be listed with the course when confirmed.",
  },
  {
    label: "PATHWAY / 03",
    title: "Practical security skills",
    status: "PLANNED LEARNING PATH",
    summary: "A planned next step for connecting security concepts to realistic decisions. Learning activities are intended to help learners examine a situation, consider safer options, and explain their reasoning.",
    audience: "For learners who want to extend their foundational understanding through applied examples. Any required prior knowledge will be stated on the course page.",
    focus: ["Spotting relevant risks in a scenario", "Comparing safe, authorized response options", "Reflecting on decisions and when to escalate"],
    details: "The activities, course format, instructor, availability, and prerequisites have not been finalized. Any hands-on practice will be clearly scoped to authorized learning environments.",
  },
];

export default function TrainingPage() {
  return <InfoPage eyebrow="LEARNING / PATHWAYS" title="Choose your learning path." intro="Explore guided options in OACP and cyber-security. Compare who each pathway is designed for, its learning focus, and which details are still being confirmed." contentClassName="page-content training-content">
    <div className="training-grid">{courses.map((course) => <article className="training-card" key={course.label}>
      <div className="training-card-head"><small>{course.label}</small><span>{course.status}</span></div>
      <h2>{course.title}</h2>
      <p className="training-summary">{course.summary}</p>
      <div className="training-detail-grid">
        <section><h3>Who it’s for</h3><p>{course.audience}</p></section>
        <section><h3>Learning focus</h3><ul>{course.focus.map((item) => <li key={item}>{item}</li>)}</ul></section>
      </div>
      <p className="training-detail-note"><b>Course information</b>{course.details}</p>
      <Link href="/student-access">View student access <ArrowUpRight size={14} /></Link>
    </article>)}</div>
    <aside className="training-next-steps" id="course-details">
      <div><span>BEFORE ENROLLMENT</span><h2>Know what you’re signing up for.</h2></div>
      <p>Each course page will show its confirmed syllabus, prerequisites, teaching format, instructor details, access terms, and price. If a detail is still being finalized, we’ll label it clearly so you can make an informed choice.</p>
    </aside>
  </InfoPage>;
}
