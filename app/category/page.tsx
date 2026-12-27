import CardGrid from "@/app/components/cars/CarGrid";
import PageIntro from "@/app/components/layout/PageIntro";
import { Suspense } from "react";

export default async function Category({ params }) {
  return (
    <>
      <Suspense fallback={<>loding post...</>}>
        <Filter params={params} />
      </Suspense>
    </>
  );
}

async function Filter({ params }) {
  //
  //
  //
  const { slug } = await params;
  //
  //
  //
  console.log("filter", slug);
  return (
    <>
      <PageIntro
        tagline="The showroom · Curated classics
"
        title={
          <>
            {" "}
            A love letter
            <br />
            to the <em>greats.</em>
          </>
        }
        desc="  Explore our edit of enduring automotive design, from American muscle
          to European grand tourers. Each car has a story worth telling."
      />
      <CardGrid
        filter="on"
        isBlog={false}
        showPost={100}
        title="A love letter"
        tag=""
        type=""
        goLean={false}
        activeCategory="British Classics"
      />
    </>
  );
}
