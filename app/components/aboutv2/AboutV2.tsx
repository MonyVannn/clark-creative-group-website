import type { CSSProperties } from "react";
import AnimatedCopy from "../ui/AnimatedCopy";
import Cube, { type CubeKind } from "../v2/Cube";
import TransitionLink from "../v2/TransitionLink";
import Duo from "./Duo";
import Rise from "./Rise";
import "./aboutv2.css";

// All of the words below are Roger's About copy (Dec 21, 2026), as the first About page carries them.

const PEOPLE: {
  name: string;
  role: string;
  marks: { kind: CubeKind; label: string }[];
  bio: string[];
  linkedin: string;
}[] = [
  {
    name: "Roger Clark",
    role: "Co-founder · Architecture & Systems",
    marks: [
      { kind: "space", label: "Space" },
      { kind: "system", label: "System" },
    ],
    bio: [
      "Roger is an architect licensed in Montana and Idaho. His work has ranged from private residences and wellness retreats to the software and operating systems behind growing businesses.",
      "He's interested in how things fit together. How a building responds to its surroundings, how a business organizes its work, and how decisions made early on shape what becomes possible later.",
      "At Clark Creative Group, Roger leads architectural design, technology, and systems development.",
    ],
    linkedin: "https://www.linkedin.com/in/roger-clark-30a2a0b0/",
  },
  {
    name: "Hattie Clark",
    role: "Co-founder · Story & Partnerships",
    marks: [{ kind: "story", label: "Story" }],
    bio: [
      "Hattie has a way of listening to the half-formed version of an idea and handing it back in words that feel like your own.",
      "Her work spans brand storytelling, interviews, creative partnerships, and in-person experiences. She's particularly interested in the conversations and relationships that give an idea somewhere to go.",
      "At Clark Creative Group, Hattie leads storytelling, communications, and strategic partnerships.",
    ],
    linkedin: "https://www.linkedin.com/in/hattie-clark-5a8161105/",
  },
];

const BELIEFS = [
  {
    title: "Clarity comes first.",
    text: "A good question early in a project can change the direction of everything that follows. We make room for those conversations.",
  },
  {
    title: "Our environments shape us.",
    text: "The spaces we inhabit influence how we think, work, and relate to one another. That's something architecture taught us, and something we carry into every project.",
  },
  {
    title: "Life is a blend, not a balance.",
    text: "We started this company because we wanted a say in how we spend our days, who we spend them with, and what we contribute through our work.",
  },
  {
    title: "Use what you have.",
    text: "An existing building, a trusted relationship, a tool that's already working. Some of the best decisions begin with recognizing the best value already in front of you.",
  },
];

const VENTURES = [
  {
    text: "CCG Automation is our systems practice, where we build software, connected workflows, and digital infrastructure for businesses.",
    link: "Explore CCG Automation",
    href: "https://ccg-automation.com",
  },
  {
    text: "re•world is a venture we co-founded around the development of regenerative places and communities. Roger leads architecture and systems, and Hattie leads culture and strategic partnerships.",
    link: "Explore re•world",
    href: "https://www.reworld.us",
  },
];

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** About, second take: hero with both founders, the statement, the two bios, what we believe, beyond the studio. */
export default function AboutV2() {
  return (
    <div className="ab2">
      <Rise />

      <section className="wrap">
        <div className="col hero">
          <div>
            <h1>
              <AnimatedCopy as="span" className="block">
                We set out to build a life.
              </AnimatedCopy>{" "}
              <AnimatedCopy as="span" className="block">
                The company came from that.
              </AnimatedCopy>
            </h1>
            <p className="lede" data-rise style={step(2)}>
              We&apos;re Roger and Hattie Clark. Childhood friends, life partners, and the founders of Clark Creative
              Group.
            </p>
          </div>
          <Duo />
        </div>
      </section>

      <section className="wrap">
        <div className="col rule statement">
          <p data-rise>
            Our backgrounds are in architecture, design, storytelling, and building relationships. Over the years,
            those interests have grown into a shared practice of designing businesses, places, and experiences.
          </p>
          <p data-rise style={step(1)}>
            We work with people who care about what they&apos;re building and how they want to live along the way.
          </p>
          <div data-rise style={step(2)}>
            <TransitionLink href="/contact" className="btn">
              Talk to us
            </TransitionLink>
          </div>
        </div>
      </section>

      <section className="wrap" id="team">
        <div className="col rule people">
          {PEOPLE.map((p, i) => (
            <article className="person opens" key={p.name} data-rise style={step(i)}>
              <h2>{p.name}</h2>
              <p className="role">{p.role}</p>
              <ul className="marks" aria-hidden="true">
                {p.marks.map((m) => (
                  <li key={m.kind}>
                    <Cube kind={m.kind} px={48} />
                    {m.label}
                  </li>
                ))}
              </ul>
              {p.bio.map((b) => (
                <p className="bio" key={b}>
                  {b}
                </p>
              ))}
              <a className="out" href={p.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className="col rule beliefs">
          <div className="head" data-rise>
            <h2>What we believe</h2>
            <p>A few ideas that guide our work and the way we run our own businesses.</p>
          </div>
          <ol>
            {BELIEFS.map((b, i) => (
              <li key={b.title} data-rise style={step(i % 2)}>
                <span className="num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap band">
        <div className="col beyond">
          <div data-rise>
            <h2>Beyond the studio.</h2>
            <p className="sub">Clark Creative Group is also where we develop and support ventures of our own.</p>
          </div>
          <div className="ventures">
            {VENTURES.map((v, i) => (
              <div className="venture" key={v.href} data-rise style={step(i)}>
                <p>{v.text}</p>
                <a className="out" href={v.href} target="_blank" rel="noreferrer">
                  {v.link} <span aria-hidden="true">↗</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
