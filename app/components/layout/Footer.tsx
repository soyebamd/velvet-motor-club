export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <a className="brand" href="index.html">
              Velvet Motor Club<span>Rare cars · timeless stories</span>
            </a>
            <p
              style={{
                maxWidth: "330px",
                color: "#aaa69e",
                fontSize: "12px",
                lineHeight: "1.8",
                marginTop: "20px",
              }}
            >
              A curated journal and showroom celebrating the design, culture and
              character of classNameic automobiles.
            </p>
          </div>
          <div className="footer-links">
            <a href="category.html">The collection</a>
            <a href="blog.html">Journal</a>
            <a href="contact.html">Enquiries</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Velvet Motor Club</span>
          <span>Made for the love of the drive</span>
        </div>
      </div>
    </footer>
  );
}
