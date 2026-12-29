"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

import { CarData } from "@/app/data/cardata";
import { Suspense } from "react";

export default function AsideLink() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Filter />
    </Suspense>
  );
}

function Filter() {
  const carData = CarData.cars;
  const searchParam = useSearchParams();

  const searchParamGet = searchParam.get("category");

  const allMenuCategory = [...new Set(carData.map((car) => car.category))]; //category

  return (
    <div className="sidebar-block">
      <div className="eyebrow">Browse topics</div>
      <ul>
        <li>
          <Link href={`/blog/`}>All ↗</Link>
        </li>

        {allMenuCategory.map((cat, index) => {
          return (
            <li key={index}>
              <Link
                href={`/blog/?category=${cat}`}
                className={searchParamGet === cat ? "catActive" : ""}
              >
                {cat} ↗
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
