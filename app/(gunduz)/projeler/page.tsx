import type { Metadata } from "next";
import Link from "next/link";
import { groups, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projeler",
  description: "Oyunlar, kendi ihtiyacımdan doğan uygulamalar ve öğrenmek için kurduğum sistemler.",
  alternates: { canonical: "/projeler" },
};

export default function Projects() {
  return (
    <main id="icerik">
      <h1>Hepsi bir soruyla başladı</h1>
      <p className="intro">Her projenin ticari bir ürüne dönüşmesi gerekmiyor. Bazıları yalnızca merakımı gidermek için var.</p>
      {groups.map((g) => (
        <section key={g} className="group">
          <h2>{g}</h2>
          <ul>
            {projects.filter((p) => p.group === g).map((p) => (
              <li key={p.slug}>
                <Link className="project" href={`/projeler/${p.slug}`}>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
