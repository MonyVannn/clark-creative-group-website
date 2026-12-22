"use client";

import { theme } from "@/app/lib/theme";
import CopyReveal from "../ui/CopyReveal";
import Image from "next/image";
import SplitText from "../ui/SplitText";
import SquareSketch from "../ui/SquareSketch";

/** The close of Home. Heading and both paragraphs as Roger typed them on the Figma page (read Dec 22, 2026). */
export default function TargetAudienceSection() {
  return (
    <section
      data-color={theme.foreground}
      className="relative w-full px-6 py-16 md:py-28 lg:py-36 md:px-12 lg:px-16"
    >
      <SquareSketch className="absolute top-6 -right-12 opacity-20 w-48 h-48 md:top-auto md:bottom-0 md:right-6 md:w-80 md:h-80 xl:right-10 xl:w-120 xl:h-120 xl:opacity-35 rotate-45" />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 md:gap-12 lg:gap-14">
        <SplitText
          text="Thank you"
          tag="h2"
          splitType="words, chars"
          className={`font-clash-display font-semibold text-5xl lg:text-6xl leading-tight transition-colors duration-1000 text-foreground`}
          textAlign="left"
          delay={20}
        />

        <CopyReveal
          as="div"
          className={`font-satoshi max-w-4xl text-lg md:text-xl lg:text-2xl leading-relaxed md:leading-relaxed lg:leading-snug text-muted-foreground`}
          blockColor={theme.copyRevealBlock}
          stagger={0.12}
          textAlign="left"
        >
          The landscape is shifting. The next generation of businesses
          aren&apos;t hiring five vendors. They&apos;re working with trusted
          partners who see the whole picture, and design every part to work
          together.
        </CopyReveal>

        <CopyReveal
          as="div"
          className={`font-satoshi max-w-4xl text-lg md:text-xl lg:text-2xl leading-relaxed md:leading-relaxed lg:leading-snug text-muted-foreground`}
          blockColor={theme.copyRevealBlock}
          stagger={0.1}
          delay={0.2}
          textAlign="left"
        >
          Build, grow, heal, and create within the world. If you have a vision
          and the will to make it real, whether that&apos;s a{" "}
          <span className="font-clash-display font-medium underline decoration-foreground/40 underline-offset-4">
            regenerative farm
          </span>{" "}
          or{" "}
          <span className="font-clash-display font-medium underline decoration-foreground/40 underline-offset-4">
            regional food founder with a mission
          </span>
          , a{" "}
          <span className="font-clash-display font-medium underline decoration-foreground/40 underline-offset-4">
            construction business ready to scale
          </span>
          , or a category entirely new. If you believe your business can be an
          extension of your values and you&apos;re ready to build it that way.
        </CopyReveal>

        {/* The closing line is its own block, so it always starts on its own line (inside the paragraph it ran on after "that way." on phones). */}
        <CopyReveal
          as="div"
          className={`-mt-4 max-w-4xl font-clash-display font-medium text-2xl md:-mt-6 md:text-3xl lg:-mt-8 lg:text-4xl leading-snug text-muted-foreground`}
          blockColor={theme.copyRevealBlock}
          stagger={0.1}
          delay={0.4}
          textAlign="left"
        >
          you&apos;re in the right place.
        </CopyReveal>
      </div>
    </section>
  );
}
