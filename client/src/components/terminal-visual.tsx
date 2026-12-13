"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDownToLine, Circle, LockKeyhole, ShieldCheck } from "lucide-react";

export function TerminalVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="terminal-window"
      initial={reduceMotion ? false : { opacity: 0, y: 22, rotate: 1.2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      aria-label="Illustrative training terminal, not a live security scan"
    >
      <div className="terminal-bar">
        <div className="terminal-dots" aria-hidden="true"><Circle /><Circle /><Circle /></div>
        <span>FIELD_NOTES / 001</span>
        <span className="terminal-live"><i /> SESSION READY</span>
      </div>
      <div className="terminal-content">
        <div className="terminal-kicker"><span>01</span> FOUNDATIONS / SECURITY MINDSET</div>
        <div className="terminal-title">Think clearly.<br /><em>Defend confidently.</em></div>
        <div className="terminal-code">
          <p><span>01</span> <b>$</b> map the attack surface</p>
          <p><span>02</span> <b>$</b> question every signal</p>
          <p className="code-done"><span>03</span> <b>$</b> make security a habit<span className="cursor" /></p>
        </div>
        <div className="terminal-status">
          <div className="status-icon"><ShieldCheck size={17} /></div>
          <div><small>LEARNING MODE</small><strong>Curious by design</strong></div>
          <LockKeyhole size={15} className="lock-icon" />
        </div>
      </div>
      <div className="terminal-stamp"><ArrowDownToLine size={12} /> PRACTICE / REFLECT / REPEAT</div>
      <span className="visual-index">FIG 01 — A SAFER WAY TO THINK</span>
    </motion.div>
  );
}

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
