"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const path = usePathname();
  return (
    <>
      <nav className="nav">
        <Link className={path === "/" ? "active" : ""} href="/">
          Home
        </Link>

        <Link className={path === "/category" ? "active" : ""} href="/category">
          Collection
        </Link>

        <Link className={path === "/blog" ? "active" : ""} href="/blog">
          Jurnal
        </Link>

        <Link className={path === "/contact" ? "active" : ""} href="/contact">
          Contact
        </Link>
      </nav>
    </>
  );
}
