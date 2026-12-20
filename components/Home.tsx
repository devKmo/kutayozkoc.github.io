"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { PostMeta } from "@/lib/posts";
import { links } from "@/lib/site";
import { balance, positionNames, reroll, samplePlayers, total, unfairSplit, type Player } from "@/lib/teams";
import type { ChapterId } from "./scene/chapters";

const Workshop = dynamic(() => import("./scene/Workshop"), { ssr: false });

/** 3D sahne çökerse sayfa sabit görselle yaşamaya devam eder. */
class SceneBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError = () => ({ failed: true });
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function canRun3D() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData || (nav.deviceMemory ?? 8) <= 2) return false;
  const gl = document.createElement("canvas").getContext("webgl2");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return gl !== null;
}

function Chapter({ id, children, className = "" }: { id: ChapterId; children: ReactNode; className?: string }) {
  return (
    <section id={id} data-chapter className={`chapter ${className}`}>
      <div className="chapter-body">{children}</div>
    </section>
  );
}

function TeamSheet({ name, shirt, team, players }: { name: string; shirt: string; team: number[]; players: Player[] }) {
  return (
    <div className="sheet">
      <h3>
        <span className={`shirt ${shirt}`} aria-hidden="true" />
        {name}
        <strong>{total(players, team)}</strong>
      </h3>
      <ul>
        {team.map((i) => (
          <li key={players[i].name}>
            <span>{players[i].name}</span>
            <span className="pos">{positionNames[players[i].pos]}</span>
            <b>{players[i].rating}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Home({ posts }: { posts: PostMeta[] }) {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [mode, setMode] = useState<"pending" | "live" | "still">("pending");
  const [ready, setReady] = useState(false);
  const [exploring, setExploring] = useState(true);
  const [players, setPlayers] = useState(samplePlayers);
  const [split, setSplit] = useState(() => unfairSplit(samplePlayers));
  const balanced = split.tried > 1;

  useEffect(() => setMode(canRun3D() ? "live" : "still"), []);

  useEffect(() => {
    const measure = () => {
      const mid = innerHeight / 2;
      const centers = [...root.current!.querySelectorAll("[data-chapter]")].map((el) => {
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      let p = centers.length - 1;
      if (mid <= centers[0]) p = 0;
      else
        for (let i = 0; i < centers.length - 1; i++)
          if (mid < centers[i + 1]) {
            p = i + (mid - centers[i]) / (centers[i + 1] - centers[i]);
            break;
          }
      progress.current = p;
      setExploring(p < 0.35);
    };
    measure();
    addEventListener("scroll", measure, { passive: true });
    addEventListener("resize", measure);
    return () => {
      removeEventListener("scroll", measure);
      removeEventListener("resize", measure);
    };
  }, []);

  const visit = useCallback((id: ChapterId) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const shuffle = () => {
    const next = reroll(players);
    setPlayers(next);
    setSplit(unfairSplit(next));
  };

  return (
    <main ref={root} id="icerik" className="home">
      <div className={`stage ${ready ? "is-ready" : ""} ${exploring ? "" : "is-reading"}`} aria-hidden="true">
        {mode === "still" && (
        <picture>
          <source media="(max-width: 899px)" srcSet="/atolye-dikey.webp" />
          <img src="/atolye.webp" alt="" fetchPriority="high" />
        </picture>
        )}
        {mode === "live" && (
          <SceneBoundary onFail={() => setMode("still")}>
            <div className="canvas">
              <Workshop progress={progress} players={players} split={split} exploring={exploring} onVisit={visit} onReady={() => setReady(true)} />
            </div>
          </SceneBoundary>
        )}
      </div>

      <Chapter id="giris" className="hero">
        <h1>Bunun için neden bir uygulama geliştirmiyorum?</h1>
        <p className="lead">
          Ben Kutay Mehmet Özkoç. Garanti BBVA Technology&apos;de Expert Software Engineer olarak çalışıyorum. Öncesinde
          Turkish Airlines Technology ve Netaş&apos;ta yazılım geliştirdim. Akşamları KMO adıyla kendi oyunlarımı yapıyorum.
        </p>
        <div className="actions">
          <a className="button" href="#kariyer" onClick={(e) => { e.preventDefault(); visit("kariyer"); }}>İş hayatımı gör</a>
          <Link className="button quiet" href="/projeler">Projelere bak</Link>
        </div>
      </Chapter>

      <Chapter id="kariyer">
        <h2>Gündüzleri, durmaması gereken sistemler</h2>
        <p>
          Yaklaşık beş yıldır bankacılık, havacılık ve savunma sanayii için yazılım geliştiriyorum. Bazen asıl mühendislik,
          çalışan bir sistemi bozmadan geleceğe hazırlamak.
        </p>
        <ul className="jobs">
          <li>
            <h3>Garanti BBVA Technology</h3>
            <p>2024&apos;ten bugüne, Expert Software Engineer. CRM, backend modernizasyonu ve mainframe. Spot Award ödülü.</p>
          </li>
          <li>
            <h3>Turkish Airlines Technology</h3>
            <p>2022–2024. Kargo, promosyon, biletleme ve dijital pazarlama sistemleri.</p>
          </li>
          <li>
            <h3>Netaş</h3>
            <p>2021–2022. Savunma sanayii için coğrafi bilgi sistemleri.</p>
          </li>
          <li>
            <h3>Başkent Üniversitesi</h3>
            <p>Bilgisayar mühendisliği, 2017–2021.</p>
          </li>
        </ul>
        <Link className="text-link" href="/kariyer">İş hayatım ve okulum</Link>
      </Chapter>

      <Chapter id="uzmanlik">
        <h2>İşte en çok bunları yapıyorum</h2>
        <ul className="jobs">
          <li>
            <h3>Backend modernizasyonu</h3>
            <p>Çalışan sistemi durdurmadan, feature flag ile adım adım dönüştürmek. Java, Spring Boot, Spring Batch.</p>
          </li>
          <li>
            <h3>Kurumsal veri</h3>
            <p>Müşteri ve konum verisi, toplu işleme, mainframe süreçleri. Oracle, ODI, PostGIS, JCL, PL/I.</p>
          </li>
          <li>
            <h3>Web ve mobil</h3>
            <p>Kurumsal ekranlardan mobil uygulamalara. React, Next.js, TypeScript, Flutter.</p>
          </li>
          <li>
            <h3>Ekip ve kalite</h3>
            <p>Scrum Master&apos;lık, gereksinim analizi, kod inceleme ve birim testleri. JUnit, Mockito.</p>
          </li>
        </ul>
        <Link className="text-link" href="/kariyer#yetkinlikler">Kullandığım bütün teknolojiler</Link>
      </Chapter>

      <Chapter id="oyun">
        <h2>Akşamları aynı ekranda başka evrenler</h2>
        <p>Oyun oynamak bir yerden sonra yetmedi. Nasıl yapıldıklarını merak ettim ve KMO Game Studio&apos;yu kurdum.</p>
        <ul className="games">
          <li>
            <h3><Link href="/projeler/tempest-vanguard">Tempest Vanguard</Link></h3>
            <p>Uzayda geçen bir hayatta kalma ve roguelite oyunu. Google Play&apos;de kapalı testte.</p>
          </li>
          <li>
            <h3><Link href="/projeler/albasan-online">Albasan Online</Link></h3>
            <p>Karanlık bir fantastik evrende geçen, izometrik bir MMORPG. Geliştirmesi sürüyor.</p>
          </li>
        </ul>
      </Chapter>

      <Chapter id="saha" className="wide">
        <h2>Adil takım kurmak sandığından zor</h2>
        <p>
          Düzenli halı saha maçı organize ediyorum ve kadroları dengelemek için TeamCreator&apos;ı yazdım. Şu an masadaki kadro
          adil değil, düzeltmek sende.
        </p>
        <div className="actions">
          <button type="button" className="button" onClick={() => setSplit(balance(players))} disabled={balanced}>Takımları dengele</button>
          <button type="button" className="button quiet" onClick={shuffle}>Yeni oyuncular getir</button>
        </div>
        <p className="verdict" aria-live="polite">
          {balanced
            ? `${split.tried.toLocaleString("tr-TR")} kadro denendi. ${split.diff === 0 ? "İki takım tam eşit." : `Aradaki fark artık ${split.diff} puan.`}`
            : `Aradaki fark ${split.diff} puan.`}
        </p>
        <div className="sheets">
          <TeamSheet name="Beyaz" shirt="white" team={split.a} players={players} />
          <TeamSheet name="Siyah" shirt="black" team={split.b} players={players} />
        </div>
        <Link className="text-link" href="/projeler/teamcreator">TeamCreator&apos;ın hikâyesi</Link>
      </Chapter>

      <Chapter id="uretim">
        <h2>Ekrandan çıkıp masaya düşen fikirler</h2>
        <p>
          Dijitalde tasarladığım bir nesnenin elime alabildiğim bir parçaya dönüşmesi beni hâlâ heyecanlandırıyor. 3D yazıcıda
          figürler ve prototipler basıyor, Arduino ile robot arabalar kuruyorum.
        </p>
        <Link className="text-link" href="/hakkimda#atolye">Atölyede neler var</Link>
      </Chapter>

      <Chapter id="masa-disi">
        <h2>Bir elde gitar, diğerinde yirmi yüzlü zar</h2>
        <p>
          Elektro gitarda doğaçlama, bağlamada Sarı Gelin ve Çökertme çalışıyorum. Bir gün kendi oyunlarımın müziğini de
          yazmak istiyorum.
        </p>
        <p>
          Masada ise <cite>Secret of the Chaos</cite> var. Hem yazarı hem Dungeon Master&apos;ı olduğum D&amp;D kampanyam. İyi bir
          dünyanın nasıl kurulduğunu en çok orada öğreniyorum.
        </p>
        <Link className="text-link" href="/hakkimda#muzik">Müzik ve hikâyeler</Link>
      </Chapter>

      <Chapter id="defter">
        <h2>Olanları da olmayanları da yazıyorum</h2>
        <p>Bir ürünün nasıl geliştirildiği, çoğu zaman ürünün kendisi kadar değerli bir hikâye.</p>
        <ul className="notes">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/yazilar/${p.slug}`}>{p.title}</Link>
              <p>{p.summary}</p>
            </li>
          ))}
        </ul>
        {links.length > 0 && (
          <div id="iletisim" className="contact">
            <h3>Bana yaz</h3>
            {links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
          </div>
        )}
      </Chapter>
    </main>
  );
}
