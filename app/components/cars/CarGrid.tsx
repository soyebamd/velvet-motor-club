import CarCard from "./CarCard";

export default function CarGrid({ filter = "off", showPost = 3 }) {
  console.log("showPost:", showPost); // Debugging line to check the value of filter
  return (
    <section className="section container">
      {/* Car Grid */}

      <div className="section-head">
        <div>
          <div className="eyebrow">Hand-picked icons</div>
          <h2 className="section-title">The collection</h2>
        </div>
        <a className="text-link" href="category.html">
          View all cars ↗
        </a>
      </div>

      {/* Car Filter */}

      {filter === "on" ? (
        <div className="filters">
          <a className="filter active" href="#">
            All classics
          </a>
          <a className="filter" href="#">
            American muscle
          </a>
          <a className="filter" href="#">
            European icons
          </a>
          <a className="filter" href="#">
            Grand tourers
          </a>
          <a className="filter" href="#">
            1960s–1980s
          </a>
        </div>
      ) : null}

      <div className="card-grid">
        {/* add post count logic here : showPost */}
        <CarCard />
        <CarCard />
        <CarCard />
      </div>
    </section>
  );
}
