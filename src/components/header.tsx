"use client";

import { usePathname } from "next/navigation";
import { services } from "@/lib/site";
import { Mark, Wordmark } from "./logo";
import { ServicesMenu } from "./services-menu";

export function Header() {
  const path = usePathname();
  const current = (href: string) => (path === href ? "page" : undefined);

  return (
    <header className="site-header">
      <div className="wrap flex h-18 items-center justify-between gap-md">
        <a href="/" className="logo-link">
          <Mark className="h-10 w-10" />
          <Wordmark />
        </a>
        <nav aria-label="Main" className="site-nav max-sm:hidden">
          <ServicesMenu current={path === "/services/"} />
          <a href="/about/" aria-current={current("/about/")}>
            About
          </a>
          <a href="/contact/" className="btn btn-line" aria-current={current("/contact/")}>
            Contact
          </a>
        </nav>
        <details key={path} className="menu sm:hidden">
          <summary>Menu</summary>
          <nav
            aria-label="Main"
            onClick={(event) => {
              if ((event.target as Element).closest("a"))
                event.currentTarget.closest("details")?.removeAttribute("open");
            }}
          >
            <a href="/services/" aria-current={current("/services/")}>
              Services
            </a>
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  <a href={`/services/#${service.id}`}>{service.name}</a>
                </li>
              ))}
            </ul>
            <a href="/about/" aria-current={current("/about/")}>
              About
            </a>
            <a href="/contact/" aria-current={current("/contact/")}>
              Contact
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
