import type { CSSProperties } from "react";
import Cube, { type CubeKind } from "../v2/Cube";
import TransitionLink from "../v2/TransitionLink";

// Door lines: Roger, Dec 21, 2026 (the v10 lines stay on the pillar cards lower down).
const DOORS: { kind: CubeKind; name: string; line: string; href: string }[] = [
  { kind: "story", name: "Story", line: "How you express who you are and what you do.", href: "/services#story" },
  { kind: "space", name: "Space", line: "The places and experiences you create.", href: "/services#space" },
  { kind: "system", name: "System", line: "The tools and processes behind your work.", href: "/services#system" },
  { kind: "trio", name: "All three", line: "A shared direction across your business.", href: "/services" },
];

/**
 * The first screen of Home. "Welcome." is a display line; the sentence under it
 * is the page's one h1, so search engines read what the company is.
 * Four doors lead into Services. The cubes draw themselves in (see V2Motion).
 */
export default function WelcomeHero() {
  return (
    <section className="ccg2 relative px-6 pb-20 pt-10 md:px-12 md:pt-16 lg:min-h-[calc(100dvh-5rem)] lg:px-16 lg:pt-[clamp(1.5rem,4vh,4rem)]">
      <div className="welcome mx-auto w-full max-w-7xl">
        <p className="hello" aria-hidden="true">
          Welcome.
        </p>
        <h1 className="wline">
          Clark Creative Group is a design studio and advisory. We design the
          story a business tells, the spaces it lives in, and the systems that
          run it.
        </h1>
        <p className="wsee">
          <a href="#work">See an example</a>
        </p>
        <p className="wq">Where would you like to start?</p>
        <nav className="doors" aria-label="Where to start">
          {DOORS.map((d, i) => (
            <TransitionLink
              key={d.name}
              href={d.href}
              className="door opens"
              style={{ "--i": i } as CSSProperties}
            >
              <Cube kind={d.kind} px={132} />
              <span className="dn">{d.name}</span>
              <span className="dd">{d.line}</span>
            </TransitionLink>
          ))}
        </nav>
        <p className="wfoot">
          Unsure where to start?{" "}
          <TransitionLink href="/contact">
            Book thirty minutes with Roger and Hattie.
          </TransitionLink>
        </p>
      </div>
    </section>
  );
}
