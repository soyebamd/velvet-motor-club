import CardGrid from "@/app/components/cars/CarGrid";
import PageIntro from "@/app/components/layout/PageIntro";
import { Suspense } from "react";

export default async function Category({ searchParams }) {
  return (
    <>
      <Suspense fallback={<>Loading posts...</>}>
        <Filter searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Filter({ searchParams }) {
  const { query } = await searchParams;

  return (
    <>
      <PageIntro
        tagline="The showroom · Curated classics"
        title={
          <>
            A love letter
            <br />
            to the <em>greats.</em>
          </>
        }
        desc="Explore our edit of enduring automotive design."
      />

      <CardGrid
        filter="on"
        isBlog={false}
        showPost={100}
        title="A love letter"
        tag=""
        type=""
        goLean={false}
        activeCategory=""
        query={query}
      />
    </>
  );
}
