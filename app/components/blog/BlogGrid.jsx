import BlogCard from "@/app/components/blog/BlogCard";

import { CarData } from "@/app/data/cardata";

export default function BlogGrid({ showPost = 3, category = "", query }) {
  const carData = CarData.cars;

  // add filter

  const showCategoryPost = carData.filter(
    (post) => post.category.toLowerCase() == category.trim().toLowerCase(),
  );
  const searchQuery = query?.query?.trim().toLowerCase() || "";

  const searchFilter = carData.filter(
    (post) =>
      post.story.headline.toLowerCase().includes(searchQuery) ||
      post.story.excerpt.toLowerCase().includes(searchQuery) ||
      post.story.content.some((item) =>
        item.toLowerCase().includes(searchQuery),
      ),
  );

  console.log("Search filter", query.query, searchFilter);

  const showPosts = query
    ? searchFilter
    : category
      ? showCategoryPost
      : carData;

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
