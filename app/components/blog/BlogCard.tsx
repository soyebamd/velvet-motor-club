import type { CarCardProps } from "@/app/types/Type";
import Image from "next/image";
import Link from "next/link";

export default function BlogCard({
  name,
  image,
  make,
  model,
  description,
  category,
  slug,
  year,
}: CarCardProps) {
  const carUrl = `/category/${slug}`;

  return (
    <article className="post-card horizontal">
      <Link href={carUrl}>
        <Image src={image} alt={name} loading="lazy" width={400} height={235} />
      </Link>

      <div>
        <div className="meta">
          <span>{category} </span>
          <span>{year}</span>
        </div>

        <h3>
          <Link href={carUrl}>{`Why the ${name} still feels special`}</Link>
        </h3>

        <p>{description}</p>

        <Link className="text-link" href={carUrl}>
          Read the story ↗
        </Link>
      </div>
    </article>
  );
}
