import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Fingerprint, ScanEye, Shield, ShieldCheck, Signal, Terminal } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { CyberModel } from "@/components/cyber-model";
import { Reveal } from "@/components/terminal-visual";

const pathways = [
  { id: "01", icon: Shield, title: "OACP training", text: "Structured learning for people exploring the OACP pathway. Course details and eligibility will be published as they are confirmed." },
  { id: "02", icon: ScanEye, title: "Cyber-security foundations", text: "Understand the core ideas behind digital risk, safer systems, and thoughtful security practice." },
  { id: "03", icon: Fingerprint, title: "Practical learning", text: "Build knowledge step by step with guided video lessons and exercises designed for real understanding." },
];

export default function Home() {
  return (
    <>
      <div className="hero-shell">
        <SiteHeader />
        <main id="main-content">
          <section className="hero section-wrap">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> SECURITY EDUCATION / BUILT FOR WHAT’S NEXT</div>
              <h1>Learn to see<br />what others <span>miss.</span></h1>
              <p className="hero-description">Security starts with a way of thinking. Build the knowledge, confidence, and practical habits to move through a more connected world with care.</p>
              <div className="hero-actions">
                <Link className="button-primary" href="/training">Explore training <ArrowUpRight size={16} /></Link>
                <Link className="text-link" href="/about">How we teach <ArrowRight size={15} /></Link>
              </div>
              <div className="hero-proof"><div className="proof-icon"><ShieldCheck size={17} /></div><span>Clear learning. Thoughtful practice.<br /><b>Security that starts with you.</b></span></div>
            </div>
            <CyberModel />
            <a href="#approach" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          </section>
        </main>
      </div>

      <section className="manifesto" id="approach">
        <div className="section-wrap manifesto-grid">
          <div className="section-label"><Signal size={14} /> OUR POINT OF VIEW</div>
          <Reveal><p className="manifesto-copy">The strongest defense isn’t a tool.<br />It’s <span>knowing what to look for.</span></p></Reveal>
          <p className="manifesto-note">We make complex security ideas easier to understand—one focused lesson, one useful skill, one better question at a time.</p>
        </div>
      </section>

      <section className="pathways section-wrap">
        <div className="section-heading">
          <div><div className="section-label"><Terminal size={14} /> TRAINING PATHWAYS</div><h2>Start with curiosity.<br /><span>Build real capability.</span></h2></div>
          <p>Purposeful, guided learning for a changing digital world. Start with the fundamentals and grow at your own pace.</p>
        </div>
        <div className="pathway-list">
          {pathways.map(({ id, icon: Icon, title, text }) => (
            <Reveal key={id} className="pathway-row">
              <span className="pathway-id">{id}</span><span className="pathway-icon"><Icon size={19} strokeWidth={1.5} /></span>
              <div className="pathway-copy"><h3>{title}</h3><p>{text}</p></div>
              <ArrowUpRight className="pathway-arrow" size={19} />
            </Reveal>
          ))}
        </div>
        <div className="pathway-end"><span>MORE PATHS. MORE CONFIDENCE.</span><Link href="/training">View training <ArrowRight size={15} /></Link></div>
      </section>

      <section className="journey-band" aria-labelledby="journey-title">
        <div className="section-wrap journey-layout">
          <div className="journey-intro">
            <div className="section-label"><Signal size={14} /> THE LEARNING JOURNEY</div>
            <h2 id="journey-title">Understand the why.<br /><span>Practice the how.</span></h2>
            <p>Security can feel like a lot of unfamiliar terms. A useful learning path gives each idea context, then makes space to apply it and ask better questions.</p>
            <Link className="text-link" href="/about">More about our approach <ArrowRight size={15} /></Link>
          </div>
          <ol className="journey-steps">
            <li><span>01 / ORIENT</span><div><h3>Start with the situation</h3><p>See where a security idea fits in everyday digital life or in the pathway you are exploring.</p></div></li>
            <li><span>02 / UNDERSTAND</span><div><h3>Build the core concept</h3><p>Break down the language and principles so you can recognize what matters and why.</p></div></li>
            <li><span>03 / APPLY</span><div><h3>Put learning into practice</h3><p>Use guided examples and reflection to connect a concept to a practical decision.</p></div></li>
            <li><span>04 / CONTINUE</span><div><h3>Keep building confidence</h3><p>Carry useful habits forward and identify the next area you want to understand.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="faq-section section-wrap" aria-labelledby="faq-title">
        <div className="faq-heading">
          <div className="section-label"><Terminal size={14} /> BEFORE YOU BEGIN</div>
          <h2 id="faq-title">A few useful<br /><span>things to know.</span></h2>
          <p>We’ll publish verified course information as each pathway is finalized. Here’s what is clear so far.</p>
        </div>
        <div className="faq-list">
          <details><summary>What does OACP mean here?</summary><p>OACP is the course acronym supplied for this training pathway. We’ll keep the acronym as provided and publish its confirmed scope and requirements when available.</p></details>
          <details><summary>Do I need a cyber-security background?</summary><p>The foundations pathway is intended as an accessible starting point. Any prerequisites for a specific course will be listed with that course before enrollment.</p></details>
          <details><summary>What will a course include?</summary><p>Course pages will explain the verified topics, format, instructor information, level, access terms, and any prerequisites. Details that have not been confirmed are not presented as promises.</p></details>
          <details><summary>Can I access course lessons now?</summary><p>The learner area is being prepared. Student access and enrollment will become available when courses are ready to open.</p></details>
        </div>
      </section>

      <section className="learning-band">
        <Reveal className="section-wrap learning-grid">
          <div className="learning-code">[ LEARN / APPLY / GROW ]<div className="orbit-mark" aria-hidden="true"><span className="orbit-scan" /><div /><div /><div /></div></div>
          <div><div className="section-label"><span className="eyebrow-line" /> YOUR NEXT STEP</div><h2>Good security is<br />a <span>practice.</span></h2><p>Build your foundation through clear instruction, focused practice, and a learning experience designed to keep you moving forward.</p><Link className="button-primary" href="/training">Find your starting point <ArrowUpRight size={16} /></Link></div>
        </Reveal>
      </section>

      <section className="student-cta section-wrap">
        <div className="student-cta-content"><div className="section-label"><ShieldCheck size={14} /> FOR LEARNERS</div><h2>Your learning,<br /><span>all in one place.</span></h2><p>Have course access already? Pick up where you left off in the learner portal.</p><Link className="button-secondary" href="/student-access">Go to student access <ArrowRight size={15} /></Link></div>
        <div className="student-code" aria-hidden="true"><span>ACCESS / LEARNING_PORTAL</span><pre>{`$ authenticate learner\n> verify enrollment\n> load course library\n> resume learning_`}</pre><div><i /> PORTAL PREVIEW</div></div>
      </section>
      <SiteFooter />
    </>
  );
}
