import Image from "next/image";
export default function FeatureBand() {
  return (
    <section className="feature-band">
      <img
        src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=85"
        alt="Vintage car detail"
        width={1000}
        height={600}
      />
      <div className="feature-copy">
        <div className="eyebrow">A closer look · The details</div>
        <h2 className="section-title">
          Chrome, craft
          <br />& character.
        </h2>
        <p className="lead">
          The best classNameics are more than transport. They are rolling design
          statements, shaped by an era when every line, dial and detail had a
          purpose.
        </p>
        <a className="text-link" href="blog.html">
          Read the journal ↗
        </a>
      </div>
    </section>
  );
}
