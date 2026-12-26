"use client";

import { usePathname } from "next/navigation";
import { Mark, Wordmark } from "./logo";

const links = [
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
];

export function Header() {
  const path = usePathname();
  const items = links.map((link) => (
    <a key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined}>
      {link.label}
    </a>
  ));

  return (
    <header className="site-header">
      <div className="wrap flex h-18 items-center justify-between gap-md">
        <a href="/" className="logo-link">
          <Mark className="h-10 w-10" />
          <Wordmark />
        </a>
        <nav aria-label="Main" className="site-nav max-sm:hidden">
          {items}
          <a href="/contact/" className="btn btn-line" aria-current={path === "/contact/" ? "page" : undefined}>
            Contact
          </a>
        </nav>
        <details key={path} className="menu sm:hidden">
          <summary>Menu</summary>
          <nav aria-label="Main">
            {items}
            <a href="/contact/" aria-current={path === "/contact/" ? "page" : undefined}>
              Contact
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
