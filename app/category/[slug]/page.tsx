import { CarData } from "@/app/data/cardata";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPostBySlug } from "@/app/lib/car";
import { Suspense } from "react";

type Props = {
  params: Promise<{ slug: string }>;
};

export default function CarDetails({ params }) {
  return (
    <Suspense fallback={<>loding post...</>}>
      <Filter params={params} />
    </Suspense>
  );
}

async function Filter({ params }: Props) {
  const { slug } = await params;

  const getSinglePost = getPostBySlug(slug);

  if (!getSinglePost) {
    notFound();
  }

  return (
    <article className="article">
      <div className="eyebrow">
        {getSinglePost.category} · {getSinglePost.year}
      </div>

      <h1>{getSinglePost.name}</h1>

      <p className="lead">{getSinglePost.tagline}</p>

      <img
        className="article-hero"
        src={getSinglePost.image}
        alt={getSinglePost.name}
      />

      <div className="article-body">
        <p>{getSinglePost.description}</p>

        <h2>{getSinglePost.story.headline}</h2>

        <p>{getSinglePost.story.excerpt}</p>

        {getSinglePost.story.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <h2>Specifications</h2>

        <ul>
          <li>Make: {getSinglePost.make}</li>
          <li>Model: {getSinglePost.model}</li>
          <li>Year: {getSinglePost.year}</li>
          <li>Category: {getSinglePost.category}</li>
          <li>Engine: {getSinglePost.specifications.engine}</li>
          <li>Transmission: {getSinglePost.specifications.transmission}</li>
          <li>Body style: {getSinglePost.specifications.bodyStyle}</li>
          <li>Fuel type: {getSinglePost.specifications.fuelType}</li>
          <li>Drivetrain: {getSinglePost.specifications.drivetrain}</li>
        </ul>

        <h2>Gallery</h2>

        <div className="gallery">
          {getSinglePost.gallery.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`${getSinglePost.name} gallery ${index + 1}`}
              loading="lazy"
            />
          ))}
        </div>

        <h2>Price</h2>

        <p>
          {getSinglePost.currency} {getSinglePost.price.toLocaleString("en-US")}
        </p>

        <p>
          <Link className="text-link" href="/contact">
            Interested in this classic? Get in touch ↗
          </Link>
        </p>
      </div>
    </article>
  );
}
