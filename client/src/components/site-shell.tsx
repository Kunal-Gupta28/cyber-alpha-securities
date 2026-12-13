import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { SiteNavigation } from "@/components/site-navigation";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Cyber Alpha Security home">
        <span className="brand-mark"><ShieldCheck size={19} strokeWidth={1.8} /></span>
        <span>CYBER ALPHA<span className="brand-sub">SECURITY</span></span>
      </Link>
      <SiteNavigation />
      <Link className="nav-cta" href="/training">Explore training <ArrowUpRight size={15} /></Link>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="brand" href="/">
          <span className="brand-mark"><ShieldCheck size={19} strokeWidth={1.8} /></span>
          <span>CYBER ALPHA<span className="brand-sub">SECURITY</span></span>
        </Link>
        <p>Build the clarity to protect what matters.</p>
      </div>
      <div className="footer-bottom">
        <span>© Cyber Alpha Security</span>
        <nav aria-label="Legal links">
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/cancellation-refund">Cancellation & refunds</Link>
        </nav>
      </div>
    </footer>
  );
}
