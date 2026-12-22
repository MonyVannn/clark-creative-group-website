"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";
import SplitType from "split-type";
import { usePreloader } from "../PreloaderContext";
import { theme } from "@/app/lib/theme";

gsap.registerPlugin(ScrollTrigger);

interface CopyRevealProps {
  children: React.ReactNode;
  animateOnScroll?: boolean;
  delay?: number;
  blockColor?: string;
  stagger?: number;
  duration?: number;
  className?: string;
  as?: React.ElementType;
  textAlign?: "left" | "center" | "right";
}

export default function CopyReveal({
  children,
  animateOnScroll = true,
  delay = 0,
  blockColor = theme.copyRevealBlock,
  stagger = 0.15,
  duration = 0.75,
  className = "",
  as: Tag = "div",
  textAlign = "center",
}: CopyRevealProps) {
  const containerRef = useRef<HTMLElement>(null);
  const splitRef = useRef<SplitType | null>(null);
  const linesRef = useRef<HTMLElement[]>([]);
  const blocksRef = useRef<HTMLDivElement[]>([]);
  const { isPreloaderComplete } = usePreloader();

  useGSAP(
    () => {
      if (!isPreloaderComplete) return;

      const el = containerRef.current;
      if (!el) return;

      el.style.fontKerning = "none";

      splitRef.current = new SplitType(el, {
        types: "lines",
        tagName: "span",
      });

      linesRef.current = [];
      blocksRef.current = [];

      const lineElements = el.querySelectorAll<HTMLElement>(".line");
      const alignStyles =
        textAlign === "left"
          ? { marginLeft: "0", marginRight: "auto" }
          : textAlign === "right"
            ? { marginLeft: "auto", marginRight: "0" }
            : { marginLeft: "auto", marginRight: "auto" };

      lineElements.forEach((line) => {
        const wrapper = document.createElement("div");
        wrapper.className = "block-line-wrapper";
        Object.assign(wrapper.style, alignStyles);
        line.parentNode?.insertBefore(wrapper, line);
        wrapper.appendChild(line);

        const block = document.createElement("div");
        block.className = "block-revealer";
        block.style.backgroundColor = blockColor;
        wrapper.appendChild(block);

        linesRef.current.push(line);
        blocksRef.current.push(block);
      });

      gsap.set(linesRef.current, { opacity: 0 });
      gsap.set(blocksRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      const createBlockRevealAnimation = (
        block: HTMLDivElement,
        line: HTMLElement,
        index: number,
      ) => {
        const tl = gsap.timeline({ delay: delay + index * stagger });
        tl.to(block, {
          scaleX: 1,
          duration,
          ease: "power4.inOut",
        });
        tl.set(line, { opacity: 1 });
        tl.set(block, { transformOrigin: "right center" });
        tl.to(block, {
          scaleX: 0,
          duration,
          ease: "power4.inOut",
        });
        return tl;
      };

      const timelines: gsap.core.Timeline[] = [];
      const triggers: ScrollTrigger[] = [];

      if (animateOnScroll) {
        blocksRef.current.forEach((block, index) => {
          const tl = createBlockRevealAnimation(
            block,
            linesRef.current[index],
            index,
          );
          tl.pause();
          timelines.push(tl);
          triggers.push(
            ScrollTrigger.create({
              trigger: el,
              start: "top 90%",
              once: true,
              onEnter: () => tl.play(),
            }),
          );
        });
      } else {
        blocksRef.current.forEach((block, index) => {
          timelines.push(
            createBlockRevealAnimation(block, linesRef.current[index], index),
          );
        });
      }

      const putPlainTextBack = () => {
        const wrappers = el.querySelectorAll(".block-line-wrapper");
        wrappers.forEach((wrapper) => {
          const line = wrapper.firstElementChild;
          if (line && wrapper.parentNode) {
            wrapper.parentNode.insertBefore(line, wrapper);
          }
          wrapper.remove();
        });
        splitRef.current?.revert();
      };

      // The split lines are fixed-width boxes. When the window gets narrower or a tablet turns,
      // they no longer fit and the text is cut off at the edges. On a change of width, put the
      // plain text back so it wraps by itself. (Phones fire "resize" when the address bar hides;
      // the width is the same then, so nothing happens.)
      let lastWidth = window.innerWidth;
      let undone = false;
      const onResize = () => {
        if (undone || window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        undone = true;
        triggers.forEach((t) => t.kill());
        timelines.forEach((t) => t.kill());
        putPlainTextBack();
      };
      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
        if (!undone) putPlainTextBack();
      };
    },
    {
      scope: containerRef,
      dependencies: [
        animateOnScroll,
        delay,
        blockColor,
        stagger,
        duration,
        textAlign,
        isPreloaderComplete,
      ],
    },
  );

  const props = {
    ref: containerRef,
    className,
    children,
  } as React.ComponentPropsWithoutRef<typeof Tag> & {
    ref: React.RefObject<HTMLElement>;
    children: React.ReactNode;
  };

  return React.createElement(Tag, props);
}
