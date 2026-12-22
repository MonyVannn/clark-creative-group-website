import Image from "next/image";

/**
 * Roger and Hattie, held by one cube outline. The cube is drawn in the page's line colour,
 * with the top face hatched; the two portraits sit on its two front faces.
 * Sizes are fractions of the box, so the whole picture scales as one.
 */
export default function Duo() {
  return (
    <div className="duo" data-rise>
      <svg viewBox="0 0 460 420" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="ab2-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">
            <line x1="0" y1="0" x2="0" y2="8" />
          </pattern>
        </defs>
        {/* top face, hatched */}
        <polygon className="hatch" points="230,35 385.9,125 230,215 74.1,125" fill="url(#ab2-hatch)" />
        {/* outline, then the three inner edges */}
        <path className="ln" pathLength={1} d="M230 35 L385.9 125 L385.9 305 L230 395 L74.1 305 L74.1 125 Z" />
        <path className="ln in1" pathLength={1} d="M230 215 L74.1 125" />
        <path className="ln in1" pathLength={1} d="M230 215 L385.9 125" />
        <path className="ln in1" pathLength={1} d="M230 215 L230 395" />
      </svg>
      <div className="who roger">
        <Image src="/roger.png" alt="Roger Clark" width={500} height={500} sizes="(min-width: 1024px) 200px, 42vw" priority />
      </div>
      <div className="who hattie">
        <Image src="/hattie-2026-colour.png" alt="Hattie Clark" width={800} height={800} sizes="(min-width: 1024px) 200px, 42vw" priority />
      </div>
    </div>
  );
}
