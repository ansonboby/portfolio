"use client";

import { useEffect } from "react";

/**
 * Desktop-only ink cursor: a solid dot tracking the pointer and a ring that
 * trails it. Turns into a bar over text so the I-beam is never lost.
 * `html.has-ink-cursor` is what hides the native cursor, so no JS means no
 * change at all.
 */
export default function InkCursor() {
  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const root = document.documentElement;
    root.classList.add("has-ink-cursor");

    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "ink-cursor ink-cursor-dot";
    ring.className = "ink-cursor ink-cursor-ring";
    document.body.append(dot, ring);

    let mx = -100;
    let my = -100;
    let rx = mx;
    let ry = my;
    let frame = 0;
    let shown = false;

    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      if (!shown) {
        shown = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }

      const el = e.target as Element | null;
      const hot = el?.closest("a, button, [role='button'], summary");
      const text = el?.closest("p, h1, h2, h3, li, dt, dd, blockquote, input, textarea");
      ring.classList.toggle("is-hot", Boolean(hot));
      ring.classList.toggle("is-text", Boolean(!hot && text));
      wake();
    };

    const hide = () => {
      shown = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    // The trailing ring only needs frames while it is catching up.
    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      if (Math.abs(mx - rx) < 0.5 && Math.abs(my - ry) < 0.5) {
        rx = mx;
        ry = my;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    document.addEventListener("pointerleave", hide);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      document.removeEventListener("pointerleave", hide);
      dot.remove();
      ring.remove();
      root.classList.remove("has-ink-cursor");
    };
  }, []);

  return null;
}
