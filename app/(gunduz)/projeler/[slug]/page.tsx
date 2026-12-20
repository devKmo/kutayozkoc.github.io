import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.name, description: p.summary, alternates: { canonical: `/projeler/${slug}` } } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <main id="icerik">
      <h1>{p.name}</h1>
      <p className="intro">{p.summary}</p>
      <div className="detail">
        <div className="prose">
          {p.image && <Image className="shot" src={p.image.src} width={1600} height={1200} sizes="(max-width: 899px) 100vw, 42rem" alt={p.image.alt} />}
          <p className="ask">{p.question}</p>
          {p.body.map((t) => <p key={t}>{t}</p>)}
          {p.focus && (
            <>
              <h2>Üzerinde çalıştıklarım</h2>
              <ul>{p.focus.map((f) => <li key={f}>{f}</li>)}</ul>
            </>
          )}
        </div>
        <aside className="facts">
          {p.status && (<><h2>Durum</h2><p>{p.status}</p></>)}
          <h2>Teknolojiler</h2>
          <ul>{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        </aside>
      </div>
      <div className="next">
        <Link href={`/projeler/${next.slug}`}>Sonraki proje: {next.name}</Link>
        <Link href="/projeler">Bütün projeler</Link>
      </div>
    </main>
  );
}
