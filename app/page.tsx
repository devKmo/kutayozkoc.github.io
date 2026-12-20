import { Header } from "@/components/Chrome";
import { Home } from "@/components/Home";
import { getPosts } from "@/lib/posts";

export const metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <div className="over">
      <Header />
      <Home posts={getPosts().slice(0, 3)} />
    </div>
  );
}
