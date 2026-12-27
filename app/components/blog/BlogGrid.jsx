import BlogCard from "@/app/components/blog/BlogCard";

import { CarData } from "@/app/data/cardata";

export default function BlogGrid({ showPost = 3, category = "" }) {
  const carData = CarData.cars;

  // add filter

  const showCategoryPost = carData.filter(
    (post) => post.category.toLowerCase() == category.trim().toLowerCase(),
  );

  const showPosts = category ? showCategoryPost : carData;

  const carDataArray = showPosts.map((car) => (
    <BlogCard key={car.id} {...car} />
  ));

  const postCount = showPosts.length;

  return (
    <>
      <strong>
        <em>
          {postCount} {postCount === 1 ? "Post" : "Posts"}
        </em>
      </strong>

      {carDataArray}
    </>
  );
}
