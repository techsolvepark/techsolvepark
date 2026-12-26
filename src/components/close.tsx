import { whatsappLink } from "@/lib/site";

export function Close({ title, line }: { title: string; line: string }) {
  return (
    <section className="close">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="lead mt-md">{line}</p>
        <div className="mt-xl flex flex-wrap gap-sm">
          <a href="/contact/" className="btn btn-paper">Tell us your problem</a>
          <a href={whatsappLink()} rel="noopener" className="btn btn-line">WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
