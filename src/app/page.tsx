import Link from "next/link";
import { CollectionIcon } from "@/components/icons";
import { categories, portfolio } from "@/content/portfolio";

export default function Home() {
  return (
    <main id="main" className="home-page">
        <div className="about-block">
          <p>{portfolio.about}</p>
        </div>
    </main>
  );
}
