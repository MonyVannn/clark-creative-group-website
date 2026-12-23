"use client";

import { useState } from "react";
import Image from "next/image";
import { CONTACT_EMAIL } from "@/app/lib/site";

/** One small cube, drawn as an outline (the same cube the rest of the site uses, at its plainest). */
function Mark({ label }: { label: string }) {
  return (
    <span className="bc-mark">
      <svg viewBox="0 0 64 72" aria-hidden="true" focusable="false">
        <path d="M32 3 L59 18.5 L59 51.5 L32 67 L5 51.5 L5 18.5 Z" />
        <path d="M32 34 L5 18.5 M32 34 L59 18.5 M32 34 L32 67" />
      </svg>
      {label}
    </span>
  );
}

/**
 * The business card. It sits at a slight tilt and turns over when pressed.
 * The card keeps the navy and gold in both palettes: it is an object, not part of the page.
 * "Save our contact" downloads a contact file (public/clark-creative-group.vcf).
 */
export default function ContactCard() {
  const [turned, setTurned] = useState(false);

  return (
    <div className="ct-card">
      <button
        type="button"
        className="bc"
        aria-pressed={turned}
        aria-label={`Clark Creative Group business card. Hattie and Roger Clark, ${CONTACT_EMAIL}. Press to turn it over.`}
        onClick={() => setTurned((t) => !t)}
      >
        <span className="bc-in">
          <span className="bc-face bc-front">
            <Image className="bc-logo" src="/logo.png" alt="" width={500} height={500} sizes="120px" />
            <span className="bc-words">
              <span className="bc-names">Hattie &amp; Roger Clark</span>
              <span className="bc-org">Clark Creative Group</span>
              <span className="bc-row">{CONTACT_EMAIL}</span>
              <span className="bc-row">clarkcreative.group</span>
            </span>
          </span>
          <span className="bc-face bc-back">
            <span className="bc-marks">
              <Mark label="Space" />
              <Mark label="Story" />
              <Mark label="System" />
            </span>
            <span className="bc-what">A design studio and advisory.</span>
          </span>
        </span>
      </button>

      <div className="ct-acts">
        <a className="ct-btn" href="/clark-creative-group.vcf" download>
          Save our contact
        </a>
      </div>

      <ul className="ct-ways">
        <li>
          <span className="ct-tag">Email</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </li>
        <li>
          <span className="ct-tag">Systems practice</span>
          <a href="https://ccg-automation.com" target="_blank" rel="noopener noreferrer">
            CCG Automation
          </a>
        </li>
      </ul>
    </div>
  );
}
