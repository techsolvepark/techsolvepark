"use client";

import { useRef, useState } from "react";
import { services } from "@/lib/site";

/** Services in the main menu: a normal link, plus a list that opens on hover, tap or keyboard. */
export function ServicesMenu({ current }: { current: boolean }) {
  const [open, setOpen] = useState(false);
  const hovering = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);

  const hover = (inside: boolean) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    hovering.current = inside;
    setOpen(inside);
  };

  return (
    <div
      className="drop"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(event) => {
        if (!hovering.current && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      <a href="/services/" aria-current={current ? "page" : undefined}>
        Services
      </a>
      <button
        ref={toggle}
        type="button"
        aria-label="Show all services"
        aria-expanded={open}
        aria-controls="services-list"
        onClick={() => setOpen(hovering.current || !open)}
      >
        <svg viewBox="0 0 12 8" aria-hidden="true">
          <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      <ul id="services-list" className="drop-list" hidden={!open}>
        {services.map((service) => (
          <li key={service.id}>
            <a
              href={`/services/#${service.id}`}
              onClick={() => {
                hovering.current = false;
                setOpen(false);
              }}
            >
              <strong>{service.name}</strong>
              <span>{service.line}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
