import AsideLink from "@/app/components/layout/AsideLinks";

export default function Aside() {
  return (
    <aside className="sidebar">
      <div className="sidebar-block">
        <div className="eyebrow">About the journal</div>
        <h3>For the love of the drive.</h3>
        <p>
          Independent stories celebrating classic motoring, design and the
          culture around it.
        </p>
      </div>
      <AsideLink />
      <div className="sidebar-block">
        <div className="eyebrow">Have a classic to sell?</div>
        <h3>We'd love to hear its story.</h3>
        <a className="text-link" href="contact.html">
          Contact the club ↗
        </a>
      </div>
    </aside>
  );
}
