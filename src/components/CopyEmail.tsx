"use client";

import { useEffect, useRef } from "react";

type SakugaButton = HTMLElement & { done: (hold?: number) => void };

export const COPY_EVENT = "copy-email";

export default function CopyEmail({ email }: { email: string }) {
  const buttonRef = useRef<SakugaButton>(null);

  // React's synthetic events are unreliable on custom elements, so wire the
  // listener directly on the host node once it is in the document.
  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    async function copy() {
      if (!button) return;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        // Clipboard is blocked outside secure contexts and by some browsers.
        window.location.href = `mailto:${email}`;
        return;
      }
      button.done(0);
      window.dispatchEvent(
        new CustomEvent(COPY_EVENT, { detail: `${email} copied` }),
      );
      window.setTimeout(() => button.done(), 2400);
    }

    button.addEventListener("click", copy);
    return () => button.removeEventListener("click", copy);
  }, [email]);

  return <sakuga-button ref={buttonRef}>Copy my email</sakuga-button>;
}
