"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { usePageTransition } from "../transitions/TransitionProvider";

/** A link to another page of the site that plays the site's page transition. */
export default function TransitionLink({
  href,
  className,
  style,
  children,
}: {
  href: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const { navigateTo } = usePageTransition();
  return (
    <Link
      href={href}
      className={className}
      style={style}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigateTo(href);
      }}
    >
      {children}
    </Link>
  );
}
