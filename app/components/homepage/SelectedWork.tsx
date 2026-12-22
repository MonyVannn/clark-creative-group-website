import Image from "next/image";
import Cube, { type CubeKind } from "../v2/Cube";

const PILLARS: { kind: Exclude<CubeKind, "trio">; name: string }[] = [
  { kind: "story", name: "Story" },
  { kind: "space", name: "Space" },
  { kind: "system", name: "System" },
];

type Work = {
  name: string;
  logo: { src: string; width: number; height: number; show: number };
  thumb: { src: string; alt: string };
  /** the pillars we worked in; the others show dim */
  did: string[];
  /** the logo is the name written out, so the name is not repeated under it */
  nameInLogo?: boolean;
  /** done together with re•world */
  withReworld?: boolean;
  text: string;
};

// Copy: Roger, Dec 21, 2026.
const WORK: Work[] = [
  {
    name: "Immersive Studio",
    logo: { src: "/cases/logo-immersive.png", width: 219, height: 150, show: 54 },
    thumb: { src: "/cases/work-immersive.jpg", alt: "Clients standing on a projected floor plan, facing a full-height rendering on the studio wall" },
    did: ["Story", "System"],
    withReworld: true,
    text: "Clients can walk through a building before construction begins. We developed the software that projects architectural plans at full scale on the floor and coordinates views across two walls. Alongside re•world, we also helped shape the launch story and websites.",
  },
  {
    name: "Boulder Creek",
    logo: { src: "/cases/logo-boulder.png", width: 322, height: 120, show: 44 },
    thumb: { src: "/cases/work-boulder.jpg", alt: "The maps page of the Boulder Creek campus app, with aerial views of the grounds" },
    did: ["Story", "Space", "System"],
    withReworld: true,
    text: "In partnership with re•world, our work at Boulder Creek has taken us from the design of the grounds to the day-to-day operations of the retreat. We built an application that brings bookings, quotes, availability, and campus maps together, and a weekly system for the internal team.",
  },
  {
    name: "cōpow",
    logo: { src: "/cases/logo-copow.png", width: 331, height: 96, show: 26 },
    thumb: { src: "/cases/work-copow.jpg", alt: "The opening frame of the cōpow film: the wordmark beside a spill of fresh produce" },
    did: ["Story", "Space", "System"],
    nameInLogo: true,
    text: "We work with cōpow to articulate the idea behind a regional food network. We helped design retail stores, produced creative assets, and created a branded intake experience for collaborators and partners.",
  },
];

/** Selected work on Home: three quiet rows. The small cubes show which of the three we did. */
export default function SelectedWork() {
  return (
    <section id="work" className="relative w-full scroll-mt-24 px-6 py-16 md:px-12 md:py-28 lg:px-16">
      <div className="ccg2 mx-auto w-full max-w-7xl">
        <h2 className="sh">Selected work</h2>
        <div className="works">
          {WORK.map((w) => (
            <article className="work" key={w.name}>
              <header className="wk-id">
                <div className="wk-logo">
                  <Image
                    src={w.logo.src}
                    alt=""
                    width={w.logo.width}
                    height={w.logo.height}
                    style={{ height: w.logo.show, width: "auto" }}
                  />
                </div>
                <h3 className={w.nameInLogo ? "sr-only" : undefined}>{w.name}</h3>
                {w.withReworld && <p className="wk-with">with re•world</p>}
              </header>
              <div className="wk-body">
                <ul className="wk-marks" aria-label={`Our part: ${w.did.join(", ")}`}>
                  {PILLARS.map((p) => {
                    const on = w.did.includes(p.name);
                    return (
                      <li key={p.name} className={on ? "opens open" : "off"} aria-hidden="true">
                        <Cube kind={p.kind} px={48} entrance={false} />
                        <span>{p.name}</span>
                      </li>
                    );
                  })}
                </ul>
                <p className="wk-text">{w.text}</p>
              </div>
              <figure className="wk-thumb">
                <Image src={w.thumb.src} alt={w.thumb.alt} width={480} height={300} sizes="(min-width: 900px) 240px, 60vw" />
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
