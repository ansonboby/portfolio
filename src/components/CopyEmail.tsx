"use client";

import posthog from "posthog-js";
import { useEffect, useRef } from "react";
import { copyEmail } from "@/lib/copy-email";

type SakugaButton = HTMLElement & { done: (hold?: number) => void };

export default function CopyEmail({
  email,
  quiet = false,
}: {
  email: string;
  quiet?: boolean;
}) {
  const buttonRef = useRef<SakugaButton>(null);

  // React's synthetic events are unreliable on custom elements, so wire the
  // listener directly on the host node once it is in the document.
  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    async function copy() {
      if (!button) return;
      if (!(await copyEmail(email))) return;
      if (
        process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim() &&
        process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim()
      ) {
        posthog.capture("email_copied", { placement: "portfolio" });
      }
      button.done(0);
      window.setTimeout(() => button.done(), 2400);
    }

    button.addEventListener("click", copy);
    return () => button.removeEventListener("click", copy);
  }, [email]);

  return (
    <sakuga-button
      ref={buttonRef}
      variant={quiet ? "secondary" : undefined}
      className={quiet ? "copy-quiet" : undefined}
    >
      Copy my email
    </sakuga-button>
  );
}
