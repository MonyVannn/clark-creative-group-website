"use client";

import CopyReveal from "../ui/CopyReveal";
import HexaSketch from "../ui/HeroSectionHomepage/HexaSketch";

const THREE = [
  "The story around the business.",
  "The physical and digital spaces it touches.",
  "The systems and processes that run it.",
];

/** Under the welcome: who we tend to work with, then the three things, in Roger's words (Dec 2). */
export default function IntroLeadIn() {
  return (
    <section className="intro-section relative w-full px-6 py-20 md:px-12 md:py-28 lg:px-16 overflow-x-clip md:overflow-visible">
      <div className="pointer-events-none absolute top-0 left-0 lg:-top-40 lg:left-auto lg:right-40 w-[min(300px,40vh)] h-[min(400px,40vh)] md:w-[min(400px,50vh)] md:h-[min(500px,50vh)] lg:w-[min(600px,55vh)] lg:h-[min(700px,70vh)] xl:w-[min(480px,54vh)] xl:h-[min(800px,75vh)]">
        <HexaSketch className="w-full h-full opacity-30" />
      </div>
      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center gap-10 md:gap-16 lg:gap-20">
        <CopyReveal
          as="div"
          className="font-satoshi text-3xl font-medium leading-tight text-center md:text-3xl lg:text-4xl text-foreground"
          stagger={0.12}
        >
          A lot of the businesses we work with feel a strong pull to blend
          their business and their life. Others don&apos;t know who to trust or
          where to start.
        </CopyReveal>
        {/* v10, word for word: the approved intro stays until Roger and Hattie change it */}
        <p className="max-w-3xl font-satoshi text-lg leading-relaxed text-center md:text-xl text-muted-foreground">
          We work with founders who have a strong vision but need the right
          environment, messaging, and execution to bring it to life at a higher
          level. We align how your business feels, communicates, and functions.
        </p>
        <div className="flex w-full max-w-3xl flex-col items-center gap-8">
          <CopyReveal
            as="div"
            className="font-satoshi text-2xl font-medium leading-tight text-center md:text-3xl text-foreground"
            stagger={0.12}
          >
            We sit at the intersection of three things every business requires.
          </CopyReveal>
          <ul className="w-full border-t border-border/20 font-satoshi text-lg md:text-xl text-muted-foreground">
            {THREE.map((line) => (
              <li key={line} className="border-b border-border/20 py-3">
                {line}
              </li>
            ))}
          </ul>
          <CopyReveal
            as="div"
            className="font-clash-display text-2xl font-semibold text-center md:text-3xl text-foreground"
            stagger={0.08}
            delay={0.2}
          >
            We help you with all three, in one partnership.
          </CopyReveal>
        </div>
      </div>
    </section>
  );
}
