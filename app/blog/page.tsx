import BlogGrid from "@/app/components/blog/BlogGrid";
import { Suspense } from "react";

export default async function Blog({ searchParams }) {
  return (
    <>
      <Suspense fallback={<>loding post...</>}>
        <Filter searchParams={searchParams} />;
      </Suspense>
    </>
  );
}

async function Filter({ searchParams }) {
  const search = await searchParams;

  console.log(search, "search params display");

  return <BlogGrid category={search.category} query={search} />;
}
