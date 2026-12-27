"use client";

import CarCard from "@/app/components/cars/CarCard";

import { CarData } from "@/app/data/cardata";
import { CardGridProps } from "@/app/types/Type";

import { useState } from "react";

import Link from "next/link";

// console.log(CarData.cars);

export default function CarGrid({
  filter = "off",
  showPost = 100,
  tag,
  type,
  isBlog = false,

  // isCategory = false,
}: CardGridProps) {
  const carData = CarData.cars;

  const [category, setCategory] = useState("");

  const storyPost = carData.filter((car) => car.showInBlog === true);

  const allMenuCategory = [...new Set(carData.map((car) => car.category))]; //category

  const categoryPost = carData.filter((car) => car.category == category);

  const ChooseOne = category ? categoryPost : isBlog ? storyPost : carData;

  const carDataArray = ChooseOne.slice(0, showPost).map((car) => {
    return <CarCard key={car.id} {...car} />;
  });

  return (
    <section className="section container">
      {/* Car Grid */}

      <div className="section-head">
        <div>
          <div className="eyebrow">{tag}</div>
          <h2 className="section-title">{type}</h2>
        </div>

        {isBlog == false ? (
          ""
        ) : (
          <>
            {" "}
            {isBlog ? (
              <>
                <Link className="text-link" href="/blog">
                  View all stories ↗
                </Link>
              </>
            ) : (
              <>
                <Link className="text-link" href="/category">
                  View all cars ↗
                </Link>
              </>
            )}{" "}
          </>
        )}
      </div>
      {/* Car Filter */}
      {filter === "on" ? (
        <div className="filters">
          {allMenuCategory.map((cat, index) => {
            return (
              <button
                key={index}
                className={`filter ${cat === category ? "active" : null}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>
      ) : null}
      <div className="card-grid">
        {/* add post count logic here : showPost */}
        {carDataArray}
      </div>
    </section>
  );
}
