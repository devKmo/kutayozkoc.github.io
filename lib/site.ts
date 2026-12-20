export const site = {
  url: "https://kutayozkoc.com",
  name: "Kutay Mehmet Özkoç",
  nick: "KMO",
  description:
    "Ankara'da yaşayan bilgisayar mühendisi ve bağımsız oyun yapımcısı Kutay Mehmet Özkoç'un dijital atölyesi.",
};

/**
 * İletişim bağlantıları. Adresi doldurduğun an ana sayfanın sonunda ve
 * alt bilgide görünür; boş bıraktıkların hiçbir yerde gösterilmez.
 */
const allLinks = [
  { label: "E-posta", href: "mailto:kutayozkoc99@gmail.com" },
  { label: "GitHub", href: "" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kutay-mehmet-%C3%B6zko%C3%A7-09135017b/" },
  { label: "YouTube", href: "" },
];

export const links = allLinks.filter((l) => l.href !== "");
