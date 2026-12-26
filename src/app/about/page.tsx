import type { Metadata } from "next";
import { Close } from "@/components/close";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who is behind Tech Solve Park in Islamabad and how we work with small businesses.",
};

const promises = [
  { q: "One price, told early", a: "The plan we send has the time and the price in it. You decide after reading it." },
  { q: "Plain words", a: "If we cannot explain a fix in simple language, we have not understood your problem yet." },
  { q: "Work you can see", a: "You get to look at the work while it is being built, not only at the end." },
  { q: "Help after launch", a: "Your project does not end on launch day. You can still message us." },
];

export default function About() {
  return (
    <>
      <section className="wrap page-top">
        <div className="grid gap-xl md:grid-cols-[7fr_5fr] md:gap-3xl">
          <div className="grid content-start gap-md">
            <h1 className="mb-md max-w-[12ch]">Started by a student, built in Islamabad</h1>
            <p className="lead">
              {site.founder}, a full stack developer and digital marketer, started Tech Solve Park while still a
              student.
            </p>
            <p>
              A shop owner should not need one person for the website, another for the logo and a third for the laptop.
              So we put websites, apps, marketing, design and IT support under one roof.
            </p>
            <p>
              We are still learning every day, and we share what we learn on{" "}
              <a href={site.instagram} rel="me noopener">
                Instagram
              </a>
              .
            </p>
          </div>
          <div>
            <img
              className="founder"
              src="/founder.webp"
              width={720}
              height={720}
              alt={`3D cartoon of ${site.founder} holding a laptop`}
            />
            <dl className="facts">
              <div>
                <dt>Founder</dt>
                <dd>{site.founder}</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{site.city}, also serving Rawalpindi and Punjab</dd>
              </div>
              <div>
                <dt>We build with</dt>
                <dd>React, Next.js and .NET</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="night section-s">
        <div className="wrap">
          <h2>What you can hold us to</h2>
          <ul className="mt-xl grid gap-x-3xl gap-y-xl md:grid-cols-2">
            {promises.map((item) => (
              <li key={item.q} className="border-t border-night-rule pt-lg">
                <h3>{item.q}</h3>
                <p className="mt-sm max-w-[44ch] text-night-muted">{item.a}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Close title="Have a problem for us?" line="Small ones count too." />
    </>
  );
}
