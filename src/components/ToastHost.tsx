"use client";

import { useEffect, useRef } from "react";
import { COPY_EVENT } from "@/lib/copy-email";

type SakugaToast = HTMLElement & { show: (message?: string) => void };

/** toast.js embeds its own copy of the VFX core, so fetch it only on first copy. */
let toastScript: Promise<void> | null = null;

function ensureToastScript() {
  toastScript ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "/sakuga-vfx/toast.js";
    script.onload = () => resolve();
    script.onerror = () => {
      toastScript = null;
      reject(new Error("Failed to load /sakuga-vfx/toast.js"));
    };
    document.head.append(script);
  });
  return toastScript;
}

/** One toast for the whole page, so two copy buttons can never overlap. */
export default function ToastHost() {
  const toastRef = useRef<SakugaToast>(null);

  useEffect(() => {
    function onCopy(event: Event) {
      ensureToastScript()
        .then(() => {
          toastRef.current?.show((event as CustomEvent<string>).detail);
        })
        .catch((error: unknown) => {
          // The copy itself succeeded; only the confirmation animation is lost.
          console.error(error);
        });
    }
    window.addEventListener(COPY_EVENT, onCopy);
    return () => window.removeEventListener(COPY_EVENT, onCopy);
  }, []);

  return (
    <sakuga-toast
      ref={toastRef}
      duration={3}
      className="fixed bottom-6 left-6 z-10"
    />
  );
}