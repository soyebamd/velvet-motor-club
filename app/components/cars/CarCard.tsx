export default function CarCard() {
  return (
    <article className="car-card">
      <a href="single-blog.html">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85"
          alt="1967 Ford Mustang Fastback"
          loading="lazy"
        />
      </a>
      <div className="meta">
        <span>1967 · MUSCLE</span>
        <span>View story ↗</span>
      </div>
      <h3>
        <a href="single-blog.html">Ford Mustang Fastback</a>
      </h3>
      <p>
        An American original with unmistakable proportions and a soundtrack to
        match.
      </p>
    </article>
  );
}
