export default function Header() {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="index.html">
          Velvet Motor Club<span>Rare cars · timeless stories</span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation">
          Menu ☰
        </button>
        <nav className="nav">
          <a className="active" href="index.html">
            Home
          </a>
          <a className="" href="category.html">
            Collection
          </a>
          <a className="" href="blog.html">
            Journal
          </a>
          <a className="" href="contact.html">
            Contact
          </a>
        </nav>
        <a className="nav-cta" href="contact.html">
          Enquire about a car ↗
        </a>
      </div>
    </header>
  );
}
