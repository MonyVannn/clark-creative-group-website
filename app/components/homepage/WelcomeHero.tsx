"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, type CSSProperties, type MouseEvent } from "react";
import Cube, { type CubeKind } from "../v2/Cube";
import TransitionLink from "../v2/TransitionLink";
import { ALL_THREE, PILLARS } from "@/app/lib/pillars";

// The doors, in the one order: Space, Story, System, then all three.
// Each carries a question (drafts, see lib/pillars.ts) and leads to its card on Services.
const DOORS: { kind: CubeKind; name: string; ask: string; href: string }[] = [
  ...PILLARS.map((p) => ({ kind: p.id as CubeKind, name: p.name, ask: p.ask, href: `/services#${p.id}` })),
  { kind: "trio", name: ALL_THREE.name, ask: ALL_THREE.ask, href: "/services" },
];

/** How long the walk into the cube takes, in milliseconds. The veil in v2.css (.going .wveil) is timed to it. */
const INTO_MS = 760;

/**
 * The first screen of Home (Roger's notes, Dec 22, 2026): a quiet line that says what the
 * company is (the page's one h1), "Welcome." as the display line, then the question and
 * straight into the doors. A click on a door walks into its cube, then opens that card on Services.
 */
export default function WelcomeHero() {
  const router = useRouter();
  const section = useRef<HTMLElement>(null);
  const leaving = useRef(false);

  const into = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (leaving.current) return;
    const door = e.currentTarget;
    const cube = door.querySelector<SVGElement>(".cube");
    if (!cube || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(href);
      return;
    }
    leaving.current = true;
    // Aim at the middle of the cube's open space, and grow until its frame is past every edge of the screen.
    const r = cube.getBoundingClientRect();
    const zx = window.innerWidth / 2 - (r.left + r.width / 2);
    const zy = window.innerHeight / 2 - (r.top + r.height * 0.6);
    const grow = (Math.hypot(window.innerWidth, window.innerHeight) / r.width) * 2.2;
    const k0 = parseFloat(getComputedStyle(cube).getPropertyValue("--k")) || 1;
    door.classList.add("open", "into");
    section.current?.classList.add("going");
    let t0 = 0;
    const step = (now: number) => {
      if (!t0) t0 = now;
      const u = Math.min(1, (now - t0) / INTO_MS);
      const size = Math.pow(grow, u * u); // slow at first, then through the frame
      const move = 1 - Math.pow(1 - Math.min(1, u * 1.6), 3); // centred well before the end
      cube.style.transform = `translate(${zx * move}px, ${zy * move}px) scale(${size})`;
      cube.style.setProperty("--k", String(k0 * size)); // keeps the lines hairline while the cube grows
      if (u < 1) requestAnimationFrame(step);
      else router.push(href);
    };
    requestAnimationFrame(step);
  };

  return (
    <section
      ref={section}
      className="ccg2 whero relative px-6 pb-20 pt-10 md:px-12 md:pt-16 lg:min-h-[calc(100dvh-5rem)] lg:px-16 lg:pt-[clamp(1.5rem,4vh,4rem)]"
    >
      <div className="welcome mx-auto w-full max-w-7xl">
        <h1 className="wkick">Clark Creative Group is a design studio and advisory.</h1>
        <p className="hello" aria-hidden="true">
          Welcome.
        </p>
        <p className="wq">Where would you like to start?</p>
        <nav className="doors" aria-label="Where to start">
          {DOORS.map((d, i) => (
            <Link
              key={d.name}
              href={d.href}
              className="door opens"
              style={{ "--i": i } as CSSProperties}
              onClick={(e) => into(e, d.href)}
            >
              <Cube kind={d.kind} px={132} />
              <span className="dn">{d.name}</span>
              <span className="da">{d.ask}</span>
            </Link>
          ))}
        </nav>
        <p className="wfoot">
          <a className="wsee" href="#work">
            See an example
          </a>
          <span className="wsep" aria-hidden="true" />
          Unsure where to start?{" "}
          <TransitionLink href="/contact">
            Book thirty minutes with Roger and Hattie.
          </TransitionLink>
        </p>
      </div>
      {/* Fades to the page colour at the end of the walk into a cube, so the next page opens from the same ground. */}
      <div className="wveil" aria-hidden="true" />
    </section>
  );
}
