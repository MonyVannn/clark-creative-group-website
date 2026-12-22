"use client";

import { useEffect, useRef, useState } from "react";
import Cube from "../v2/Cube";
import { PILLARS, SERVICES_BODY, SHOW_MEANINGS, type PillarId } from "@/app/lib/pillars";
import "./services.css";

/**
 * The three disciplines on Services (Roger's notes, Dec 22, 2026): three cards side by side,
 * one open at a time. Opening a card lifts the block off its cube and shows what is inside:
 * the promise, the paragraph and the list of services. A link such as /services#space
 * (the doors on Home) opens that card. On narrow screens the cards stack.
 */
export default function DisciplineCards() {
  const [active, setActive] = useState(0);
  // The service whose plain meaning is showing, if any.
  const [openService, setOpenService] = useState<string | null>(null);
  const hoverTimer = useRef<number | null>(null);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace("#", "") as PillarId;
      const idx = PILLARS.findIndex((p) => p.id === id);
      if (idx !== -1) setActive(idx);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const open = (i: number) => {
    setActive(i);
    setOpenService(null);
  };
  // Pointing at a card opens it after a short pause, so crossing the row does not flick through all three.
  const hoverIn = (i: number) => {
    if (!matchMedia("(hover: hover) and (min-width: 1128px)").matches) return;
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => open(i), 140);
  };
  const hoverOut = () => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
  };

  return (
    <section className="relative w-full px-6 pb-16 md:px-12 md:pb-24 lg:px-16" aria-label="Our three disciplines">
      <div className="ccg2 mx-auto w-full max-w-7xl">
        <div className="svc" data-active={active}>
        {PILLARS.map((p, i) => {
          const on = i === active;
          const copy = SERVICES_BODY[p.id];
          return (
            <article
              key={p.id}
              id={p.id}
              className={`svc-card opens${on ? " open on" : ""}`}
              onMouseEnter={() => hoverIn(i)}
              onMouseLeave={hoverOut}
            >
              <button
                type="button"
                className="svc-head"
                aria-expanded={on}
                aria-controls={`svc-${p.id}`}
                onClick={() => open(i)}
              >
                <span className="svc-cube">
                  <Cube kind={p.id} px={230} entrance={false} />
                </span>
                <span className="svc-name">{p.name}</span>
                <span className="svc-line">{p.line}</span>
              </button>
              <div className="svc-more" id={`svc-${p.id}`} inert={!on}>
                <div className="svc-in">
                  <p className="svc-promise">{p.promise}</p>
                  {copy.body.map((para) => (
                    <p className="svc-body" key={para}>
                      {para}
                    </p>
                  ))}
                  {copy.link && (
                    <p className="svc-link">
                      <a href={copy.link.href} target="_blank" rel="noreferrer">
                        {copy.link.text} <span aria-hidden="true">↗</span>
                      </a>
                    </p>
                  )}
                  <ul className="svc-list">
                    {p.services.map((s) => {
                      const shown = SHOW_MEANINGS && openService === s.name;
                      return (
                        <li key={s.name} className={shown ? "shown" : undefined}>
                          {SHOW_MEANINGS ? (
                            <>
                              <button
                                type="button"
                                aria-expanded={shown}
                                onMouseEnter={() => setOpenService(s.name)}
                                onFocus={() => setOpenService(s.name)}
                                onClick={() => setOpenService(shown ? null : s.name)}
                              >
                                {s.name}
                              </button>
                              <p className="svc-mean">
                                <span>{s.meaning}</span>
                              </p>
                            </>
                          ) : (
                            <span className="svc-plain">{s.name}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
        </div>
      </div>
    </section>
  );
}
