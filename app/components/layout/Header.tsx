import Link from "next/link";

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
        <nav className="nav">
          <Link className="" href="/">
            Home
          </Link>

          <Link className="" href="/category">
            Collection
          </Link>

          <Link className="" href="/blog">
            Jurnal
          </Link>

          <Link className="" href="/contact">
            Contact
          </Link>
        </nav>

        <Link className="nav-cta" href="/contact">
          Enquire about a car ↗
        </Link>
      </div>
    </header>
  );
}
