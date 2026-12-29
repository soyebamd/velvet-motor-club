import Link from "next/link";

import Navigation from "@/app/components/layout/Navigation";
export default function Header() {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" href="/">
          Velvet Motor Club<span>Rare cars · timeless stories</span>
        </Link>
        <button className="menu-toggle" aria-label="Toggle navigation">
          Menu ☰
        </button>
        <Navigation />
        <Link className="nav-cta" href="/contact">
          Enquire about a car ↗
        </Link>
      </div>
    </header>
  );
}
