import { whatsappLink } from "@/lib/site";
import { Skyline } from "./skyline";

export function Close({ title, line }: { title: string; line: string }) {
  return (
    <section className="close">
      <div className="wrap close-grid">
        <div className="close-text">
          <h2>{title}</h2>
          <p className="lead mt-md">{line}</p>
          <div className="mt-lg flex flex-wrap gap-sm">
            <a href="/contact/" className="btn btn-paper">
              Tell us your problem
            </a>
            <a href={whatsappLink()} rel="noopener" className="btn btn-line">
              WhatsApp us
            </a>
          </div>
        </div>
        <Skyline />
      </div>
    </section>
  );
}
