import { site, whatsappLink } from "@/lib/site";
import { Mark, Wordmark } from "./logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap grid gap-xl md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <a href="/" className="logo-link">
            <Mark className="h-14 w-14" />
            <Wordmark />
          </a>
          <p className="mt-md">
            {site.city}, {site.country}
          </p>
        </div>
        <nav aria-label="Footer" className="footer-links">
          <a href="/services/">Services</a>
          <a href="/about/">About</a>
          <a href="/contact/">Contact</a>
          <a href={whatsappLink()} rel="noopener">WhatsApp</a>
          <a href={site.instagram} rel="me noopener">Instagram</a>
        </nav>
      </div>
    </footer>
  );
}
