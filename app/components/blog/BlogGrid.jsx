import BlogCard from "@/app/components/blog/BlogCard";

import { CarData } from "@/app/data/cardata";

export default function BlogGrid({ showPost = 3 }) {
  const carData = CarData.cars;

  const carDataArray = carData.map((car) => <BlogCard key={car.id} {...car} />);

  return <>{carDataArray}</>;
}
