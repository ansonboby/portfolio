import Image from "next/image";
import CopyEmail from "@/components/CopyEmail";
import CommandPalette from "@/components/CommandPalette";
import InkCursor from "@/components/InkCursor";
import MagneticFx from "@/components/MagneticFx";
import Marquee from "@/components/Marquee";
import ProjectVideo from "@/components/ProjectVideo";
import SakugaFx from "@/components/SakugaFx";
import ScrollProgress from "@/components/ScrollProgress";
import ToastHost from "@/components/ToastHost";
import TrackedLink from "@/components/TrackedLink";
import { alsoBuilt, links, projects, stack, type Project } from "@/lib/projects";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-ink/25 px-2.5 py-1 text-xs font-medium uppercase tracking-wide text-dim">
      {children}
    </span>
  );
}

function SectionHead({
  kicker,
  title,
  aside,
}: {
  kicker: string;
  title: string;
  aside?: string;
}) {
  return (
    <div
      data-fx="head"
      className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4 sm:mb-12"
    >
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
          {kicker}
        </span>
        <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
          {title}
        </h2>
      </div>
      {aside && (
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-dim">
          {aside}
        </span>
      )}
    </div>
  );
}

function Card({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article
      data-fx="card"
      data-fx-delay={index * 90}
      className="group relative flex flex-col border-2 border-ink bg-white shadow-[5px_6px_0_var(--sk-soft)] transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[8px_10px_0_var(--sk-pri)]"
    >
      <span className="absolute -top-3 -left-1 z-10 bg-ink px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-white transition-colors duration-200 group-hover:bg-accent group-hover:text-ink">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-ink bg-[#f4f2ff]">
        {project.image && project.contain && (
          <Image
            src={project.image}
            alt=""
            aria-hidden
            fill
            sizes="(min-width: 1024px) 468px, (min-width: 640px) calc(50vw - 44px), calc(100vw - 40px)"
            className="scale-125 object-cover opacity-60 blur-2xl"
          />
        )}
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            sizes="(min-width: 1024px) 468px, (min-width: 640px) calc(50vw - 44px), calc(100vw - 40px)"
            className={
              project.contain
                ? "object-contain object-center p-4"
                : "object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            }
          />
        ) : project.plate ? (
          <div className="plate-dark relative flex h-full flex-col p-4 font-mono text-white">
            <div className="flex items-center gap-2 border-b border-white/15 pb-2.5">
              <span className="flex gap-1">
                <i className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
              </span>
              <span className="text-[11px] tracking-[0.12em] text-white/60">
                ~/{project.plate.path}
              </span>
            </div>

            <span className="mt-auto mb-2 block h-[3px] w-7 bg-accent" />
            <p className="text-[clamp(1.5rem,4.6vw,2.1rem)] font-bold leading-tight tracking-tight">
              {project.plate.hero}
            </p>

            <dl className="mt-3 mb-auto flex flex-col gap-1.5 text-xs leading-relaxed">
              {project.plate.rows.map(([k, v]) => (
                <div key={k} className="flex gap-3">
                  <dt className="w-[4rem] shrink-0 text-accent/90">{k}</dt>
                  <dd className="text-white/70">{v}</dd>
                </div>
              ))}
            </dl>

            <p className="border-t border-white/15 pt-2 text-[11px] tracking-[0.1em] text-white/55">
              {project.plate.note}
            </p>
          </div>
        ) : (
          <div className="halftone flex h-full items-center justify-center px-6 text-center">
            <span className="font-mono text-2xl font-bold tracking-tight">
              {project.name}
            </span>
          </div>
        )}
        {project.image && (
          <span
            aria-hidden
            className="halftone-corner pointer-events-none absolute right-0 top-0 h-24 w-24 opacity-45"
          />
        )}
        {project.video && (
          <ProjectVideo
            src={project.video}
            className="loop-video absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3.5 p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-bold tracking-tight">
            {project.name}
          </h3>
          <div className="flex shrink-0 gap-3 text-xs font-semibold uppercase tracking-wide">
            {project.live && (
              <TrackedLink
                href={project.live}
                target="_blank"
                rel="noreferrer"
                analyticsEvent="outbound_link_followed"
                properties={{
                  destination_type: "project_live",
                  project: project.name,
                  placement: "project_card",
                }}
                className="inline-flex min-h-11 items-center text-ink underline decoration-accent-text decoration-2 underline-offset-4 hover:text-accent-text"
              >
                Live
              </TrackedLink>
            )}
            <TrackedLink
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              analyticsEvent="outbound_link_followed"
              properties={{
                destination_type: "project_repository",
                project: project.name,
                placement: "project_card",
              }}
              className="inline-flex min-h-11 items-center text-dim underline decoration-1 underline-offset-4 hover:text-ink"
            >
              Code
            </TrackedLink>
          </div>
        </div>

        <p className="text-[17px] font-semibold leading-snug tracking-tight">
          {project.pitch}
        </p>
        <p className="text-[15px] leading-relaxed text-dim">{project.detail}</p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="grain mx-auto w-full max-w-5xl px-4 sm:px-8">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-4 focus:z-50 focus:border-2 focus:border-ink focus:bg-paper focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider"
      >
        Skip to work
      </a>
      <SakugaFx />
      <InkCursor />
      <MagneticFx />
      <ScrollProgress />
      <ToastHost />

      <header className="relative z-[2] flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b-2 border-ink py-4 sm:py-5">
        <span className="font-mono text-[15px] font-bold tracking-tight">
          Anson Boby
        </span>
        <nav className="flex w-full items-center justify-between gap-2 text-[12px] font-medium uppercase tracking-wider text-dim sm:w-auto sm:justify-start sm:gap-5 sm:text-[13px]">
          <a
            href="#work"
            className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline hover:decoration-accent-text hover:decoration-2"
          >
            Work
          </a>
          <a
            href="#about"
            className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline hover:decoration-accent-text hover:decoration-2"
          >
            About
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline hover:decoration-accent-text hover:decoration-2"
          >
            Contact
          </a>
          <CommandPalette />
        </nav>
      </header>

      {/* No overflow-hidden anywhere near this: the button's burst is drawn inside
          the element and a clipping parent would cut it off. */}
      <section className="relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="speedlines absolute inset-x-[-40vw] top-0 h-full opacity-50" />
        </div>

        {/* Manga margin note, hidden on small screens where there is no room. */}
        <span
          aria-hidden
          className="side-label absolute right-0 top-16 hidden font-mono text-[11px] uppercase tracking-[0.24em] text-dim/60 lg:block"
        >
          vol. 01 — portfolio
        </span>

        <div className="flex flex-col gap-6">
          <p className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-dim">
            <span className="inline-block h-1.5 w-1.5 bg-accent" />
            First-year B.Tech CSE · CE Kallooppara · Kerala
          </p>

          <h1
            data-fx="hero"
            className="text-[clamp(2.4rem,7vw,4.4rem)] font-black leading-[0.86] tracking-[-0.03em]"
          >
            <span className="mline">
              <span>I build things</span>
            </span>{" "}
            <span className="mline">
              <span>that have to be</span>
            </span>{" "}
            <span className="mline">
              <span>
                <span className="relative inline-block">
                  <span
                    aria-hidden
                    className="absolute inset-x-[-2%] bottom-[6%] z-0 h-[38%] -rotate-1 bg-accent/45"
                  />
                  <span className="relative z-10">defensible</span>
                </span>
              </span>
            </span>
          </h1>

          <p className="max-w-[34rem] text-[17px] leading-relaxed text-dim sm:text-lg">
            I build AI systems, on-device ML, and native Linux tooling — usually
            for inputs that fight back: a dataset with gaps, a device with no
            internet, firmware that lies about its own fan speed.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 [&>a]:min-h-12 [&>a]:px-4 sm:[&>a]:px-6">
            <a
              href="#work"
              data-magnetic
              className="group relative border-2 border-ink bg-ink px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-[5px_6px_0_var(--sk-soft)] transition-transform hover:-translate-y-0.5 hover:shadow-[7px_9px_0_var(--sk-pri)]"
            >
              See the work
            </a>
            <TrackedLink
              href="/anson-boby-resume.pdf"
              data-magnetic
              target="_blank"
              rel="noreferrer"
              analyticsEvent="resume_downloaded"
              properties={{ placement: "hero" }}
              className="border-2 border-ink bg-transparent px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-ink transition-colors hover:bg-soft/30"
            >
              Résumé
            </TrackedLink>
          </div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.14em] text-dim">
            <span>Open to internships and freelance</span>
            <span aria-hidden className="text-ink/20">
              /
            </span>
            <CopyEmail email={links.email} quiet />
          </p>
        </div>

        <aside className="flex flex-col gap-4 border-l-2 border-ink/15 pl-5 lg:sticky lg:top-8 lg:pl-6">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-dim">
            Right now
          </span>
          <p className="text-sm leading-relaxed text-dim">
            Shipped a NASA Space Apps entry with a team of six. Studying CSE.
            Coordinating first-years at TinkerHub. Building things and writing
            them down.
          </p>
          <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs uppercase tracking-wide text-dim">
            {stack.map((s) => (
              <li key={s} className="border border-ink/15 px-2 py-1">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-2 flex gap-4 font-mono text-xs uppercase tracking-wide">
            <TrackedLink
              href={links.github}
              target="_blank"
              rel="noreferrer"
              analyticsEvent="outbound_link_followed"
              properties={{ destination_type: "github", placement: "hero" }}
              className="underline decoration-ink/25 underline-offset-4 hover:decoration-accent-text hover:decoration-2"
            >
              GitHub
            </TrackedLink>
            <TrackedLink
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              analyticsEvent="outbound_link_followed"
              properties={{ destination_type: "linkedin", placement: "hero" }}
              className="underline decoration-ink/25 underline-offset-4 hover:decoration-accent-text hover:decoration-2"
            >
              LinkedIn
            </TrackedLink>
            <TrackedLink
              href={links.x}
              target="_blank"
              rel="noreferrer"
              analyticsEvent="outbound_link_followed"
              properties={{ destination_type: "x", placement: "hero" }}
              className="underline decoration-ink/25 underline-offset-4 hover:decoration-accent-text hover:decoration-2"
            >
              X
            </TrackedLink>
          </div>
        </aside>
      </section>

      <Marquee
        items={[
          "PYRO-0G",
          "twila",
          "sadya-scan",
          "PlateWise",
          "omarchy-localsend",
          "Vamanan GPT",
        ]}
      />

      <section id="work" tabIndex={-1} className="scroll-mt-8 py-16 sm:py-20">
        <SectionHead
          kicker="01 — selected work"
          title="Six things, no filler"
          aside={`${projects.length} projects`}
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Card
              key={project.name}
              project={project}
              index={i}
            />
          ))}
        </div>
      </section>

      <section id="also" className="scroll-mt-8 border-t-2 border-ink py-16 sm:py-20">
        <SectionHead kicker="02 — the rest" title="Also built" />
        <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {alsoBuilt.map((item) => (
            <li
              key={item.name}
              className="flex items-baseline gap-2 text-[15px] leading-relaxed"
            >
              <TrackedLink
                href={item.repo}
                target="_blank"
                rel="noreferrer"
                analyticsEvent="outbound_link_followed"
                properties={{
                  destination_type: "project_repository",
                  project: item.name,
                  placement: "also_built",
                }}
                className="shrink-0 font-semibold underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:text-accent-text hover:decoration-accent-text"
              >
                {item.name}
              </TrackedLink>
              <span className="text-dim">— {item.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" tabIndex={-1} className="scroll-mt-8 border-t-2 border-ink py-16 sm:py-20">
        <SectionHead kicker="03 — about" title="Author's note" />
        <p className="mb-10 text-2xl text-ink sm:max-w-[34ch] sm:text-3xl lg:max-w-[46ch] lg:text-4xl lg:leading-[1.14]">
          I&apos;d rather ship the version that shows its 80% than the one that
          claims to be right.
        </p>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch lg:gap-14">
          <figure className="flex max-w-[340px] flex-col border-2 border-ink bg-white p-2 shadow-[5px_6px_0_var(--sk-soft)] max-sm:max-w-[300px]">
            <Image
              src="/about-portrait.webp"
              alt="Anson Boby, in flat editorial illustration"
              width={1200}
              height={1490}
              sizes="340px"
              className="aspect-[4/5] w-full bg-white object-cover object-top"
            />
            <figcaption className="flex items-center justify-between gap-3 pt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">
              <span>portrait — 2026</span>
              <span>Kerala, 2026</span>
            </figcaption>
          </figure>
          <div className="flex flex-col">
            <div className="grid max-w-[56ch] gap-6 text-[17px] leading-relaxed text-dim">
              <p>
                I&apos;m Anson, a first-year B.Tech CSE student at CE Kallooppara and
                first-year coordinator of TinkerHub there. I build for inputs that fight
                back: a dataset with gaps, a device with no internet, firmware that lies
                about its own fan speed.
              </p>
              <p>
                At NASA Space Apps 2026 I led a six-person team to <strong className="font-semibold">PYRO-0G</strong>, a
                fire-safety cockpit over microgravity combustion data — the dual-model pipeline verified 20 of 25 records, the rest flagged instead of hidden. <strong className="font-semibold">twila</strong> uses a 421M router to decide how hard an 8.8B model reasons: 2k tokens for &quot;what&apos;s 2+2&quot;, 16k for an AIME problem. No GPU, 15 GB of RAM.
              </p>
            </div>
            <p className="mt-8 flex items-center gap-2 border-t-2 border-ink/15 pt-4 font-mono text-xs uppercase tracking-[0.12em] text-dim lg:mt-auto">
              <span aria-hidden className="inline-block h-1.5 w-1.5 shrink-0 bg-accent" />
              First year. 26 public repos. Open to internships.
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        tabIndex={-1}
        className="scroll-mt-8 border-t-2 border-ink py-16 pb-24 sm:py-20"
      >
        <SectionHead kicker="04 — contact" title="Say something" />
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div>
            <p className="max-w-[46ch] text-xl leading-relaxed text-ink sm:text-2xl">
              Open to internships, freelance, and anything where the problem is
              harder than the framework.
            </p>
            <TrackedLink
              href={`mailto:${links.email}`}
              analyticsEvent="contact_email_opened"
              properties={{ placement: "contact_section" }}
              className="mt-6 inline-block break-all font-mono text-lg font-bold underline decoration-accent-text decoration-2 underline-offset-4 hover:text-accent-text sm:text-xl"
            >
              {links.email}
            </TrackedLink>
          </div>
          <div className="flex flex-col items-start gap-7 lg:pb-1">
            <CopyEmail email={links.email} />
            <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[15px] font-semibold uppercase tracking-wide">
              <li data-fx="none" style={{ transitionDelay: "0ms" }}>
                <TrackedLink
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  analyticsEvent="outbound_link_followed"
                  properties={{ destination_type: "github", placement: "contact" }}
                  className="inline-flex min-h-11 items-center hover:text-accent-text"
                >
                  GitHub
                </TrackedLink>
              </li>
              <li data-fx="none" style={{ transitionDelay: "90ms" }}>
                <TrackedLink
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  analyticsEvent="outbound_link_followed"
                  properties={{ destination_type: "linkedin", placement: "contact" }}
                  className="inline-flex min-h-11 items-center hover:text-accent-text"
                >
                  LinkedIn
                </TrackedLink>
              </li>
              <li data-fx="none" style={{ transitionDelay: "180ms" }}>
                <TrackedLink
                  href={links.x}
                  target="_blank"
                  rel="noreferrer"
                  analyticsEvent="outbound_link_followed"
                  properties={{ destination_type: "x", placement: "contact" }}
                  className="inline-flex min-h-11 items-center hover:text-accent-text"
                >
                  X
                </TrackedLink>
              </li>
              <li data-fx="none" style={{ transitionDelay: "270ms" }}>
                <TrackedLink
                  href="/anson-boby-resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  analyticsEvent="resume_downloaded"
                  properties={{ placement: "contact" }}
                  className="inline-flex min-h-11 items-center hover:text-accent-text"
                >
                  Résumé
                </TrackedLink>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Poster ending: the name drawn as one scaled SVG so it always fits the column exactly. */}
      <div aria-hidden className="overflow-hidden border-t-2 border-ink pt-6">
        <svg viewBox="0 0 1000 110" className="block w-full text-ink" role="presentation">
          <text
            x="0"
            y="102"
            fontSize="140"
            fontWeight="900"
            letterSpacing="-5"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="currentColor"
          >
            ANSON BOBY<tspan fill="#ff5fa8">.</tspan>
          </text>
        </svg>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 py-6 font-mono text-xs uppercase tracking-[0.1em] text-dim">
        <span>Kerala, India · 2026</span>
        <span>Effects by Sakuga VFX</span>
      </footer>
    </main>
  );
}
