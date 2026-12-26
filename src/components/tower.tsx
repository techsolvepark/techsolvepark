"use client";

import { useState, type CSSProperties } from "react";
import { problems } from "@/lib/site";
import { Tick } from "./tick";

/**
 * The logo's building as a working form: each window is a problem.
 * It is a plain GET form, so it still reaches the contact page without scripts.
 */
export function Tower() {
  const [count, setCount] = useState(0);

  return (
    <form
      action="/contact/"
      method="get"
      className="tower"
      onChange={(event) => setCount(new FormData(event.currentTarget).getAll("need").length)}
    >
      <span className="tower-side tower-side-left" aria-hidden="true" />
      <span className="tower-side tower-side-right" aria-hidden="true" />
      <div className="tower-body">
        <fieldset className="tower-windows">
          <legend>Tick your problem</legend>
          {problems.map((problem, index) => (
            <label key={problem.id} className="pane" style={{ "--i": index } as CSSProperties}>
              <input type="checkbox" name="need" value={problem.id} autoComplete="off" />
              <span>{problem.label}</span>
              <Tick />
            </label>
          ))}
        </fieldset>
        <button type="submit" className="btn tower-door">
          <span aria-live="polite">
            {count === 0 ? "Send my problem" : count === 1 ? "Send 1 problem" : `Send ${count} problems`}
          </span>
        </button>
      </div>
    </form>
  );
}
