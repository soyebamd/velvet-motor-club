import PageIntro from "@/app/components/layout/PageIntro";

import BlogGrid from "@/app/components/blog/BlogGrid";

import Aside from "@/app/components/layout/Aside";

export default function Blog() {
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
      <div className="container blog-layout">
        <div className="post-list">
          <BlogGrid />;
        </div>

        <Aside />
      </div>
    </>
  );
}
