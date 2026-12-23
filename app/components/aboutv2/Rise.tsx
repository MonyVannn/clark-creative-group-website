"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePreloader } from "../PreloaderContext";

const useBeforePaint = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * The one motion of the second-take About page: anything marked data-rise comes up once,
 * when it scrolls into view. With reduced motion, or no IntersectionObserver, nothing is hidden.
 */
export default function Rise() {
  const { isPreloaderComplete } = usePreloader();

  useBeforePaint(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    document.querySelector(".ab2")?.classList.add("armed");
  }, []);

  useEffect(() => {
    if (!isPreloaderComplete) return;
    const root = document.querySelector(".ab2.armed");
    if (!root) return;
    const seen = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          seen.unobserve(e.target);
          e.target.classList.add("in");
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    root.querySelectorAll("[data-rise]").forEach((n) => seen.observe(n));
    return () => {
      seen.disconnect();
      // anything still waiting is shown
      root.classList.remove("armed");
    };
  }, [isPreloaderComplete]);

  return null;
}
