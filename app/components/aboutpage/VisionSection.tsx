"use client";

import { theme } from "@/app/lib/theme";
import { useRef } from "react";
import { motion } from "framer-motion";
import SplitText from "../ui/SplitText";
import { VisionStyleCard } from "../ui/VisionStyleCard";

export default function VisionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textColor = "text-foreground";
  const mutedTextColor = "text-muted-foreground";
  const transition = "transition-colors duration-1000";

  return (
    <section
      ref={sectionRef}
      data-color={theme.accentForeground}
      className="relative py-20 md:py-32 max-w-7xl mx-auto lg:py-40 flex flex-col justify-center "
    >
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-52 md:top-40 -right-20 md:right-0 opacity-5 md:w-100 md:h-100 z-0 pointer-events-none"
      ></motion.div>
      <div className="max-w-3xl relative z-10">
        <SplitText
          tag="h2"
          splitType="words"
          textAlign="left"
          className={`font-clash-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6 ${textColor} ${transition}`}
          text="What we believe"
        />
        <SplitText
          tag="p"
          splitType="lines"
          textAlign="left"
          className={`font-satoshi text-lg md:text-xl leading-relaxed ${mutedTextColor} ${transition}`}
          text="A few ideas that guide our work and the way we run our own businesses."
        />
      </div>

      <GridCards />
    </section>
  );
}

const GridCards = () => {
  const borderColor = "border-neutral-700";
  const divideColor = "divide-neutral-700";
  const textColor = "text-foreground";

  return (
    <div
      className={`w-full mt-10 md:mt-16 transition-colors duration-1000 ${textColor}`}
    >
      <div
        className={`grid grid-cols-1 divide-y ${divideColor} border ${borderColor} md:grid-cols-2 md:divide-x md:divide-y-0 transition-colors duration-1000`}
      >
        <VisionStyleCard
          index={0}
          label="01"
          title="Clarity "
          title2="comes first."
          description="A good question early in a project can change the direction of everything that follows. We make room for those conversations."
        />
        <VisionStyleCard
          index={1}
          label="02"
          title="Our environments "
          title2="shape us."
          description="The spaces we inhabit influence how we think, work, and relate to one another. That's something architecture taught us, and something we carry into every project."
        />
      </div>
      <div
        className={`grid grid-cols-1 divide-y ${divideColor} border-x border-b ${borderColor} md:grid-cols-2 md:divide-x md:divide-y-0 transition-colors duration-1000`}
      >
        <VisionStyleCard
          index={2}
          label="03"
          title="Life is a blend, "
          title2="not a balance."
          description="We started this company because we wanted a say in how we spend our days, who we spend them with, and what we contribute through our work."
        />
        <VisionStyleCard
          index={3}
          label="04"
          title="Use what "
          title2="you have."
          description="An existing building, a trusted relationship, a tool that's already working. Some of the best decisions begin with recognizing the best value already in front of you."
        />
      </div>
    </div>
  );
};
