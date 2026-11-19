/**
 * Pure-CSS infinite strip. Each item carries its own trailing gap so the
 * duplicated list is exactly twice the width — that is what makes the -50%
 * keyframe loop without a visible seam.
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
  return (
    <div
      aria-hidden
      className={`relative -mx-5 overflow-hidden border-y-2 border-ink sm:-mx-8 ${
        dark ? "bg-ink text-paper" : "bg-soft/30 text-ink"
      }`}
    >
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
  );
}
