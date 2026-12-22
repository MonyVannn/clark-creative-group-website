import type { CSSProperties } from "react";
import { STACK_MARKUP } from "../v2/cubeMarkup";

/** The whole ruler is 120 days wide. */
const AXIS_DAYS = 120;
const at = (days: number) => `${((days / AXIS_DAYS) * 100).toFixed(2)}%`;

type Note = { day: number; when: string; what: string };
type Tier = {
  name: string;
  /** which cube stack sits under the name: one, two or many */
  stack: "one" | "two" | "many";
  days: string;
  /** the shortest it runs, and the longest (in days) */
  from: number;
  to: number;
  /** carries on past the end of the ruler */
  ongoing?: boolean;
  notes: Note[];
};

// Lengths are Roger's (Dec 2). The notes are examples drawn from each tier's "Includes" list.
const TIERS: Tier[] = [
  {
    name: "Foundation",
    stack: "one",
    days: "7 to 14 days",
    from: 7,
    to: 14,
    notes: [
      { day: 1, when: "day 1", what: "We meet, and get clear on the brand" },
      { day: 7, when: "day 7", what: "Messaging direction, and a strategy for your website" },
      { day: 14, when: "by day 14", what: "Recommendations and a next-step roadmap, in your hands" },
    ],
  },
  {
    name: "Build",
    stack: "two",
    days: "30 to 60 days",
    from: 30,
    to: 60,
    notes: [
      { day: 7, when: "week 1", what: "Strategic deep dive" },
      { day: 30, when: "day 30", what: "Brand and website refined, offer and messaging aligned" },
      { day: 60, when: "by day 60", what: "Systems, design, and support putting it all in place" },
    ],
  },
  {
    name: "Expansion Partner",
    stack: "many",
    days: "90 days, then month to month",
    from: 90,
    to: 120,
    ongoing: true,
    notes: [
      { day: 1, when: "from day 1", what: "Creative direction, and someone to call" },
      { day: 30, when: "each month", what: "Strategic guidance, messaging and offer support" },
      { day: 90, when: "day 90", what: "Systems refined, and we carry on a month at a time" },
    ],
  },
];

const TICKS = Array.from({ length: 13 }, (_, i) => i * 10);
const LABELS = [0, 30, 60, 90, 120];

function Stack({ kind }: { kind: Tier["stack"] }) {
  const s = STACK_MARKUP[kind];
  return (
    <svg
      className="tq"
      viewBox={s.viewBox}
      style={{ width: s.width }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: s.html }}
    />
  );
}

/** How We Work on Home: the three tiers drawn on one ruler of days. */
export default function TiersSection() {
  return (
    <section className="relative w-full px-6 py-16 md:px-12 md:py-28 lg:px-16">
      <div className="ccg2 mx-auto w-full max-w-7xl">
        {/* Heading and line: Roger, typed on the Figma page (read Dec 22, 2026) */}
        <h2 className="sh">Build Paths</h2>
        <p className="opt">Flexible options and solutions</p>
        <div className="ruler">
          <div className="axis" aria-hidden="true">
            <div className="tk">
              {TICKS.map((d) => (
                <i key={d} className={d % 30 === 0 ? "maj" : undefined} style={{ left: at(d) }} />
              ))}
            </div>
            <div className="lb">
              {LABELS.map((d) => (
                <span key={d} style={{ left: at(d) }}>
                  {d === AXIS_DAYS ? `${d} days` : d}
                </span>
              ))}
            </div>
          </div>
          {TIERS.map((t) => {
            // the latest note sits on the top line, so no leader crosses a label
            const notes = [...t.notes].sort((a, b) => b.day - a.day);
            return (
              <div className="tier" key={t.name}>
                <h3>
                  {t.name}
                  <Stack kind={t.stack} />
                </h3>
                <div className="trk">
                  <div className="bar">
                    <span className="solid" style={{ width: at(t.from) }} />
                    {t.ongoing ? (
                      <>
                        <span className="more" style={{ left: at(t.from) }} />
                        <span className="days end">{t.days}</span>
                      </>
                    ) : (
                      <>
                        <span className="range" style={{ left: at(t.from), width: at(t.to - t.from) }} />
                        <span className="days" style={{ left: at(t.to) }}>
                          {t.days}
                        </span>
                      </>
                    )}
                  </div>
                  <ol className="lead">
                    {notes.map((n, row) => (
                      <li
                        key={n.when}
                        className={n.day > 70 ? "flip" : undefined}
                        style={{ "--x": at(n.day), "--r": row } as CSSProperties}
                      >
                        <i className="ld" />
                        <span className="lt">
                          <b>{n.when}</b>
                          {n.what}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            );
          })}
        </div>
        <p className="tnote">The small notes are examples of what happens when.</p>
      </div>
    </section>
  );
}
