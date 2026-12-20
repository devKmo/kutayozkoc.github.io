import Link from "next/link";
import { Footer, Header } from "@/components/Chrome";

export default function NotFound() {
  return (
    <div className="day">
      <Header />
      <main id="icerik">
        <h1>Bu sayfa atölyede yok</h1>
        <p className="intro">Adres değişmiş ya da hiç var olmamış olabilir. <Link href="/projeler">Projelere</Link> bakabilir ya da <Link href="/">atölyeye</Link> dönebilirsin.</p>
      </main>
      <Footer />
    </div>
  );
}
