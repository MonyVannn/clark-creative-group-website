import Image from "next/image";

type Pillar = "Story" | "Space" | "System";
type Case = {
  name: string;
  logo: { src: string; width: number; height: number; show: number };
  work: { src: string; alt: string };
  caption: string;
  /** what we did, under the pillar it belongs to. A card only lists the pillars that are true for it. */
  did: { pillar: Pillar; items: string[] }[];
};

const CASES: Case[] = [
  {
    name: "cōpow",
    logo: { src: "/cases/logo-copow.png", width: 331, height: 96, show: 32 },
    work: { src: "/cases/work-copow.jpg", alt: "The opening frame of the cōpow film: the wordmark beside a spill of fresh produce" },
    caption: "The opening frame of the film shown at the founding retreat.",
    did: [{ pillar: "Story", items: ["Brand story and writing", "Vision direction", "Founding retreat film"] }],
  },
  {
    name: "Boulder Creek",
    logo: { src: "/cases/logo-boulder.png", width: 322, height: 120, show: 52 },
    work: { src: "/cases/work-boulder.jpg", alt: "The maps page of the Boulder Creek campus app, with aerial views of the grounds" },
    caption: "The maps page of the app the campus runs on.",
    did: [
      { pillar: "Story", items: ["Weekly crew letter"] },
      { pillar: "Space", items: ["Campus design"] },
      { pillar: "System", items: ["Campus operating app", "Inquiry, quote and calendar flow"] },
    ],
  },
  {
    name: "Immersive Studio",
    logo: { src: "/cases/logo-immersive.png", width: 219, height: 150, show: 72 },
    work: { src: "/cases/work-immersive.jpg", alt: "Clients standing on a projected floor plan, facing a full-height rendering on the studio wall" },
    caption: "Clients standing in their own great room, at full scale.",
    did: [
      { pillar: "Story", items: ["Launch story and websites, with re•world"] },
      { pillar: "System", items: ["The room software"] },
    ],
  },
];

/** Case Studies on Home: three brands, what we did for each by pillar, and a place for their review. */
export default function CaseCards() {
  return (
    <section id="work" className="relative w-full scroll-mt-24 px-6 py-28 md:px-12 lg:px-16">
      <div className="ccg2 mx-auto w-full max-w-6xl">
        <h2 className="sh">Case Studies</h2>
        <div className="cases">
          {CASES.map((c) => (
            <article className="case" key={c.name}>
              <div className="lg">
                <Image
                  src={c.logo.src}
                  alt={c.name}
                  width={c.logo.width}
                  height={c.logo.height}
                  style={{ height: c.logo.show, width: "auto" }}
                />
              </div>
              <figure>
                <Image src={c.work.src} alt={c.work.alt} width={760} height={475} sizes="(min-width: 1024px) 360px, 100vw" />
                <figcaption>{c.caption}</figcaption>
              </figure>
              {c.did.map((g) => (
                <div className="grp" key={g.pillar}>
                  <p className="pl">{g.pillar}</p>
                  <ul>
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="rev">
                <span>Review coming</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
