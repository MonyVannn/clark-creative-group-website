"use client";

import Link from "next/link";
import ShuffleCards from "./ShuffleCards";
import RectangleSketch from "../ui/RectangleSketch";
import SquareSketch from "../ui/SquareSketch";
import AnimatedCopy from "../ui/AnimatedCopy";
import { usePageTransition } from "../transitions/TransitionProvider";

interface SketchConfig {
  id: number;
  type: "square" | "rectangle";
  top: string;
  left: string;
  rotate: number;
  opacity: number;
  scale: number;
}

const FIXED_SKETCHES: SketchConfig[] = [
  {
    id: 1,
    type: "square",
    top: "10%",
    left: "85%",
    rotate: 45,
    opacity: 0.35,
    scale: 1.2,
  },
  {
    id: 2,
    type: "rectangle",
    top: "15%",
    left: "5%",
    rotate: -20,
    opacity: 0.25,
    scale: 0.9,
  },
  {
    id: 3,
    type: "rectangle",
    top: "75%",
    left: "85%",
    rotate: 110,
    opacity: 0.4,
    scale: 1.3,
  },
];

export default function ServicesHeroSection() {
  const { navigateTo } = usePageTransition();

  return (
    <section className="relative flex min-h-[78svh] flex-col items-center justify-center pt-28 pb-20 md:pt-32 md:pb-24 text-center ">
      {/* Background Sketches */}
      <div className="absolute inset-0 z-0 pointer-events-none ">
        {FIXED_SKETCHES.map((sketch) => (
          <div
            key={sketch.id}
            className="absolute w-64 h-64 md:w-96 md:h-96"
            style={{
              top: sketch.top,
              left: sketch.left,
              transform: `translate(-50%, -50%) rotate(${sketch.rotate}deg) scale(${sketch.scale})`,
              opacity: sketch.opacity,
            }}
          >
            {sketch.type === "square" ? (
              <SquareSketch className="w-full h-full" />
            ) : (
              <RectangleSketch className="w-full h-full" />
            )}
          </div>
        ))}
      </div>

      <div className="relative z-10 flex w-full max-w-7xl flex-col items-end justify-center">
        <h1 className="font-clash-display self-center md:self-start text-center md:text-left text-balance text-[2.5rem] leading-[1.08] sm:text-5xl md:text-6xl xl:text-7xl font-semibold text-foreground max-w-3xl lg:max-w-4xl xl:max-w-5xl tracking-tight">
          <AnimatedCopy as="span" className="block">
            Story, space, and system.
          </AnimatedCopy>
        </h1>

        <div className="font-satoshi text-center md:text-right font-medium uppercase text-foreground text-sm md:text-base leading-relaxed tracking-wider space-y-6 max-w-sm md:max-w-lg lg:max-w-xl xl:max-w-2xl mt-10 md:mt-16 lg:mt-20 mb-12">
          <AnimatedCopy as="span" className="block">
            Our work runs across three disciplines. You can engage us for one
            or bring us in where they overlap.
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
            Talk To Us
          </Link>
        </div>
      </div>
    </section>
  );
}
