import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatDate, getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Yazılar",
  description: "Yazılım, oyun geliştirme ve öğrenme üzerine notlar.",
  alternates: { canonical: "/yazilar" },
};

export default function Posts() {
  return (
    <main id="icerik">
      <h1>Atölye defteri</h1>
      <p className="intro">Öğrendiklerim, yaptığım hatalar ve oyunların perde arkası.</p>
      <Image className="shot banner" src="/atolye/defter.webp" width={1600} height={1200} sizes="92vw" preload alt="Lamba ışığındaki masada açık bir defter ve bilgisayar başında Kutay" />
      <ul className="posts">
        {getPosts().map((p) => (
          <li key={p.slug}>
            <h2><Link href={`/yazilar/${p.slug}`}>{p.title}</Link></h2>
            <p>{p.summary}</p>
            <time dateTime={p.date}>{formatDate(p.date)}</time>
          </li>
        ))}
      </ul>
    </main>
  );
}
