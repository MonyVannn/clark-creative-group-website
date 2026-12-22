"use client";

import { useEffect, useSyncExternalStore } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

/**
 * Light and dark switch (a test, Dec 22, 2026).
 * Dark is the default. The choice is kept on the device under THEME_KEY.
 * A link ending in ?theme=light or ?theme=dark sets it too (see the script in app/layout.tsx).
 * Set SHOW_THEME_SWITCH to false to hide the switch everywhere; the site then stays dark
 * unless a ?theme= link was used on that device.
 */
export const SHOW_THEME_SWITCH = true;
export const THEME_KEY = "clark-theme";

type Mode = "light" | "dark";

function read(): Mode {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

/** Tells React when the page's theme changes (this switch, the one in the phone menu, or a restore). */
function watch(onChange: () => void) {
  const seen = new MutationObserver(onChange);
  seen.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => seen.disconnect();
}

export default function ThemeSwitch({ className = "" }: { className?: string }) {
  const mode = useSyncExternalStore<Mode>(watch, read, () => "dark");

  useEffect(() => {
    // If the page had to rebuild itself in the browser (a hydration error does that),
    // the attribute set before first paint is lost. Put the saved choice back.
    try {
      const saved = localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
      if (document.documentElement.getAttribute("data-theme") !== saved) {
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch {
      if (!document.documentElement.hasAttribute("data-theme")) {
        document.documentElement.setAttribute("data-theme", "dark");
      }
    }
  }, []);

  if (!SHOW_THEME_SWITCH) return null;

  const next: Mode = mode === "light" ? "dark" : "light";

  return (
    <button
      type="button"
      aria-label={`Switch to ${next} mode`}
      aria-pressed={mode === "light"}
      title={`Switch to ${next} mode`}
      onClick={() => {
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch {
          /* private mode: the choice lasts for this page only */
        }
      }}
      className={`theme-switch flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border/30 text-foreground transition-colors duration-300 hover:border-border/70 ${className}`}
    >
      {mode === "light" ? <FiMoon className="h-4 w-4" /> : <FiSun className="h-4 w-4" />}
    </button>
  );
}
