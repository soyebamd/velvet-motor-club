import type { CarCardProps } from "@/app/types/Type";
import Image from "next/image";
import Link from "next/link";
export default function CarCard({
  name,
  image,
  make,
  model,
  description,
  category,
  slug,
}: CarCardProps) {
  return (
    <article className="car-card">
      <Link href={`/category/${slug}`}>
        <Image src={image} alt={name} loading="lazy" width={400} height={235} />
      </Link>
      <div className="meta flex-wrap ">
        <span>
          {make} · {model}
        </span>

        <span> View story ↗</span>

        <span style={{ flexBasis: "100%", fontWeight: 700 }}>{category}</span>
      </div>
      <h3>
        <a href="#">{name}</a>
      </h3>
      <p>{description}</p>
    </article>
  );
}
