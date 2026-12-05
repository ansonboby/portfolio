"use client";

import { useEffect, useState } from "react";

/** Fired with `true`/`false` when the page's motion toggle changes; ProjectVideo listens too. */
export const MOTION_EVENT = "portfolio-motion-toggle";

/**
 * Pure-CSS infinite strip. Each item carries its own trailing gap so the
 * duplicated list is exactly twice the width — that is what makes the -50%
 * keyframe loop without a visible seam.
 *
 * The pause button sits outside the aria-hidden strip, so keyboard and touch
 * users can stop the motion too (WCAG 2.2.2), not just pointer hover.
 */
export default function Marquee({
  items,
  reverse = false,
  dark = true,
}: {
  items: string[];
  reverse?: boolean;
  dark?: boolean;
}) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent(MOTION_EVENT, { detail: paused }));
  }, [paused]);

  return (
    <div
      className={`relative -mx-5 border-y-2 border-ink sm:-mx-8 ${
        dark ? "bg-ink text-paper" : "bg-soft/30 text-ink"
      }`}
    >
      <div aria-hidden className="overflow-hidden">
        <div
          className={`marquee w-max py-2.5 font-mono text-[11px] uppercase tracking-[0.24em] sm:text-xs ${
            reverse ? "marquee-rev" : ""
          }`}
        >
          {[...items, ...items].map((item, i) => (
            <span key={i} className="inline-flex items-center">
              <span className={i % 2 ? "text-soft" : ""}>{item}</span>
              <span className="px-5 text-accent">/</span>
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-pressed={paused}
        className="absolute right-3 top-1/2 z-10 -translate-y-1/2 border border-ink bg-paper px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink transition-colors hover:bg-soft/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
      >
        {paused ? "Play motion" : "Pause motion"}
      </button>
    </div>
  );
}
