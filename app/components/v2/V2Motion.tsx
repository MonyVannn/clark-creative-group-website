"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePreloader } from "../PreloaderContext";

const useBeforePaint = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * The motion for the December pieces. Render it once on any page that uses them.
 *  - cubes marked data-ent sketch themselves in once, when they scroll into view;
 *    on a touch screen the block then lifts by itself
 *  - the small cube stacks beside the tier names drop in once
 *  - the lines over the welcome doors draw across
 *  - a click or tap on a .cubebtn pins its cube open
 * With reduced motion, or no IntersectionObserver, nothing is hidden and nothing moves.
 */
export default function V2Motion() {
  const { isPreloaderComplete } = usePreloader();

  // Before the first paint: hide what is about to draw itself in, so nothing flashes.
  useBeforePaint(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    document.querySelectorAll(".cube[data-ent]").forEach((c) => c.classList.add("ent"));
    document.querySelectorAll(".ccg2 .tq").forEach((q) => q.classList.add("ent"));
    document.querySelectorAll(".ccg2 .welcome").forEach((w) => w.classList.add("arm"));
  }, []);

  useEffect(() => {
    if (!isPreloaderComplete) return;
    const touch = matchMedia("(hover: none)").matches;
    const timers: number[] = [];
    const observers: IntersectionObserver[] = [];

    const settle = (cube: Element) => {
      cube.classList.remove("ent", "go");
      const opener = cube.closest(".opens");
      if (touch && opener && !opener.hasAttribute("data-stay-closed")) {
        opener.classList.add("open");
        if (opener.matches(".cubebtn")) opener.setAttribute("aria-pressed", "true");
      }
    };

    if ("IntersectionObserver" in window) {
      const cubes = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            cubes.unobserve(e.target);
            const order = parseFloat(getComputedStyle(e.target).getPropertyValue("--i")) || 0;
            e.target.classList.add("go");
            timers.push(window.setTimeout(() => settle(e.target), 3000 + order * 170));
          });
        },
        { threshold: 0.35 },
      );
      document.querySelectorAll(".cube.ent").forEach((c) => cubes.observe(c));

      const stacks = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            stacks.unobserve(e.target);
            e.target.classList.add("go");
            timers.push(window.setTimeout(() => e.target.classList.remove("ent", "go"), 1800));
          });
        },
        { threshold: 0.6 },
      );
      document.querySelectorAll(".ccg2 .tq.ent").forEach((q) => stacks.observe(q));

      const welcome = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            welcome.unobserve(e.target);
            e.target.classList.add("inview");
          });
        },
        { threshold: 0.2 },
      );
      document.querySelectorAll(".ccg2 .welcome").forEach((w) => welcome.observe(w));
      observers.push(cubes, stacks, welcome);
    }

    const onClick = (ev: Event) => {
      const btn = (ev.target as Element | null)?.closest?.(".cubebtn");
      if (!btn) return;
      btn.setAttribute("aria-pressed", String(btn.classList.toggle("open")));
    };
    document.addEventListener("click", onClick);

    return () => {
      observers.forEach((o) => o.disconnect());
      timers.forEach((t) => window.clearTimeout(t));
      document.removeEventListener("click", onClick);
      // anything still waiting to draw is shown whole
      document.querySelectorAll(".cube.ent, .ccg2 .tq.ent").forEach((n) => n.classList.remove("ent", "go"));
    };
  }, [isPreloaderComplete]);

  return null;
}
