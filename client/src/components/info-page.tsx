import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export function InfoPage({ eyebrow, title, intro, children, contentClassName = "" }: { eyebrow: string; title: string; intro: string; children?: ReactNode; contentClassName?: string }) {
  return <div className="inner-page"><SiteHeader /><main id="main-content" className="page-main"><div className="page-eyebrow">{eyebrow}</div><h1>{title}</h1><p className="page-intro">{intro}</p>{contentClassName ? <div className={contentClassName}>{children}</div> : children}</main><SiteFooter /></div>;
}
