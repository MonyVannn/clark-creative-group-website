const VENTURES = [
  {
    name: "CCG Automation",
    text: "CCG Automation is our systems practice, where we build software, connected workflows, and digital infrastructure for businesses.",
    link: "Explore CCG Automation",
    href: "https://ccg-automation.com",
  },
  {
    name: "re•world",
    text: "re•world is a venture we co-founded around the development of regenerative places and communities. Roger leads architecture and systems, and Hattie leads culture and strategic partnerships.",
    link: "Explore re•world",
    href: "https://www.reworld.us",
  },
];

/** About: the companies beside the studio (Roger, Dec 21, 2026). */
export default function BeyondSection() {
  return (
    <section className="relative mx-auto max-w-7xl pb-20 text-foreground md:pb-32 lg:pb-40">
      <div className="max-w-3xl">
        <h2 className="mb-6 font-clash-display text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
          Beyond the studio.
        </h2>
        <p className="font-satoshi text-lg leading-relaxed text-muted-foreground md:text-xl">
          Clark Creative Group is also where we develop and support ventures of
          our own.
        </p>
      </div>
      <div className="mt-10 grid grid-cols-1 md:mt-16 border border-neutral-700 md:grid-cols-2">
        {VENTURES.map((v, i) => (
          <div
            key={v.name}
            className={`flex flex-col justify-between gap-10 p-6 md:p-9 ${
              i > 0 ? "border-t border-neutral-700 md:border-l md:border-t-0" : ""
            }`}
          >
            <p className="font-satoshi text-lg leading-relaxed md:text-xl">
              {v.text}
            </p>
            <a
              href={v.href}
              target="_blank"
              rel="noreferrer"
              className="self-start border-b border-accent pb-1 font-satoshi font-medium text-accent transition-opacity hover:opacity-80"
            >
              {v.link} <span aria-hidden="true">↗</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
