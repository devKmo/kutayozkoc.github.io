import type { Metadata, Viewport } from "next";
import { Figtree, Mona_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { links, site } from "@/lib/site";
import "./globals.css";

const display = Mona_Sans({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-mona" });
const text = Figtree({ subsets: ["latin", "latin-ext"], variable: "--font-figtree" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} (KMO)`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", locale: "tr_TR", siteName: site.name, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Kutay Mehmet Özkoç'un minyatür atölyesi" }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#5a0c17" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.nick,
  url: site.url,
  jobTitle: "Expert Software Engineer",
  worksFor: { "@type": "Organization", name: "Garanti BBVA Technology" },
  address: { "@type": "PostalAddress", addressLocality: "Ankara", addressCountry: "TR" },
  alumniOf: "Başkent Üniversitesi",
  sameAs: links.filter((l) => l.href.startsWith("http")).map((l) => l.href),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className={`${display.variable} ${text.variable}`}>
      <body>
        <a className="skip" href="#icerik">İçeriğe geç</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
