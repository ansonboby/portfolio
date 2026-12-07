"use client";

import { useEffect } from "react";

export default function MagneticFx() {
  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const targets = document.querySelectorAll<HTMLElement>("[data-magnetic]");
    const cleanups = Array.from(targets, (target) => {
      const previousTransition = target.style.transition;
      target.style.transition = previousTransition
        ? `transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1), ${previousTransition}`
        : "transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1)";

      const move = (event: PointerEvent) => {
        const rect = target.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.1;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.1;
        target.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      };

      const reset = () => {
        target.style.transform = "";
      };

      target.addEventListener("pointermove", move);
      target.addEventListener("pointerleave", reset);

      return () => {
        target.removeEventListener("pointermove", move);
        target.removeEventListener("pointerleave", reset);
        target.style.transform = "";
        target.style.transition = previousTransition;
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
