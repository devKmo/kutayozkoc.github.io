import type { ReactNode } from "react";
import { Footer, Header } from "@/components/Chrome";

export default function DayLayout({ children }: { children: ReactNode }) {
  return (
    <div className="day">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
