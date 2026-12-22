"use client";
import { useState } from "react";
import { infoPages } from "../lib/info-pages";

export default function InfoSwitcher() {
  const [index, setIndex] = useState(0);
  const current = infoPages[index];
  return (
    <>
      <main className="page">
        <h1>{current.heading ?? current.title}</h1>
        <p className="intro">{current.intro}</p>
        {current.sections.map((s) => (
          <section className="card" key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </section>
        ))}
      </main>
      <nav className="switcher" aria-label="Info pages">
        {infoPages.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className={i === index ? "switch-btn active" : "switch-btn"}
            aria-current={i === index ? "page" : undefined}
            onClick={() => setIndex(i)}
          >
            {p.title}
          </button>
        ))}
      </nav>
    </>
  );
}
