import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hakkımda",
  description: "Kutay Mehmet Özkoç'un eğitimi, kariyeri, çalışma biçimi ve yazılımın dışındaki hayatı.",
  alternates: { canonical: "/hakkimda" },
};

const toc = [
  ["kariyer", "Kariyer"],
  ["yaklasim", "Nasıl çalışırım"],
  ["atolye", "Atölye"],
  ["futbol", "Futbol"],
  ["oyunlar", "Oyunlar ve hikâyeler"],
  ["muzik", "Müzik"],
  ["sirada", "Sırada ne var"],
];

export default function About() {
  return (
    <main id="icerik">
      <h1>Tek bir unvana sığmayı hiç sevmedim</h1>
      <p className="intro">
        Bir gün bankacılık sistemlerinde verinin nasıl işlendiğini düşünürken, başka bir gün kendi fantastik evrenimi
        tasarlıyorum. Birbirinden uzak görünen bu parçaların ortak noktası merak etmek, öğrenmek ve üretmek.
      </p>
      <Image className="shot banner" src="/atolye/oda.webp" width={2400} height={1030} sizes="92vw" preload alt="Kutay'ın minyatür atölyesi: masa başında oyun oynayan Kutay, gitarlar, halı saha ve 3D yazıcı" />
      <div className="about">
        <nav className="toc" aria-label="Bu sayfada">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div>
          <section id="kariyer" className="prose">
            <h2>Kariyer</h2>
            <p>
              Başkent Üniversitesi&apos;nde bilgisayar mühendisliği okudum. Netaş ve Turkish Airlines Technology&apos;nin
              ardından bugün Garanti BBVA Technology&apos;de çalışıyorum. Ayrıntılar <Link href="/kariyer">kariyer sayfasında</Link>.
            </p>
          </section>

          <section id="yaklasim" className="prose">
            <h2>Nasıl çalışırım</h2>
            <p>
              Bir projeye başlarken teknolojinin popülerliğine değil, çözeceği probleme bakarım. Önce çalışan bir prototip
              çıkarır, sonra onu aşama aşama olgunlaştırırım.
            </p>
            <p>
              Kusursuz bir fikrin hiç hayata geçmemesindense, çalışan bir fikrin zamanla gelişmesini tercih ederim. Ama hızlı
              geliştirmeyi kalitesiz geliştirmeyle karıştırmam.
            </p>
            <p>
              Yapay zekâ araçlarını, teknik yönünü benim belirlediğim bir ekibin üyeleri gibi kullanıyorum. Bunu{" "}
              <Link href="/yazilar/yapay-zeka-bir-ekip-gibi">ayrı bir yazıda</Link> anlattım.
            </p>
          </section>

          <section id="atolye" className="prose">
            <h2>Atölye</h2>
            <Image className="shot" src="/atolye/uretim.webp" width={1600} height={1200} sizes="(max-width: 899px) 100vw, 42rem" alt="Baskı yapan 3D yazıcı, akvaryum ve yerde dolaşan robot araba" />
            <p>
              Elegoo Centauri Carbon 2 ile özel parçalar, figürler ve prototipler basıyorum. Blender&apos;da model düzenliyor,
              mesh onarımı, dolgu geometrisi ve dayanıklılıkla uğraşıyorum.
            </p>
            <p>
              Arduino Uno ile dört tekerlekli robot araba prototipleri kuruyor, yazılımın fiziksel dünyayla nasıl konuştuğunu
              öğreniyorum. Arada tatlı su akvaryumumun bakımı var.
            </p>
          </section>

          <section id="futbol" className="prose">
            <h2>Futbol</h2>
            <Image className="shot" src="/atolye/saha.webp" width={1600} height={1200} sizes="(max-width: 899px) 100vw, 42rem" alt="Masa üstünde yediye yedi halı saha maçı" />
            <p>
              Sıkı bir Beşiktaş taraftarıyım. Futbolu skordan çok taktik, takım kimyası ve kulüp kültürü üzerinden izlerim.
              Ankara&apos;da maça gitmeyi severim, bazen kendi tribün bestelerimi de yazarım.
            </p>
            <p>
              Düzenli halı saha maçları organize ediyorum. Bu uğraş sonunda iki yazılıma dönüştü:{" "}
              <Link href="/projeler/teamcreator">TeamCreator</Link> ve <Link href="/projeler/carpet-league">Carpet League</Link>.
              Basketbolda ise oyun kurucuyum. Boş günlerde bisikletle Mogan ve Eymir.
            </p>
          </section>

          <section id="oyunlar" className="prose">
            <h2>Oyunlar ve hikâyeler</h2>
            <p>
              Uzun yıllardır League of Legends oynuyorum, çoğunlukla support. Thresh sevdiğim şampiyonlardan. World of Warcraft
              ve Path of Exile&apos;ın ilerleme sistemleri ise kendi RPG projelerimin ilham kaynağı.
            </p>
            <p>
              Artık oyunlara yalnızca oyuncu gözüyle bakamıyorum. Kamera açısı, animasyon, savaş sistemi ve ses tasarımı
              oynarken incelediğim şeyler.
            </p>
            <p>
              <cite>Secret of the Chaos</cite> adlı D&amp;D kampanyamın yazarı ve Dungeon Master&apos;ıyım. İyi bir oyun yalnızca
              çalışan mekaniklerden değil, oyuncunun kendini içinde hissettiği dünyalardan oluşuyor.
            </p>
          </section>

          <section id="muzik" className="prose">
            <h2>Müzik</h2>
            <Image className="shot" src="/atolye/masa-disi.webp" width={1600} height={1200} sizes="(max-width: 899px) 100vw, 42rem" alt="Duvarda asılı bağlama ve elektro gitar, önünde zar masası" />
            <p>
              Elektro gitar, bağlama ve piyanoyla müzik teorisi öğreniyorum. Müziğin duygusunu olduğu kadar matematiğini de
              seviyorum: modlar, akor yürüyüşleri, makamlar.
            </p>
            <p>
              Kısa sap bağlamada Sarı Gelin ve Çökertme, gitarda melodik sololar ve doğaçlama çalışıyorum. Barış Manço&apos;dan
              Radiohead&apos;e, Ceza&apos;dan Vangelis&apos;e uzanan dağınık bir dinleme listem var.
            </p>
          </section>

          <section id="sirada" className="prose">
            <h2>Sırada ne var</h2>
            <p>
              KMO Game Studio&apos;yu kendine özgü dünyalar kuran bağımsız bir stüdyo olarak büyütmek istiyorum. Yanında dağıtık
              sistemler, otonom geliştirme araçları, Unreal Engine 5 ve müzik prodüksiyonu var. Bir de İspanyolca.
            </p>
            <p>
              Uzun vadede yalnızca başkalarının kurduğu sistemlerin parçası olmak değil, insanların kullanmaktan keyif aldığı
              kendi ürünlerimi yapmak istiyorum.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
