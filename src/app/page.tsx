import { Close } from "@/components/close";
import { CursorLine } from "@/components/cursor-line";
import { SitePlanner } from "@/components/site-planner";
import { Tower } from "@/components/tower";
import { services, site } from "@/lib/site";
import { tips } from "@/lib/tips";

const steps = [
  { title: "You tell us the problem", line: "Tick it on this page or message us on WhatsApp." },
  { title: "We send a plan", line: "It has the time and the price, before any work starts." },
  { title: "We build it", line: "You see the progress while we work, so nothing is a surprise." },
  { title: "We launch and stay", line: "When something needs fixing later, you message the same people." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <CursorLine />
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1>Every tech problem, solved in one place</h1>
            <p className="lead mt-lg">Websites, apps, design and IT support for small businesses in Pakistan.</p>
            <div className="mt-xl">
              <a href="/services/" className="btn btn-line">See our services</a>
            </div>
          </div>
          <Tower />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Four services from one team</h2>
          <ul className="register mt-2xl">
            {services.map((service) => (
              <li key={service.id}>
                <a href={`/services/#${service.id}`}>
                  <h3>{service.name}</h3>
                  <p>{service.line}</p>
                  <span>Details</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-s bg-paper-2">
        <div className="wrap">
          <div className="mb-2xl grid gap-md md:grid-cols-[7fr_5fr] md:items-end">
            <h2>Which website do you need?</h2>
            <p className="lead">Pick what you do and see the pages we would plan for you.</p>
          </div>
          <SitePlanner />
        </div>
      </section>

      <section className="night section">
        <div className="wrap">
          <h2>You know the price before we start</h2>
          <ol className="steps mt-3xl">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="numeral" aria-hidden="true">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap mb-2xl grid gap-md md:grid-cols-[7fr_5fr] md:items-end">
          <h2>Free tips you can use today</h2>
          <p className="lead">
            We post short, simple advice on <a href={site.instagram} rel="noopener">Instagram</a>.
          </p>
        </div>
        <ul className="wrap tips" tabIndex={0} aria-label="Tips from our Instagram">
          {tips.map((tip) => (
            <li key={tip.src}>
              <img src={`/tips/${tip.src}-680.webp`} srcSet={`/tips/${tip.src}-360.webp 360w, /tips/${tip.src}-680.webp 680w`} sizes="(min-width: 40rem) 30vw, 78vw" width={680} height={850} loading="lazy" decoding="async" alt={tip.alt} />
            </li>
          ))}
        </ul>
      </section>

      <Close title="Tell us what is not working" line="Describe it in your own words. You do not need to know the technical name." />
    </>
  );
}
