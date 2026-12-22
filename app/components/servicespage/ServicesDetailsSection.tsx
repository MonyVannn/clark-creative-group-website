"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import ShuffleCards from "./ShuffleCards";
import SquareSketch from "../ui/SquareSketch";
import SplitText from "../ui/SplitText";
import { PILLARS, SERVICES_BODY, SHOW_MEANINGS, type PillarId } from "@/app/lib/pillars";

const easeOutSnappy = [0.22, 1, 0.36, 1] as const;
const easeInQuick = [0.4, 0, 1, 1] as const;

const copyContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.22, ease: easeInQuick },
  },
};

const copyItem = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: easeOutSnappy },
  },
};

export default function ServicesDetailsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  // A link such as /services#space (the doors on Home) turns the cards to that pillar.
  const [jumpTo, setJumpTo] = useState<number | null>(null);
  // The service whose plain meaning is showing, if any.
  const [openService, setOpenService] = useState<string | null>(null);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace("#", "") as PillarId;
      const idx = PILLARS.findIndex((p) => p.id === id);
      if (idx !== -1) setJumpTo(idx);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const activeService = PILLARS[activeIndex] || PILLARS[0];
  const activeCopy = SERVICES_BODY[activeService.id];

  const textColor = "text-foreground";
  const transition = "transition-colors duration-1000";

  return (
    <section
      className={`relative w-full max-w-7xl mx-auto py-16 md:py-24 z-10 ${textColor} ${transition}`}
    >
      {/* Landing points for /services#story, #space and #system */}
      {PILLARS.map((p) => (
        <span key={p.id} id={p.id} className="absolute top-0 block scroll-mt-24" aria-hidden="true" />
      ))}
      <div className="pb-10 md:pb-14 max-w-3xl relative z-10">
        <SquareSketch className="absolute -top-44 left-0 w-150 h-150 opacity-20 pointer-events-none rotate-12 " />

        <SplitText
          tag="h2"
          splitType="words"
          textAlign="left"
          className="font-clash-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6"
          text="What We Build for Your Business"
        />
        <SplitText
          tag="p"
          splitType="lines"
          textAlign="left"
          className={`font-satoshi text-lg md:text-xl leading-relaxed  ${transition}`}
          text="Our services connect your story, your space, and your systems. They transform how you work, communicate, and grow. Explore each core pillar below to see how we bring clarity and strength to every part of your business."
        />
      </div>
      <div className="flex flex-col lg:flex-row relative items-center lg:items-start lg:gap-8 xl:gap-10">
        {/* Left Column: ShuffleCards */}
        {/* The fan is drawn at one size and scaled; the box around it takes the scaled height, so no blank band is left above or below. */}
        <div className="relative z-20 h-[calc(560px*var(--fan))] w-full [--fan:0.74] sm:[--fan:0.8] lg:w-[60%] lg:min-w-0 lg:shrink-0 lg:[--fan:0.7] xl:[--fan:0.9]">
          <div className="absolute inset-x-0 top-0 origin-top scale-[var(--fan)]">
            <ShuffleCards onActiveCardChange={setActiveIndex} jumpTo={jumpTo} />
          </div>
        </div>

        {/* Right Column: Dynamic Content */}
        <div
          className={`w-full pt-8 lg:w-[40%] lg:min-w-0 lg:pt-6 flex flex-col relative z-10 ${transition}`}
        >
          {/* <RectangleSketch className="absolute -bottom-52 left-1/2 -translate-x-1/2 lg:left-auto lg:right-0 lg:translate-x-0 w-150 h-150 opacity-20 pointer-events-none rotate-90" /> */}

          {/* Content Area */}
          {/* Tall enough for the longest of the three, so the page below does not jump when the card changes. */}
          <div className="services-copy relative flex min-h-[520px] flex-1 flex-col justify-start sm:min-h-[440px] lg:min-h-[590px] xl:min-h-[480px]">
            <div className="z-10 flex flex-1 flex-col items-start justify-start overflow-hidden text-left">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  className="flex w-full max-w-2xl flex-col items-start font-satoshi text-base md:text-xl leading-loose tracking-[0.05em] text-left"
                  variants={copyContainer}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                >
                  <motion.p
                    variants={copyItem}
                    className="mb-2 w-full text-left font-clash-display text-lg leading-snug tracking-normal text-accent"
                  >
                    {activeService.promise}
                  </motion.p>
                  {activeCopy.body.map((para, idx) => (
                    <motion.p
                      key={`${activeService.id}-body-${idx}`}
                      variants={copyItem}
                      className={`w-full text-left text-base md:text-lg leading-relaxed tracking-normal ${
                        idx === activeCopy.body.length - 1 && !activeCopy.link ? "mb-8" : "mb-4"
                      }`}
                    >
                      {para}
                    </motion.p>
                  ))}
                  {activeCopy.link && (
                    <motion.p
                      variants={copyItem}
                      className="mb-8 w-full text-left text-base md:text-lg tracking-normal"
                    >
                      <a
                        href={activeCopy.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="border-b border-accent pb-0.5 text-accent transition-opacity hover:opacity-80"
                      >
                        {activeCopy.link.text} <span aria-hidden="true">↗</span>
                      </a>
                    </motion.p>
                  )}
                  <ul className="w-full border-t border-border/20 text-left tracking-normal">
                    {activeService.services.map((service) => {
                      const open = SHOW_MEANINGS && openService === service.name;
                      return (
                        <motion.li
                          key={`${activeService.id}-${service.name}`}
                          variants={copyItem}
                          className="border-b border-border/20"
                        >
                          {SHOW_MEANINGS ? (
                            <>
                              <button
                                type="button"
                                aria-expanded={open}
                                onMouseEnter={() => setOpenService(service.name)}
                                onFocus={() => setOpenService(service.name)}
                                onClick={() => setOpenService(open ? null : service.name)}
                                className={`block w-full cursor-pointer py-3 text-left text-sm md:text-base font-medium leading-snug transition-all duration-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent ${
                                  open ? "pl-2 text-accent" : "text-foreground"
                                }`}
                              >
                                {service.name}
                              </button>
                              <p
                                className={`grid text-sm md:text-[15px] leading-normal text-muted-foreground transition-[grid-template-rows,opacity,padding] duration-300 ${
                                  open ? "grid-rows-[1fr] pb-3 opacity-100" : "grid-rows-[0fr] opacity-0"
                                }`}
                              >
                                <span className="overflow-hidden">{service.meaning}</span>
                              </p>
                            </>
                          ) : (
                            <span className="block py-3 text-sm md:text-base font-medium leading-snug">
                              {service.name}
                            </span>
                          )}
                        </motion.li>
                      );
                    })}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
