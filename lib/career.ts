export type Job = {
  company: string;
  /** En yeni görev başta. */
  roles: { title: string; dates: string }[];
  field: string;
  body: string[];
  work: string[];
  stack: string[];
  award?: string;
};

export const jobs: Job[] = [
  {
    company: "Garanti BBVA Technology",
    roles: [
      { title: "Expert Software Engineer", dates: "Mayıs 2025 – bugün" },
      { title: "Associate Software Engineer", dates: "Nisan 2024 – Mayıs 2025" },
    ],
    field: "Finansal teknolojiler",
    body: [
      "Güvenilirliğin, veri bütünlüğünün ve sürdürülebilirliğin kritik olduğu bir sektörde backend geliştiriyorum. Scrum Master olarak da görev aldım.",
      "Her zaman sıfırdan sistem kurma şansımız olmuyor. Bazen asıl mühendislik, çalışan bir sistemi bozmadan dönüştürebilmek.",
    ],
    work: [
      "CRM sistemleri ve müşteri verisi",
      "Feature flag ile kontrollü backend modernizasyonu",
      "Kurumsal veri işleme ve mainframe süreçleri",
      "Birim testleri ve test senaryoları",
    ],
    stack: ["Java", "Spring Boot", "Spring Batch", "React", "Oracle", "ODI", "JCL", "PL/I", "ICETOOL", "JUnit", "Mockito"],
    award: "Garanti BBVA Spot Award",
  },
  {
    company: "Turkish Airlines Technology",
    roles: [
      { title: "Associate Software Engineer", dates: "Kasım 2023 – Nisan 2024" },
      { title: "Junior Associate Software Engineer", dates: "Şubat 2022 – Kasım 2023" },
    ],
    field: "Havacılık teknolojileri",
    body: [
      "Uçuş, uçak ve müşteri verileriyle çalışan sistemler geliştirdim. Scrum Master olarak ekip koordinasyonunu üstlendim, bir dönem pazarlama ekibinin yönetim sorumluluğunu da taşıdım.",
      "Doğru sistemi geliştirmek kadar doğru problemi çözmenin de önemli olduğunu burada öğrendim.",
    ],
    work: [
      "Kargo için depo takip sistemi",
      "İndirim kuponu üreten promosyon kodu sisteminin iyileştirilmesi",
      "Struts ve JSP tabanlı ekranların dönüşümü",
      "Google Analytics 360'tan 4'e geçiş, Matomo ve etiket yönetimi",
      "Android uygulamasında bütün biletleme akışının Analytics 4 entegrasyonu",
      "Uluslararası firmalarla ürün tedariki ve sistem entegrasyonu",
    ],
    stack: ["Java", "Spring", "JSF", "Struts", "SOAP", "Vue.js", "React", "Oracle", "Swift", "Kotlin", "AWS", "WebLogic", "Jenkins"],
  },
  {
    company: "Netaş",
    roles: [{ title: "Software Design Engineer", dates: "Eylül 2021 – Şubat 2022" }],
    field: "Savunma sanayii ve coğrafi bilgi sistemleri",
    body: [
      "Savunma sanayii için geliştirilen bir coğrafi bilgi sistemi projesinde full-stack çalıştım. Ayrıca dış kaynak olarak Garanti BBVA Technology projesinde yer aldım. Bir geliştiricinin değerinin yazdığı kodla olduğu kadar, ortaya koyduğu özgün çözümle de ölçüldüğünü burada gördüm.",
    ],
    work: ["Konumsal veri işleme ve analiz", "Harita tabanlı kurumsal web uygulamaları", "Algoritma geliştirme"],
    stack: ["Java 8", "Spring Boot", "React", "PostgreSQL", "PostGIS", "QGIS", "Spring Batch", "JCL", "Oracle"],
  },
];

export const internships = [
  { company: "MetaForm", dates: "Temmuz – Ağustos 2021", body: "Spring MVC, Hibernate ve JPA üzerine araştırma yaptım, Spring MVC ile bir uygulama geliştirdim." },
  { company: "Connected2.me", dates: "Ocak – Şubat 2021", body: "Bitirme projemin mobil tarafını Flutter ile geliştirdim." },
  { company: "Limak Technology", dates: "Ağustos – Eylül 2020", body: "NLB ve veritabanı sistemleri üzerine eğitim aldım, araştırma ve dokümantasyon yaptım." },
];

export const school = {
  name: "Başkent Üniversitesi",
  degree: "Bilgisayar Mühendisliği",
  years: "2017–2021",
  body: "Mühendislik temellerimi burada attım. Mezuniyeti öğrenmenin sonu değil, başlangıcı sayıyorum.",
  topics: ["Algoritmalar", "Veri yapıları", "Nesne yönelimli programlama", "Veritabanları", "Yazılım geliştirme prensipleri"],
};

export const skills: [string, string][] = [
  ["Backend", "Java, Spring Boot, Spring Batch, Python, Node.js, REST, mikroservisler"],
  ["Frontend", "React, Next.js, TypeScript, Tailwind CSS"],
  ["Mobil", "Flutter, Dart, Swift, Kotlin, Firebase"],
  ["Veri", "PostgreSQL, PostGIS, Oracle, ODI, MongoDB, Redis, Supabase"],
  ["Altyapı", "Kafka, RabbitMQ, Docker, Elasticsearch, Kibana, Zipkin, Linux, Hetzner, Vercel"],
  ["Mainframe", "JCL, PL/I, ICETOOL"],
  ["Oyun ve 3D", "Unity, C#, Godot 4, WebGL, Blender, Unreal Engine 5 (öğreniyorum)"],
  ["Test", "JUnit, Mockito, kod inceleme, refactoring"],
  ["Yapay zekâ", "Claude Code, Codex, Cursor, Windsurf, Cline, OpenRouter, Meshy AI, Suno AI"],
  ["Ekip", "Scrum Master, Agile, gereksinim analizi, uluslararası teknik iletişim"],
];
