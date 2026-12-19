import type { PageIntroProps } from "@/app/types/Type";

export default function PageIntro({ tagline, title, desc }: PageIntroProps) {
  return (
    <section className="page-intro">
      <div className="container">
        {tagline && <div className="eyebrow">{tagline}</div>}

        {title && <h1 className="display">{title}</h1>}
        {desc && <p className="lead">{desc}</p>}

        <svg className="illustration" viewBox="0 0 520 190" fill="none"></svg>
      </div>
    </section>
  );
}
