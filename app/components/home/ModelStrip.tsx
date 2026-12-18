export default function ModelStrip() {
  return (
    <section className="container model-strip">
      <div className="model-photo">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85"
          alt="Adult fashion model in a stylish editorial outfit"
        />
      </div>
      <div className="model-copy">
        <div className="eyebrow">The Velvet point of view</div>
        <h2 className="section-title">
          Style has
          <br />
          no expiry date.
        </h2>
        <p className="lead">
          Inspired by vintage motoring culture, our editorial celebrates
          timeless design, confident style and the people who bring every era to
          life.
        </p>
        <a className="button" href="contact.html">
          Make an enquiry ↗
        </a>
      </div>
    </section>
  );
}
