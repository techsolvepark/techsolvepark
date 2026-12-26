import type { Metadata } from "next";
import { Fragment } from "react";
import { AdPlayer } from "@/components/ad-player";
import { Close } from "@/components/close";
import { Tick } from "@/components/tick";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "What Tech Solve Park does: websites, mobile apps, digital marketing, design and IT support.",
};

const questions = [
  { q: "Domain", a: "Whose name is it registered in, and what does it cost every year?" },
  { q: "Hosting", a: "Where does the website live, and who pays when it renews?" },
  { q: "Design", a: "Is it a ready template or drawn for my business?" },
  { q: "Features", a: "Are payments, bookings or login part of this price?" },
  { q: "Maintenance", a: "Who does the updates and backups after launch?" },
];

export default function Services() {
  return (
    <>
      <section className="wrap page-top">
        <h1 className="max-w-[16ch]">Pick the part that is broken</h1>
        <p className="lead mt-lg">Take one service or all five, from the same team.</p>
        <nav aria-label="Services on this page" className="mt-lg flex flex-wrap gap-sm">
          {services.map((service) => (
            <a key={service.id} href={`#${service.id}`} className="btn btn-line">
              {service.name}
            </a>
          ))}
        </nav>
      </section>

      {services.map((service) => (
        <Fragment key={service.id}>
          <section id={service.id} className="wrap">
            <div className="grid gap-xl border-t-2 border-ink service py-xl md:grid-cols-2 md:gap-3xl">
              <div>
                <h2>{service.name}</h2>
                <p className="lead mt-lg">{service.detail}</p>
              </div>
              <div>
                <ul className="checks">
                  {service.included.map((item) => (
                    <li key={item}>
                      <Tick />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-lg">
                  <strong className="font-medium">A sign you need this:</strong> {service.ask}
                </p>
              </div>
            </div>
          </section>
          {service.id === "marketing" && (
            <section className="night section-s" aria-label="Video ads we made">
              <div className="wrap">
                <h3 className="mb-lg">Ads we made for our own page</h3>
                <AdPlayer />
              </div>
            </section>
          )}
        </Fragment>
      ))}

      <section className="section-s bg-paper-2">
        <div className="wrap grid gap-2xl md:grid-cols-[5fr_7fr]">
          <div>
            <h2>Ask this before you pay for a website</h2>
            <p className="lead mt-lg">Put these five questions to every developer you speak to, including us.</p>
          </div>
          <dl className="facts">
            {questions.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Close
        title="Not sure which one it is?"
        line="Tell us what happened and we will say which service fits, or if you need none of them."
      />
    </>
  );
}
