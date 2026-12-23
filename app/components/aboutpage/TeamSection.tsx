"use client";

import { theme } from "@/app/lib/theme";
import Image from "next/image";
import { motion } from "framer-motion";
import SplitText from "../ui/SplitText";
import RectangleSketch from "../ui/RectangleSketch";
import CopyReveal from "../ui/CopyReveal";
import HattieProfile from "./HattieProfile";
import RogerProfile from "./RogerProfile";

// Mock data for the team members
const teamMembers: {
  id: string;
  name: string;
  position: string;
  linkedin: string;
  bio1: string;
  bio2: string;
  bio3: string;
  image?: string;
}[] = [
  {
    id: "01",
    name: "Roger Clark",
    position: "Co-founder · Architecture & Systems",
    linkedin: "https://www.linkedin.com/in/roger-clark-30a2a0b0/",
    bio1: "Roger is an architect licensed in Montana and Idaho. His work has ranged from private residences and wellness retreats to the software and operating systems behind growing businesses.",
    bio2: "He's interested in how things fit together. How a building responds to its surroundings, how a business organizes its work, and how decisions made early on shape what becomes possible later.",
    bio3: "At Clark Creative Group, Roger leads architectural design, technology, and systems development.",
  },
  {
    id: "02",
    name: "Hattie Clark",
    position: "Co-founder · Story & Partnerships",
    linkedin: "https://www.linkedin.com/in/hattie-clark-5a8161105/",
    bio1: "Hattie has a way of listening to the half-formed version of an idea and handing it back in words that feel like your own.",
    bio2: "Her work spans brand storytelling, interviews, creative partnerships, and in-person experiences. She's particularly interested in the conversations and relationships that give an idea somewhere to go.",
    bio3: "At Clark Creative Group, Hattie leads storytelling, communications, and strategic partnerships.",
  },
];

export default function TeamSection() {
  const textColor = "text-foreground";
  const mutedTextColor = "text-muted-foreground";
  const borderColor = "border-border-light";
  const btnBg = "bg-accent";
  const btnText = "text-accent-foreground";
  const btnHover = "hover:bg-accent/80";
  const transition = "transition-colors duration-1000";

  return (
    <section
      id="team"
      className={`relative w-full max-w-7xl mx-auto my-10 ${textColor} ${transition}`}
    >
      <div className="pb-10 md:pb-16 max-w-3xl relative z-10">
        <SplitText
          tag="h2"
          splitType="words"
          textAlign="left"
          className="font-clash-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6"
          text="Meet the Minds Behind the Architecture"
        />
        <SplitText
          tag="p"
          splitType="lines"
          textAlign="left"
          className={`font-satoshi text-lg md:text-xl leading-relaxed ${mutedTextColor} ${transition}`}
          text="We bring together deep expertise in systems, space, and story to help you build something that matters. No fluff. Just clear thinking and honest execution."
        />
      </div>
      <div className={`border-t border-x ${borderColor} ${transition}`}>
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className={`w-full border-b flex flex-col ${borderColor} ${transition}`}
          >
            {/* Top Navbar */}
            <div
              className={`flex justify-between items-center px-6 py-4 border-b font-mono text-sm uppercase tracking-widest ${borderColor} ${transition}`}
            >
              <div className="flex items-center gap-4">
                <span className="text-xl font-medium">{member.id}</span>
              </div>
              {/* A drawn mark, part of the card's frame. It was a button that did nothing. */}
              <span aria-hidden="true" className={`text-2xl ${textColor} ${transition}`}>
                ✕
              </span>
            </div>

            <div className="flex flex-col md:flex-row">
              {/* Left: Profile Square */}
              <div
                className={`w-full md:w-[35%] lg:w-[30%] p-8 md:p-10 aspect-[4/3] md:aspect-square border-b md:border-b-0 md:border-r shrink-0 ${borderColor} ${transition}`}
              >
                <div className="relative w-full h-full min-h-0 flex items-center justify-center">
                  <motion.div
                    initial={{ y: "100%", opacity: 0 }}
                    whileInView={{ y: 0, opacity: 100 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
                    className="relative h-full w-full min-h-0 flex items-center justify-center"
                  >
                    {member.id === "01" ? (
                      <RogerProfile
                        role="img"
                        aria-label={member.name}
                        className="h-full w-full "
                        preserveAspectRatio="xMidYMid meet"
                      />
                    ) : member.id === "02" ? (
                      <HattieProfile
                        role="img"
                        aria-label={member.name}
                        className="h-full w-full "
                        preserveAspectRatio="xMidYMid meet"
                      />
                    ) : (
                      <Image
                        src={member.image!}
                        alt={member.name}
                        fill
                        className="object-cover object-top"
                      />
                    )}
                  </motion.div>
                </div>
              </div>

              {/* Right: Bio Header */}
              <div className="w-full md:w-[65%] lg:w-[70%] flex flex-col justify-between p-6 md:p-8 lg:p-12 relative overflow-hidden md:min-h-75">
                <RectangleSketch className="absolute opacity-50 rotate-90 w-100 h-100 top-0 -left-32" />

                <div className="flex flex-col items-start w-full">
                  <SplitText
                    tag="h2"
                    splitType="chars"
                    textAlign="left"
                    className="font-clash-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight mb-4 lg:mb-6"
                    text={member.name}
                  />
                  <SplitText
                    tag="p"
                    splitType="words"
                    textAlign="left"
                    className="font-mono font-medium text-xs sm:text-sm xl:text-lg uppercase tracking-[0.14em] sm:tracking-[0.2em] text-balance opacity-80"
                    text={member.position}
                  />
                </div>

                {/* LinkedIn Button */}
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-8 md:mt-0 md:absolute md:bottom-0 md:right-0 px-8 py-4 lg:px-12 lg:py-6 font-mono text-sm font-semibold tracking-widest uppercase inline-block ${btnBg} ${btnText} ${btnHover} ${transition}`}
                >
                  LINKEDIN
                </a>
              </div>
            </div>

            {/* Details Component */}
            <div
              className={`flex flex-col md:flex-row border-t ${borderColor} ${transition}`}
            >
              {/* L-Arrow Anchor */}
              <div className="w-full md:w-[35%] lg:w-[30%] shrink-0 flex justify-start items-start px-6 pt-8 md:p-8 lg:p-12">
                <svg
                  width="60"
                  height="60"
                  viewBox="0 0 60 60"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`transition-colors duration-1000 stroke-foreground`}
                >
                  <path
                    d="M2.5 0V32.5H27"
                    stroke="inherit"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <path
                    d="M22 27L28 32.5L22 38"
                    stroke="inherit"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </div>

              {/* Typography Block */}
              <div className="w-full md:w-[65%] lg:w-[70%] p-6 md:p-8 lg:p-12 lg:pr-24 font-satoshi text-base leading-7 tracking-[0.02em] md:text-xl md:leading-9 md:tracking-[0.05em] space-y-6 md:space-y-8 opacity-90">
                <CopyReveal
                  as="div"
                  blockColor={theme.copyRevealBlock}
                  stagger={0.12}
                  textAlign="left"
                >
                  {member.bio1}
                </CopyReveal>
                <CopyReveal
                  as="div"
                  blockColor={theme.copyRevealBlock}
                  stagger={0.12}
                  textAlign="left"
                >
                  {member.bio2}
                </CopyReveal>
                {member.bio3 && (
                  <CopyReveal
                    as="div"
                    blockColor={theme.copyRevealBlock}
                    stagger={0.12}
                    textAlign="left"
                  >
                    {member.bio3}
                  </CopyReveal>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
