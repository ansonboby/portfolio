"use client";

import { useEffect, useRef } from "react";
import { MOTION_EVENT } from "@/components/Marquee";

/**
 * Decorative project loop: fetches metadata only, plays while on screen, and
 * yields to the page's motion toggle and prefers-reduced-motion.
 */
export default function ProjectVideo({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const paused = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sync = () => {
      if (visible.current && !paused.current) {
        // Our own pause() can reject an in-flight play(); that's expected.
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible.current = entries.some((entry) => entry.isIntersecting);
        sync();
      },
      { threshold: 0.25 },
    );

    const onMotionToggle = (event: Event) => {
      paused.current = Boolean((event as CustomEvent<boolean>).detail);
      sync();
    };

    io.observe(video);
    window.addEventListener(MOTION_EVENT, onMotionToggle);
    return () => {
      io.disconnect();
      window.removeEventListener(MOTION_EVENT, onMotionToggle);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      className={className}
    />
  );
}
