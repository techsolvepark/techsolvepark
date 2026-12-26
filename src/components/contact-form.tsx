"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { problems, site, whatsappLink } from "@/lib/site";
import { Tick } from "./tick";

type Errors = { name?: string; message?: string };

/** Turns the ticked problems into a WhatsApp message. Nothing is stored or sent by this site. */
export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [link, setLink] = useState("");

  // Tick what the visitor already chose on the home page.
  useEffect(() => {
    const chosen = new URLSearchParams(window.location.search).getAll("need");
    form.current?.querySelectorAll<HTMLInputElement>('input[name="need"]').forEach((box) => {
      if (chosen.includes(box.value)) box.checked = true;
    });
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const needs = problems.filter((problem) => data.getAll("need").includes(problem.id));

    const found: Errors = {};
    if (!name) found.name = "Write your name so we know who is messaging.";
    if (!message && needs.length === 0) found.message = "Tick a problem above or describe it here.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setLink("");
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const url = whatsappLink(
      [`Hello Tech Solve Park, I am ${name}.`, ...needs.map((need) => `- ${need.label}`), message].filter(Boolean).join("\n"),
    );
    setLink(url);
    window.open(url, "_blank", "noopener");
  }

  const field = (key: keyof Errors) => ({
    id: key,
    name: key,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });
  const error = (key: keyof Errors) =>
    errors[key] ? <p id={`${key}-error`} className="field-error">{errors[key]}</p> : null;

  return (
    <form ref={form} onSubmit={submit} noValidate className="block-form">
      <fieldset className="needs">
        <legend>What needs solving?</legend>
        {problems.map((problem) => (
          <label key={problem.id} className="need">
            <input type="checkbox" name="need" value={problem.id} autoComplete="off" />
            <span className="need-box"><Tick /></span>
            {problem.label}
          </label>
        ))}
      </fieldset>
      <div className="field field-wide">
        <label htmlFor="name">Your name</label>
        <input type="text" autoComplete="name" {...field("name")} />
        {error("name")}
      </div>
      <div className="field field-wide">
        <label htmlFor="message">Tell us more</label>
        <textarea rows={5} {...field("message")} />
        {error("message")}
      </div>
      <div className="form-foot">
        <button type="submit" className="btn btn-ink">Continue on WhatsApp</button>
        <p role="status">
          {link ? (
            <>Your message is ready in WhatsApp. Press send there. <a href={link} rel="noopener">Open it again</a></>
          ) : (
            <>No WhatsApp? Email <a href={`mailto:${site.email}`}>{site.email}</a></>
          )}
        </p>
      </div>
    </form>
  );
}
