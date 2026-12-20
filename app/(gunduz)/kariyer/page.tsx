import type { Metadata } from "next";
import Image from "next/image";
import { internships, jobs, school, skills } from "@/lib/career";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kariyer ve eğitim",
  description: "Kutay Mehmet Özkoç'un bankacılık, havacılık ve savunma sanayiindeki yazılım deneyimi ve eğitimi.",
  alternates: { canonical: "/kariyer" },
};

export default function Career() {
  return (
    <main id="icerik">
      <h1>Bankacılık, havacılık, savunma sanayii</h1>
      <p className="intro">
        Yaklaşık beş yıldır hata kaldırmayan sektörlerde yazılım geliştiriyorum. Kod yazmanın yanında ekip yönetmeyi, teknik
        karar almayı ve iş ihtiyacını mühendislik çözümüne çevirmeyi öğrendim.
      </p>
      <p className="reach">
        {links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
      </p>
      <Image className="shot banner" src="/atolye/kariyer.webp" width={2000} height={1125} sizes="92vw" preload alt="Kutay çalışma masasında bilgisayar başında, raftaki ödül ve duvardaki diploma" />

      <section className="career" aria-labelledby="is">
        <h2 id="is">İş hayatım</h2>
        {jobs.map((j) => (
          <article key={j.company} className="job">
            <header>
              <h3>{j.company}</h3>
              <p>{j.field}</p>
              <ol className="roles">
                {j.roles.map((r) => <li key={r.title}><strong>{r.title}</strong><span>{r.dates}</span></li>)}
              </ol>
              {j.award && <p className="award">{j.award}</p>}
            </header>
            <div className="prose">
              {j.body.map((t) => <p key={t}>{t}</p>)}
              <ul>{j.work.map((w) => <li key={w}>{w}</li>)}</ul>
              <p className="stack">{j.stack.join(", ")}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="career" aria-labelledby="staj">
        <h2 id="staj">Stajlarım</h2>
        {internships.map((i) => (
          <article key={i.company} className="job small">
            <header>
              <h3>{i.company}</h3>
              <p>{i.dates}</p>
            </header>
            <div className="prose"><p>{i.body}</p></div>
          </article>
        ))}
      </section>

      <section className="career" aria-labelledby="okul">
        <h2 id="okul">Okulum</h2>
        <article className="job">
          <header>
            <h3>{school.name}</h3>
            <p>{school.degree}</p>
            <p>{school.years}</p>
          </header>
          <div className="prose">
            <p>{school.body}</p>
            <ul>{school.topics.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </article>
      </section>

      <section className="career" aria-labelledby="yetkinlikler">
        <h2 id="yetkinlikler">Yetkinlikler</h2>
        <dl className="skills">
          {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </section>
    </main>
  );
}
