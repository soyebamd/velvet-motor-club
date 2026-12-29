import PageIntro from "@/app/components/layout/PageIntro";

import Aside from "@/app/components/layout/Aside";

import QueryForm from "@/app/components/layout/Form";

export default function BlogLayout({ children }) {
  return (
    <>
      {" "}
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
      <QueryForm target="blog" />
      <div className="container blog-layout">
        <div className="post-list">{children}</div>
        <Aside />
      </div>
    </>
  );
}
