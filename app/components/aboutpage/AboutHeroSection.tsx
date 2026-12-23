"use client";

import Link from "next/link";
import SquareSketch from "../ui/SquareSketch";
import AnimatedCopy from "../ui/AnimatedCopy";
import { usePageTransition } from "../transitions/TransitionProvider";

export default function AboutHeroSection() {
  const { navigateTo } = usePageTransition();

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center pt-28 pb-20 md:pt-32 md:pb-24 text-center ">
      <div className="relative z-10 flex w-full max-w-7xl flex-col items-end justify-center">
        <div className="absolute top-28 -left-10 opacity-50 w-72 h-72 md:top-44 md:left-0 md:w-96 md:h-96 xl:w-150 xl:h-150 z-0 pointer-events-none">
          <SquareSketch className="opacity-50 -rotate-12" />
        </div>
        <h1 className="font-clash-display self-center md:self-start text-center md:text-left text-balance text-[2.5rem] leading-[1.08] sm:text-5xl md:text-6xl xl:text-7xl font-semibold text-foreground max-w-3xl lg:max-w-4xl xl:max-w-5xl tracking-tight">
          {/* One heading, two sentences: each starts on its own line at every width. */}
          <AnimatedCopy as="span" className="block">
            We set out to build a life.
          </AnimatedCopy>{" "}
          <AnimatedCopy as="span" className="block">
            The company came from that.
          </AnimatedCopy>
        </h1>

        <div className="font-satoshi text-center md:text-right font-medium uppercase text-foreground text-sm md:text-base leading-relaxed tracking-wider space-y-6 max-w-sm md:max-w-lg lg:max-w-xl xl:max-w-2xl mt-10 md:mt-16 lg:mt-20 mb-12">
          <AnimatedCopy as="span" className="block">
            We&apos;re Roger and Hattie Clark. Childhood friends, life
            partners, and the founders of Clark Creative Group.
          </AnimatedCopy>
          <AnimatedCopy as="span" className="block">
            Our backgrounds are in architecture, design, storytelling, and
            building relationships. Over the years, those interests have grown
            into a shared practice of designing businesses, places, and
            experiences.
          </AnimatedCopy>
          <AnimatedCopy as="span" className="block">
            We work with people who care about what they&apos;re building and
            how they want to live along the way.
          </AnimatedCopy>
        </div>

        <div className="self-center md:self-end">
          <Link
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("/contact");
            }}
            className="cursor-pointer bg-accent hover:bg-accent/80 px-8 py-4 font-satoshi font-bold uppercase text-accent-foreground tracking-widest transition-colors duration-300"
          >
            Talk to us
          </Link>
        </div>
      </div>
    </section>
  );
}
