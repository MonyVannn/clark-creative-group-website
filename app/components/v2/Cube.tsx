import type { CSSProperties } from "react";
import { CUBE_MARKUP } from "./cubeMarkup";

export type CubeKind = "story" | "space" | "system" | "trio";

type CubeProps = {
  kind: CubeKind;
  /** Rendered width in pixels. Must be a size scripts/build-cubes.py draws (see SIZES there). */
  px: 230 | 132 | 48;
  /** Draws itself in once when it scrolls into view (V2Motion does the timing). */
  entrance?: boolean;
  className?: string;
};

/**
 * One cutaway cube: Story (a book), Space (a doorway), System (a small circuit),
 * or "trio" (the three together). Whole at rest; an ancestor with class "opens"
 * lifts the block and lights the object on hover, focus or when it has class "open".
 * The drawing is static markup from scripts/build-cubes.py.
 */
export default function Cube({ kind, px, entrance = true, className = "" }: CubeProps) {
  const small = kind === "trio" || px < 100;
  return (
    <svg
      className={`cube ${kind}${small ? " sm" : ""} ${className}`}
      style={{ "--px": px, width: px } as CSSProperties}
      viewBox="0 0 160 180"
      aria-hidden="true"
      data-ent={entrance ? "" : undefined}
      dangerouslySetInnerHTML={{ __html: CUBE_MARKUP[`${kind}-${px}`] }}
    />
  );
}
