export type Group = "Oyunlar" | "Kendi ihtiyacımdan doğanlar" | "Öğrenmek için kurduklarım";

export type Project = {
  slug: string;
  name: string;
  group: Group;
  summary: string;
  question: string;
  body: string[];
  focus?: string[];
  stack: string[];
  status?: string;
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    slug: "tempest-vanguard",
    name: "Tempest Vanguard",
    group: "Oyunlar",
    summary: "Uzayda geçen, üç boyutlu bir hayatta kalma ve roguelite oyunu.",
    question: "Bir oyun, fikir olmaktan çıkıp mağazaya nasıl girer?",
    body: [
      "Tempest Vanguard'da aksiyon, hayatta kalma, ilerleme sistemleri ve tekrar oynanabilirlik üzerine yoğunlaştım.",
      "Benim için yalnızca bir oyun projesi değil. Bir oyunun fikir aşamasından mobil mağazadaki test sürecine kadar uzanan bütün ürün yaşam döngüsünü deneyimlediğim bir çalışma.",
    ],
    stack: ["Unity", "C#", "Google Play"],
    status: "Kasım 2026'da Google Play'de kapalı teste girdi.",
  },
  {
    slug: "albasan-online",
    name: "Albasan Online",
    group: "Oyunlar",
    summary: "Karanlık bir fantastik evrende geçen, izometrik ve çok oyunculu rol yapma oyunu.",
    question: "Bir MMORPG'yi ayakta tutan şey oyun motoru mu, yoksa arkasındaki her şey mi?",
    body: [
      "Albasan Online, 2D bir WebGL prototipi olarak başladı. Sonra Godot 4 üzerinde üç boyutlu bir mimariye taşındı.",
      "Bir MMORPG geliştirmek yalnızca oyun motoru bilmekten ibaret değil. Ağ programlama, sunucu güvenilirliği, durum senkronizasyonu, veri kalıcılığı, oyun ekonomisi ve oyuncu davranışı aynı yerde buluşuyor.",
    ],
    focus: [
      "Çok oyunculu sunucu mimarisi ve karakter senkronizasyonu",
      "Gerçek zamanlı savaş, üç boyutlu yetenek efektleri ve ragdoll fiziği",
      "Karakterin üzerinde görünen silah ve zırhlar",
      "Zindanlar, eşya ve karakter gelişimi",
      "100 eşzamanlı oyuncuyu hedefleyen kapasite çalışmaları",
    ],
    stack: ["Godot 4", "WebGL", "DomMMO"],
    status: "Geliştirmesi sürüyor.",
  },
  {
    slug: "teamcreator",
    name: "TeamCreator",
    group: "Kendi ihtiyacımdan doğanlar",
    summary: "Halı saha kadrolarını oyuncuların özelliklerine göre dengeleyen araç.",
    question: "Halı sahada iki takım gerçekten denk olabilir mi?",
    body: [
      "Ankara'da düzenli halı saha maçı organize ediyorum. Takımları dengeli kurmak sandığınızdan zor bir kombinatorik problem.",
      "TeamCreator, 7'ye 7 kadroları oyuncuların özelliklerine göre dengeliyor ve dizilişi terminalde ASCII bir saha üzerinde gösteriyor. Algoritmaların sosyal problemlere nasıl uygulanabileceğini gösteren, küçük ama sevdiğim projelerimden biri.",
      "Ana sayfadaki masa üstü saha, aynı fikrin tarayıcıda çalışan hâli.",
    ],
    stack: ["Python", "Kombinatoryal optimizasyon"],
    image: { src: "/atolye/saha.webp", alt: "Masa üstünde yediye yedi halı saha" },
  },
  {
    slug: "carpet-league",
    name: "Carpet League",
    group: "Kendi ihtiyacımdan doğanlar",
    summary: "Düzenli halı saha maçları için oyuncu, puan ve kadro yönetimi.",
    question: "Halı sahanın neden bir ligi olmasın?",
    body: [
      "Düzenli olarak organize ettiğim futbol maçlarını daha sistematik hâle getirme fikrinden doğdu. Oyuncu puanlarını, mevkileri, kadroları ve takım dengelerini tek yerde topluyor.",
    ],
    stack: ["Spring Boot", "PostgreSQL"],
  },
  {
    slug: "dijital-davetiye",
    name: "Dijital düğün davetiyesi",
    group: "Kendi ihtiyacımdan doğanlar",
    summary: "Kendi düğünüm için yazdığım davetiye ve oturma düzeni uygulaması.",
    question: "Davetiyeyi hazır almak yerine neden kendim yazmayayım?",
    body: [
      "Hayatımdaki önemli bir anı kendi emeğimle özel kılmak istedim. Davetiyeyi sıfırdan geliştirdim, QR kodla açılır hâle getirdim ve oturma düzenini de içine ekledim.",
    ],
    stack: ["Web", "Vercel", "QR kod"],
  },
  {
    slug: "cal-calculator",
    name: "Cal Calculator",
    group: "Kendi ihtiyacımdan doğanlar",
    summary: "Kalori ve kilo takibi için kişisel mobil uygulama.",
    question: "Kendi takibimi neden başkasının uygulamasına göre yapayım?",
    body: [
      "Günlük yaşamımdaki takip ihtiyacını dijital bir ürüne dönüştürdüm. Kalori takibi, günlük kayıtlar, kilo değişim grafikleri ve tartılma bildirimleri içeriyor.",
    ],
    stack: ["Flutter", "Firebase"],
  },
  {
    slug: "kelime-kartlari",
    name: "Kelime kartları",
    group: "Kendi ihtiyacımdan doğanlar",
    summary: "İspanyolca öğrenirken kullandığım kelime çalışma uygulaması.",
    question: "İspanyolca kelimeleri kendi düzenimle nasıl çalışırım?",
    body: [
      "İspanyolca öğrenme sürecimde kendi çalışma düzenime göre geliştirdim. Teknolojiyi yalnızca iş için değil, kendi öğrenmemi desteklemek için de kullanıyorum.",
    ],
    stack: ["React", "TypeScript"],
  },
  {
    slug: "school-management-system",
    name: "School Management System",
    group: "Öğrenmek için kurduklarım",
    summary: "Mikroservis mimarisiyle kurulmuş kapsamlı bir okul yönetim sistemi.",
    question: "Dağıtık bir sistemin bütün parçaları bir arada nasıl davranır?",
    body: [
      "Modern backend mimarilerini okuyarak değil, kurarak öğrenmek istedim. Bu proje o parçaları tek bir sistemde bir araya getiriyor.",
    ],
    focus: [
      "Servisler arası iletişim ve servis keşfi",
      "Dağıtık izleme ve merkezi loglama",
      "Önbellekleme",
    ],
    stack: ["Spring Boot", "Kafka", "Eureka", "Redis", "Zipkin", "Elasticsearch", "Kibana", "PostgreSQL", "Docker"],
  },
  {
    slug: "weather-location",
    name: "Weather & Location",
    group: "Öğrenmek için kurduklarım",
    summary: "Havaya ve saate göre görünümü değişen hava durumu ve mekân keşif uygulaması.",
    question: "Arayüz, dışarıdaki havayı hissettirebilir mi?",
    body: [
      "Dinamik temalar, zamana ve hava koşullarına göre değişen görsel efektler ve çevredeki mekânları keşfetme özellikleriyle mobil kullanıcı deneyimi üzerine çalıştım.",
    ],
    stack: ["Flutter", "Open-Meteo", "Overpass API"],
  },
  {
    slug: "emotion-detection",
    name: "Emotion Detection",
    group: "Öğrenmek için kurduklarım",
    summary: "Yüz ifadesini okuyup görsel ve müzikle eşleştiren deneysel uygulama.",
    question: "Bilgisayar yüzüme bakıp doğru şarkıyı seçebilir mi?",
    body: [
      "Görüntü üzerinden duygu kategorisini tahmin ediyor, sonra ilgili görsel ve müzikle eşleştiriyor. Bilgisayarlı görü, yapay zekâ ve multimedyanın kesişiminde bir deneme.",
    ],
    stack: ["Python", "OpenCV", "DeepFace"],
  },
  {
    slug: "lol-detector",
    name: "LoL Detector",
    group: "Öğrenmek için kurduklarım",
    summary: "League of Legends oyuncu istatistiklerini takip eden mobil uygulama.",
    question: "Oyun merakım bana mobil geliştirmeyi öğretebilir mi?",
    body: ["Oyunlara olan ilgimi mobil yazılım geliştirmeyle birleştirdiğim ilk deneyimlerden biri."],
    stack: ["Flutter", "Firebase"],
  },
];

export const groups: Group[] = ["Oyunlar", "Kendi ihtiyacımdan doğanlar", "Öğrenmek için kurduklarım"];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
