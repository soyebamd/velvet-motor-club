import { CarData } from "@/app/data/cardata";
import Link from "next/link";
export default function Aside() {
  const carData = CarData.cars;

  const allMenuCategory = [...new Set(carData.map((car) => car.category))]; //category

  return (
    <aside className="sidebar">
      <div className="sidebar-block">
        <div className="eyebrow">About the journal</div>
        <h3>For the love of the drive.</h3>
        <p>
          Independent stories celebrating classic motoring, design and the
          culture around it.
        </p>
      </div>

      <div className="sidebar-block">
        <div className="eyebrow">Browse topics</div>
        <ul>
          <li>
            <Link href={`/blog/`}>All ↗</Link>
          </li>

          {allMenuCategory.map((cat, index) => {
            return (
              <li key={index}>
                <Link href={`/blog/?category=${cat}`}>{cat} ↗</Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="sidebar-block">
        <div className="eyebrow">Have a classic to sell?</div>
        <h3>We'd love to hear its story.</h3>
        <a className="text-link" href="contact.html">
          Contact the club ↗
        </a>
      </div>
    </aside>
  );
}
