import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { site, whatsappDisplay, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Tech Solve Park what is not working. Based in Islamabad, Pakistan.",
};

export default function Contact() {
  return (
    <section className="wrap pt-2xl pb-[var(--section)]">
      <h1 className="max-w-[14ch]">Tell us what is not working</h1>
      <div className="mt-2xl grid gap-2xl md:grid-cols-[7fr_5fr] md:gap-3xl">
        <ContactForm />
        <dl className="facts contact-facts self-start">
          <div>
            <dt>WhatsApp</dt>
            <dd><a href={whatsappLink()} rel="noopener">{whatsappDisplay}</a></dd>
          </div>
          <div>
            <dt>Call</dt>
            <dd><a href={`tel:+${site.whatsapp}`}>{whatsappDisplay}</a></dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd><a href={site.instagram} rel="me noopener">techsolvepark</a></dd>
          </div>
          <div>
            <dt>Area</dt>
            <dd>{site.city}, Rawalpindi and Punjab</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
