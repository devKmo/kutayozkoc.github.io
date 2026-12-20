import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getPost, getSlugs } from "@/lib/posts";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getSlugs().map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/yazilar/${slug}` },
    openGraph: { type: "article", title: p.title, description: p.summary, publishedTime: p.date, authors: [site.name], images: ["/og.jpg"] },
  };
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  return (
    <main id="icerik">
      <article>
        <h1>{p.title}</h1>
        <p className="intro">{p.summary}</p>
        <time dateTime={p.date}>{formatDate(p.date)}</time>
        {/* İçerik yalnızca depodaki Markdown dosyalarından gelir. */}
        <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
      </article>
      <div className="next"><Link href="/yazilar">Bütün yazılar</Link></div>
    </main>
  );
}
