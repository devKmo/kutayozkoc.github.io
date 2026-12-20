"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { links, site } from "@/lib/site";

const nav = [
  ["/kariyer", "Kariyer"],
  ["/projeler", "Projeler"],
  ["/hakkimda", "Hakkımda"],
  ["/yazilar", "Yazılar"],
];

export function Header() {
  const path = usePathname();
  return (
    <header className="top">
      <Link className="mark" href="/" aria-label="KMO, ana sayfa">KMO</Link>
      <nav aria-label="Ana menü">
        {nav.map(([href, label]) => (
          <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bottom">
      <span>{site.name}, Ankara</span>
      <div>
        {links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
        <Link href="/">Atölyeye dön</Link>
      </div>
    </footer>
  );
}
