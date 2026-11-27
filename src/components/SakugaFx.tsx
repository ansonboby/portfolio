"use client";

import { useEffect } from "react";

type Opts = Record<string, unknown>;
type FXApi = {
  at: (el: Element, fx?: number, fy?: number) => { x: number; y: number; w: number; h: number };
  burst: (x: number, y: number, o?: Opts) => void;
  shards: (x: number, y: number, o?: Opts) => void;
  slash: (x: number, y: number, o?: Opts) => void;
  ticks: (x: number, y: number, o?: Opts) => void;
  lines: (x: number, y: number, o?: Opts) => void;
  kira: (x: number, y: number, o?: Opts) => void;
  sfx: (name: string, x: number, y: number, o?: Opts) => void;
};

/** Draws the page's own effects with Sakuga's primitives. Respects reduced motion via the library. */
export default function SakugaFx() {
  useEffect(() => {
    let api: FXApi | null = null;
    let stop = false;

    const fire = (el: Element, kind: string) => {
      if (!api) return;
      const p = api.at(el);

      if (kind === "hero") {
        const cx = p.x + p.w * 0.42;
        const cy = p.y + p.h * 0.5;
        api.burst(cx, cy, { r: Math.min(170, p.w * 0.42), spikes: 15, life: 0.46 });
        api.shards(cx, cy, { n: 10, speed: 250, size: 7, life: 0.95 });
        api.lines(cx, cy, { n: 10, dir: Math.PI, len: 90, spread: 74, life: 0.42 });
        api.sfx("don", p.x + p.w * 0.72, p.y + p.h * 0.06, {
          size: 132,
          rot: -0.1,
          life: 1.15,
        });
        return;
      }

      if (kind === "cta") {
        const cx = p.x + p.w * 0.5;
        const cy = p.y + p.h * 0.5;
        api.slash(p.x - 12, cy, { len: 118, ang: -0.42, thick: 11, life: 0.5 });
        api.burst(cx, cy, { r: 74, spikes: 13, life: 0.42 });
        api.shards(cx, cy, { n: 7, speed: 190, size: 6, life: 0.8 });
        api.ticks(p.x + p.w + 8, cy, { n: 4, r: 12, dir: 0, life: 0.5 });
        return;
      }

      if (kind === "card") {
        api.slash(p.x + 30, p.y + 14, { len: 92, ang: -0.72, thick: 13, life: 0.44 });
        api.ticks(p.x + 30, p.y + 14, { n: 3, r: 17, dir: -0.95 });
        api.shards(p.x + 30, p.y + 14, { n: 5, speed: 150, size: 4, life: 0.7 });
        return;
      }

      if (kind === "head") {
        api.slash(p.x + p.w, p.y + p.h * 0.55, { len: 78, ang: 2.5, thick: 11, life: 0.4 });
        api.kira(p.x + p.w + 6, p.y + p.h * 0.55, { r: 8, life: 0.7 });
      }
    };

    // next/script loads the components after hydration, so wait for the core.
    const wait = window.setInterval(() => {
      if (stop) return;
      const loaded = (window as unknown as { SakugaFX?: FXApi }).SakugaFX;
      if (!loaded) return;
      window.clearInterval(wait);
      api = loaded;
      attach();
    }, 80);

    function attach() {
      const targets = document.querySelectorAll<HTMLElement>("[data-fx]");
      if (!targets.length) return;

      const seen = new WeakSet<Element>();
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting || seen.has(entry.target)) continue;
            seen.add(entry.target);
            io.unobserve(entry.target);
            const el = entry.target as HTMLElement;
            entry.target.classList.add("is-in");

            const kind = el.dataset.fx ?? "";
            const delay = Number(el.dataset.fxDelay ?? 0);
            if (kind === "none") continue;
            window.setTimeout(() => fire(el, kind), delay);
          }
        },
        { threshold: 0.25, rootMargin: "0px 0px -8% 0px" },
      );

      targets.forEach((el) => io.observe(el));
    }

    return () => {
      stop = true;
      window.clearInterval(wait);
    };
  }, []);

  return null;
}
