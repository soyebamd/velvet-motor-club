import { CarData } from "@/app/data/cardata";

export function getPostBySlug(slug: string) {
  const carDetails = CarData.cars.find((car) => car.slug === slug || undefined); // make a proper function for find model by slug

  if (!carDetails) {
    throw new Error(`Model with slug ${slug} not found!`);
  }

  return carDetails;
}
