import Image from "next/image";
export default function FeaturedImage() {
  return (
    <section className="container hero">
      <div className="hero-copy">
        <div className="eyebrow">Issue Nº 01 · The class Nameic car edit</div>
        <h1 className="display">
          Some things
          <br />
          never <em>go out</em>
          <br />
          of style.
        </h1>
        <p className="lead">
          A considered collection of iconic machines, design stories and
          open-road nostalgia. Discover the cars that made history — and still
          turn heads.
        </p>
        <a className="button" href="category.html">
          Explore the collection ↗
        </a>
      </div>
      <div className="hero-image">
        <Image
          src="/images/feature-car.jpg"
          alt="classNameic Porsche sports car"
          width={1100}
          height={600}
        />
        <div className="hero-stamp">
          EST.
          <br />
          1967
          <br />
          DRIVE ON
        </div>
        <div className="image-note">The art of the automobile · Vol. 01</div>
      </div>
      <Image
        src="/images/hero-doodle.svg"
        alt=""
        className="hero-doodle"
        width={100}
        height={100}
      />
    </section>
  );
}
