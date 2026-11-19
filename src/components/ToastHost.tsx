"use client";

import { useEffect, useRef } from "react";
import { COPY_EVENT } from "@/components/CopyEmail";

type SakugaToast = HTMLElement & { show: (message?: string) => void };

/** One toast for the whole page, so two copy buttons can never overlap. */
export default function ToastHost() {
  const toastRef = useRef<SakugaToast>(null);

  useEffect(() => {
    function onCopy(event: Event) {
      toastRef.current?.show((event as CustomEvent<string>).detail);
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
