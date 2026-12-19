import CardGrid from "@/app/components/cars/CarGrid";
import PageIntro from "@/app/components/layout/PageIntro";

export default async function Category({ searchParams }) {
  console.log("param value", await searchParams);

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
      <CardGrid filter="on" isBlog="" />
    </>
  );
}
