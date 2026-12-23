"use client";

import { useEffect, useRef } from "react";
import Cube, { type CubeKind } from "../v2/Cube";
import "./IntroLeadIn.css";

/**
 * Under the welcome: the problem as a picture, the words second.
 * A crowd of loose pieces, every one turned its own way, gathers into three cubes
 * as the visitor scrolls. One line shows at a time.
 *
 * Words: the first line is Roger's outside problem (Dec 20), the small line under it is his
 * from Dec 2, the second and third are his edit typed on the Figma page (read Dec 22).
 * The three cubes run Space, Story, System (his note: "we're going space first actually").
 *
 * Without scripts, or with reduced motion, nothing is pinned and nothing moves:
 * the three cubes stand open and the lines read one under the other.
 */

const THREE: { kind: CubeKind; name: string; line: string }[] = [
  { kind: "space", name: "Space", line: "The physical and digital spaces it touches." },
  { kind: "story", name: "Story", line: "The story around the business." },
  { kind: "system", name: "System", line: "The systems and processes that run it." },
];

/* One loose piece is a small cube outline or one of its three faces, drawn around 0,0. U is its edge. */
const U = 13;
const A = +(U * 0.866).toFixed(2);
const H = U / 2;
const SHAPES = [
  // whole cube: outline, then the three inner edges
  `M0 ${-U} L${A} ${-H} L${A} ${H} L0 ${U} L${-A} ${H} L${-A} ${-H} Z M0 0 L0 ${U} M0 0 L${A} ${-H} M0 0 L${-A} ${-H}`,
  // top face
  `M0 ${-U} L${A} ${-H} L0 0 L${-A} ${-H} Z`,
  // left face
  `M${-A} ${-H} L0 0 L0 ${U} L${-A} ${H} Z`,
  // right face
  `M${A} ${-H} L${A} ${H} L0 ${U} L0 0 Z`,
];

type Bit = { k: number; shape: number; x: number; y: number; r: number; s: number; o: number; d: number; hot: boolean; hatch: boolean };

/* The same scatter on the server and in the browser: a small seeded generator, never Math.random. */
function scatter(count: number, cols: number): Bit[] {
  let seed = 20261222;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const rows = Math.ceil(count / cols);
  return Array.from({ length: count }, (_, i) => {
    const shape = Math.floor(rnd() * 4);
    return {
      k: i % 3,
      shape,
      x: ((i % cols) + 0.12 + rnd() * 0.76) / cols,
      y: (Math.floor(i / cols) + 0.12 + rnd() * 0.76) / rows,
      r: Math.round((rnd() * 2 - 1) * 170),
      s: +(0.7 + rnd() * 0.95).toFixed(2),
      o: +(0.4 + rnd() * 0.45).toFixed(2),
      d: +rnd().toFixed(2),
      hot: rnd() < 0.09,
      hatch: shape > 0 && rnd() < 0.55,
    };
  });
}
const BITS = scatter(54, 9);

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export default function IntroLeadIn() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cubes = useRef<HTMLDivElement>(null);
  const bits = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    const st = stage.current;
    const cb = cubes.current;
    const svg = bits.current;
    if (!el || !tr || !st || !cb || !svg) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pieces = Array.from(svg.querySelectorAll<SVGGElement>("g.li-bit"));
    const figs = Array.from(cb.querySelectorAll<HTMLElement>(".li-fig"));
    let w = 0;
    let h = 0;
    let targets: { x: number; y: number; s: number }[] = [];
    let beat = -1;
    let frame = 0;

    /* Where each cube stands inside the stage, so the pieces know where to gather. */
    const measure = () => {
      const box = st.getBoundingClientRect();
      w = box.width;
      h = box.height;
      targets = figs.map((f) => {
        const c = f.querySelector(".cube")?.getBoundingClientRect();
        if (!c) return { x: w / 2, y: h / 2, s: 3 };
        // the cube's body sits at 114/180 of its drawing, and its edge is 0.375 of its width
        return { x: c.left - box.left + c.width / 2, y: c.top - box.top + c.height * (114 / 180), s: (c.width * 0.375) / U };
      });
    };

    const draw = () => {
      frame = 0;
      const rect = tr.getBoundingClientRect();
      const p = clamp(-rect.top / Math.max(1, rect.height - window.innerHeight));
      const now = p < 0.22 ? 0 : p < 0.74 ? 1 : 2;
      if (now !== beat) {
        beat = now;
        el.dataset.beat = String(now);
        figs.forEach((f) => f.classList.toggle("open", now === 2));
      }
      const gather = clamp((p - 0.18) / 0.44);
      const swap = clamp((p - 0.62) / 0.1);
      cb.style.setProperty("--c", swap.toFixed(3));
      svg.style.opacity = (1 - swap).toFixed(3);
      for (let i = 0; i < pieces.length; i++) {
        const b = BITS[i];
        const t = ease(clamp(gather * 1.35 - b.d * 0.35));
        const to = targets[b.k];
        const x = mix(b.x * w, to.x, t);
        const y = mix(b.y * h, to.y, t);
        pieces[i].setAttribute(
          "transform",
          `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(b.r * (1 - t)).toFixed(1)}) scale(${mix(b.s, to.s, t).toFixed(3)})`,
        );
        pieces[i].style.opacity = mix(b.o, 0.9, t).toFixed(2);
        pieces[i].style.setProperty("--h", (1 - t).toFixed(2));
      }
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      measure();
      queue();
    };

    el.classList.add("is-live");
    measure();
    draw();
    const ro = new ResizeObserver(resize);
    ro.observe(st);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", resize);
    // the display face arrives late and moves the cubes a little
    document.fonts?.ready.then(resize).catch(() => {});

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", resize);
      if (frame) cancelAnimationFrame(frame);
      el.classList.remove("is-live");
      delete el.dataset.beat;
    };
  }, []);

  return (
    <section ref={root} className="intro-section leadin relative w-full px-6 md:px-12 lg:px-16">
      <div ref={track} className="li-track">
        <div className="li-pin mx-auto w-full max-w-7xl">
          <div ref={stage} className="li-stage">
            <svg
              ref={bits}
              className="li-bits"
              role="img"
              aria-label="A crowd of small loose pieces, each turned its own way, gathers into three cubes."
            >
              <defs>
                <pattern id="li-hatch" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
                  <line x1="0" y1="0" x2="0" y2="3.2" />
                </pattern>
              </defs>
              {BITS.map((b, i) => (
                <g key={i} className={`li-bit${b.hot ? " hot" : ""}`}>
                  {b.hatch && <path className="li-h" d={SHAPES[b.shape]} />}
                  <path className="li-l" d={SHAPES[b.shape]} />
                </g>
              ))}
            </svg>
            <div ref={cubes} className="li-cubes">
              {THREE.map((t, i) => (
                <div key={t.kind} className="li-fig opens" style={{ ["--i" as string]: i }}>
                  <Cube kind={t.kind} px={132} entrance={false} />
                  <p className="li-name">{t.name}</p>
                  <p className="li-line">{t.line}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="li-caps">
            <div className="li-cap" data-b="0">
              <p className="li-big">
                <span>A million tools.</span> <span>A million consultants.</span>
              </p>
              <p className="li-small">
                A lot of the businesses we work with feel a strong pull to blend their business and their life. Others
                don&apos;t know who to trust or where to start.
              </p>
            </div>
            <div className="li-cap" data-b="1">
              <p className="li-big">
                Imagine a strong vision and the right environment combined with storytelling that brings life.
              </p>
            </div>
            <div className="li-cap" data-b="2">
              <p className="li-big">We align how the business feels, communicates, and functions.</p>
            </div>
          </div>

          <div className="li-rail" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </section>
  );
}
