"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["Training", "/training"],
  ["Our approach", "/about"],
  ["Student access", "/student-access"],
] as const;

export function SiteNavigation() {
  const pathname = usePathname();

  return (
    <nav className="desktop-nav" aria-label="Main navigation">
      {links.map(([label, href]) => {
        const active = pathname === href;
        return <Link key={href} href={href} aria-current={active ? "page" : undefined}>{label}</Link>;
      })}
    </nav>
  );
}
