import { Fragment, type CSSProperties } from "react";
import { AdPlayer } from "@/components/ad-player";
import { Close } from "@/components/close";
import { CursorLine } from "@/components/cursor-line";
import { SitePlanner } from "@/components/site-planner";
import { Tower } from "@/components/tower";
import { services } from "@/lib/site";

const headline = "Every tech problem, solved in one place";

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
            <h1>
              {headline.split(" ").map((word, index) => (
                <Fragment key={word}>
                  <span className="word" style={{ "--i": index } as CSSProperties}>{word}</span>{" "}
                </Fragment>
              ))}
            </h1>
            <p className="lead mt-lg">Websites, apps, digital marketing and IT support for small businesses in Pakistan.</p>
            <div className="mt-lg">
              <a href="/services/" className="btn btn-line">See our services</a>
            </div>
          </div>
          <Tower />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Five services from one team</h2>
          <ul className="register mt-xl">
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

      <section className="night section-s">
        <div className="wrap">
          <div className="mb-xl grid gap-md md:grid-cols-[7fr_5fr] md:items-end">
            <h2>Your business in a 20 second video ad</h2>
            <p className="lead">We made these for our own page. We can write, edit and run yours.</p>
          </div>
          <AdPlayer more />
        </div>
      </section>

      <section className="section-s bg-paper-2">
        <div className="wrap">
          <div className="mb-xl grid gap-md md:grid-cols-[7fr_5fr] md:items-end">
            <h2>Which website do you need?</h2>
            <p className="lead">Pick what you do and see the pages we would plan for you.</p>
          </div>
          <SitePlanner />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>You know the price before we start</h2>
          <ol className="steps mt-2xl">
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

      <Close title="Tell us what is not working" line="Describe it in your own words. You do not need to know the technical name." />
    </>
  );
}
