"use client";

import SquareSketch from "../ui/SquareSketch";
import AnimatedCopy from "../ui/AnimatedCopy";

export default function ContactHeroSection() {
  return (
    <section className="relative flex min-h-[72svh] flex-col items-center justify-center pt-28 pb-16 md:pt-32 md:pb-20 text-center ">
      <div className="relative z-10 flex w-full max-w-7xl flex-col items-end justify-center">
        <div className="absolute top-28 -left-10 opacity-50 w-72 h-72 md:top-44 md:left-0 md:w-96 md:h-96 xl:w-150 xl:h-150 z-0 pointer-events-none">
          <SquareSketch className="opacity-50 -rotate-12" />
        </div>
        <h1 className="font-clash-display self-center md:self-start text-center md:text-left text-balance text-[2.5rem] leading-[1.08] sm:text-5xl md:text-6xl xl:text-7xl font-semibold text-foreground max-w-3xl lg:max-w-4xl xl:max-w-5xl tracking-tight">
          <AnimatedCopy as="span" className="block">
            Let&apos;s Start With a Conversation
          </AnimatedCopy>
        </h1>

        <div className="font-satoshi text-center md:text-right font-medium uppercase text-foreground text-sm md:text-base leading-relaxed tracking-wider space-y-6 max-w-sm md:max-w-lg lg:max-w-xl xl:max-w-2xl mt-10 md:mt-16 lg:mt-20 mb-4">
          <AnimatedCopy as="span" className="block">
            Thirty minutes.
          </AnimatedCopy>
          <AnimatedCopy as="span" className="block">
            Your vision, your business, and where Story, Space, or System
            creates the most momentum.
          </AnimatedCopy>
        </div>
      </div>
    </section>
  );
}
