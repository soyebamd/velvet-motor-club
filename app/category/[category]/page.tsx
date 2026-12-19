import { CarData } from "@/app/data/cardata";

import Link from "next/link";

export default async function Aside({ params }) {
  const carData = CarData.cars;

  const { category } = await params;

  const catgegoryPosts = carData.filter((car) => car.category === category);

  if (!catgegoryPosts) {
    notFound();
  }

  return <>category page</>;
}
