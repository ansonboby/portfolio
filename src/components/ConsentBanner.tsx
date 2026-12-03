"use client";

import posthog from "posthog-js";
import { useEffect, useState } from "react";

const KEY = "ph-consent";

/** Cookie banner. PostHog starts opted out; nothing is captured until Allow. */
export default function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (!saved) setShow(true);
    if (saved === "granted") posthog.opt_in_capturing();
  }, []);

  function decide(choice: "granted" | "denied") {
    localStorage.setItem(KEY, choice);
    if (choice === "granted") posthog.opt_in_capturing();
    else posthog.opt_out_capturing();
    setShow(false);
  }

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-50 border-2 border-ink bg-paper p-4 shadow-[4px_5px_0_var(--sk-soft)] sm:left-6 sm:right-auto sm:w-[22rem]"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
        Cookies
      </p>
      <p className="mt-2 text-sm leading-relaxed">
        I use PostHog for analytics — pageviews, clicks, and session replays. No
        ads, no selling data.
      </p>
      <div className="mt-3 flex items-center gap-4">
        <button
          type="button"
          onClick={() => decide("granted")}
          className="border-2 border-ink bg-ink px-3 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-accent hover:border-accent"
        >
          Allow
        </button>
        <button
          type="button"
          onClick={() => decide("denied")}
          className="text-xs font-bold uppercase tracking-wider text-dim underline underline-offset-4 hover:text-ink"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
