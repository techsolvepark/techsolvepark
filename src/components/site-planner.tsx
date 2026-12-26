"use client";

import { useState } from "react";

const plans = [
  {
    id: "products",
    tab: "I sell products",
    name: "Online store",
    line: "Customers browse, pay and order without sending you a message first.",
    root: "Home",
    pages: ["Shop by category", "Product page", "Cart and checkout", "Delivery and returns"],
  },
  {
    id: "service",
    tab: "I offer a service",
    name: "Business website",
    line: "People see what you do, where you are and how to reach you.",
    root: "Home",
    pages: ["Services", "Photos of your work", "Hours and map", "Contact and WhatsApp"],
  },
  {
    id: "freelancer",
    tab: "I am a freelancer",
    name: "Portfolio",
    line: "Your best work first, so the client decides before the call.",
    root: "Home",
    pages: ["Selected work", "One page per project", "About you", "Hire me"],
  },
  {
    id: "offer",
    tab: "I have one offer",
    name: "Landing page",
    line: "One page, one offer and one button. Good for ads.",
    root: "The offer",
    pages: ["Who it is for", "What they get", "Questions", "Order button"],
  },
];

export function SitePlanner() {
  const [active, setActive] = useState(1);
  const plan = plans[active];

  return (
    <div className="planner">
      <div role="group" aria-label="What do you do?" className="planner-tabs">
        {plans.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
            {item.tab}
          </button>
        ))}
      </div>
      <div className="planner-sheet" aria-live="polite">
        <div>
          <h3>{plan.name}</h3>
          <p className="mt-sm">{plan.line}</p>
        </div>
        <div key={plan.id} className="sitemap" data-single={plan.id === "offer" || undefined}>
          <p className="sitemap-root">{plan.root}</p>
          <ul>
            {plan.pages.map((page) => (
              <li key={page}>{page}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
