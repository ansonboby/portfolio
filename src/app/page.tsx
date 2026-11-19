import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import CopyEmail from "@/components/CopyEmail";
import CommandPalette from "@/components/CommandPalette";
import InkCursor from "@/components/InkCursor";
import Marquee from "@/components/Marquee";
import SakugaFx from "@/components/SakugaFx";
import ScrollProgress from "@/components/ScrollProgress";
import ToastHost from "@/components/ToastHost";
import { alsoBuilt, links, projects, stack, type Project } from "@/lib/projects";

const featured = projects.filter((project) => project.feature);

// The drawing is produced separately and checked at build time, so the page
// rebuilds to the plate if it is ever missing.
const hasAvatar = existsSync(
  path.join(process.cwd(), "public", "about-avatar.svg"),
);

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-ink/25 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-dim">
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
      className="mb-9 flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-3"
    >
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
          {kicker}
        </span>
        <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
          {title}
        </h2>
      </div>
      {aside && (
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
          {aside}
        </span>
      )}
    </div>
  );
}

function Card({
  project,
  index,
  feature = false,
  flip = false,
}: {
  project: Project;
  index: number;
  feature?: boolean;
  flip?: boolean;
}) {
  return (
    <article
      data-fx="card"
      data-fx-delay={index * 90}
      className={`group relative flex flex-col border-2 border-ink bg-white shadow-[6px_7px_0_var(--sk-soft)] transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[9px_11px_0_var(--sk-pri)] ${
        feature ? "sm:col-span-2 lg:grid lg:grid-cols-2" : ""
      }`}
    >
      <span className="absolute -top-3 -left-1 z-10 bg-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white transition-colors duration-200 group-hover:bg-accent group-hover:text-ink">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div
        className={`relative aspect-[16/10] overflow-hidden border-b-2 border-ink bg-[#f4f2ff] ${
          feature
            ? `lg:aspect-auto lg:h-full lg:border-b-0 ${
                flip ? "lg:order-2 lg:border-l-2" : "lg:border-r-2"
              }`
            : ""
        }`}
      >
        {project.image && project.contain && (
          <Image
            src={project.image}
            alt=""
            aria-hidden
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="scale-125 object-cover opacity-60 blur-2xl"
          />
        )}
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={
              project.contain
                ? "object-contain object-center p-4"
                : `object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                    feature ? "object-center" : "object-top"
                  }`
            }
          />
        ) : project.plate ? (
          <div
            className={`plate-dark relative flex h-full flex-col font-mono text-white ${
              feature ? "plate-feature p-4 lg:p-6" : "p-4"
            }`}
          >
            <div className="flex items-center gap-2 border-b border-white/15 pb-2.5">
              <span className="flex gap-1">
                <i className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
              </span>
              <span className="text-[10px] tracking-[0.18em] text-white/55">
                ~/{project.plate.path}
              </span>
            </div>

            <span className="mt-auto mb-2 block h-[3px] w-7 bg-accent" />
            <p
              className={`font-bold leading-tight tracking-tight ${
                feature ? "plate-hero" : "text-[clamp(1.5rem,4.6vw,2.1rem)]"
              }`}
            >
              {project.plate.hero}
            </p>

            <dl
              className={`mt-3 mb-auto flex flex-col gap-1 leading-relaxed ${
                feature ? "plate-rows" : "text-[11px]"
              }`}
            >
              {project.plate.rows.map(([k, v]) => (
                <div key={k} className="flex gap-3">
                  <dt className="w-[3.6rem] shrink-0 text-accent/90">{k}</dt>
                  <dd className="text-white/70">{v}</dd>
                </div>
              ))}
            </dl>

            <p className="border-t border-white/15 pt-2 text-[10px] tracking-[0.12em] text-white/50">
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
        {project.video && (
          <video
            src={project.video}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
            className="loop-video absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>

      <div
        className={`flex flex-1 flex-col gap-3 p-5 ${
          feature ? `lg:justify-center lg:gap-4 lg:p-8 ${flip ? "lg:order-1" : ""}` : ""
        }`}
      >
        <div className="flex items-baseline justify-between gap-3">
          <h3 className={`text-lg font-bold tracking-tight ${feature ? "lg:text-2xl" : ""}`}>
            {project.name}
          </h3>
          <div className="flex shrink-0 gap-3 text-[11px] font-semibold uppercase tracking-wider">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              >
                Live
              </a>
            )}
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="text-dim underline decoration-1 underline-offset-4 hover:text-ink"
            >
              Code
            </a>
          </div>
        </div>

        <p className={`font-semibold leading-snug ${feature ? "lg:text-xl" : ""}`}>
          {project.pitch}
        </p>
        <p className="text-sm leading-relaxed text-dim">{project.detail}</p>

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
    <main className="grain mx-auto w-full max-w-5xl px-5 sm:px-8">
      <SakugaFx />
      <InkCursor />
      <ScrollProgress />
      <ToastHost />

      <header className="relative z-[2] flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink py-4">
        <span className="font-mono text-sm font-bold tracking-tight">
          Anson Boby
        </span>
        <nav className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-wider text-dim sm:gap-5">
          <a href="#work" className="hover:text-ink">
            Work
          </a>
          <a href="#about" className="hover:text-ink">
            About
          </a>
          <a href="#contact" className="hover:text-ink">
            Contact
          </a>
          <CommandPalette />
        </nav>
      </header>

      {/* No overflow-hidden anywhere near this: the button's burst is drawn inside
          the element and a clipping parent would cut it off. */}
      <section className="relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="speedlines absolute inset-x-[-40vw] top-0 h-full opacity-70" />
        </div>

        {/* Manga margin note, hidden on small screens where there is no room. */}
        <span
          aria-hidden
          className="side-label absolute right-0 top-16 hidden font-mono text-[10px] uppercase tracking-[0.3em] text-dim/60 lg:block"
        >
          vol. 01 — portfolio
        </span>

        <div className="flex flex-col gap-6">
          <p className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
            <span className="inline-block h-1.5 w-1.5 bg-accent" />
            B.Tech CSE · CE Kallooppara · Kerala
          </p>

          <h1
            data-fx="hero"
            className="text-[11vw] font-black leading-[0.86] tracking-[-0.03em] sm:text-5xl lg:text-[4.4rem]"
          >
            <span className="mline">
              <span>I build things</span>
            </span>
            <span className="mline">
              <span>that have to be</span>
            </span>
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

          <p className="max-w-lg text-base leading-relaxed text-dim sm:text-lg">
            AI systems, on-device ML, native Linux tooling. Hostile data sources:
            a dataset with gaps, a device with no internet, a firmware that lies
            about its own fan speed.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#work"
              className="group relative border-2 border-ink bg-ink px-5 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[4px_5px_0_var(--sk-soft)] transition-transform hover:-translate-y-0.5 hover:shadow-[5px_7px_0_var(--sk-pri)]"
            >
              See the work
            </a>
            <CopyEmail email={links.email} />
          </div>
        </div>

        <aside className="flex flex-col gap-4 border-l-2 border-ink/15 pl-5 lg:pl-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
            Right now
          </span>
          <p className="text-[13px] leading-relaxed text-dim">
            Shipped a NASA Space Apps entry with a team of six. Studying CSE.
            Coordinating first-years at TinkerHub. Building things and writing
            them down.
          </p>
          <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[11px] uppercase tracking-wider text-dim">
            {stack.map((s) => (
              <li key={s} className="border border-ink/15 px-1.5 py-0.5">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-2 flex gap-4 font-mono text-[11px] uppercase tracking-wider">
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-ink/25 underline-offset-4 hover:decoration-accent hover:decoration-2"
            >
              GitHub
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-ink/25 underline-offset-4 hover:decoration-accent hover:decoration-2"
            >
              LinkedIn
            </a>
            <a
              href={links.x}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-ink/25 underline-offset-4 hover:decoration-accent hover:decoration-2"
            >
              X
            </a>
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

      <section id="work" className="scroll-mt-8 py-14">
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
              feature={project.feature}
              flip={project.feature && featured.indexOf(project) % 2 === 1}
            />
          ))}
        </div>
      </section>

      <section id="also" className="scroll-mt-8 border-t-2 border-ink py-14">
        <SectionHead kicker="02 — the rest" title="Also built" />
        <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
          {alsoBuilt.map((item) => (
            <li
              key={item.name}
              className="flex items-baseline gap-2 text-sm leading-relaxed"
            >
              <a
                href={item.repo}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 font-semibold underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {item.name}
              </a>
              <span className="text-dim">— {item.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="scroll-mt-8 border-t-2 border-ink py-14">
        <SectionHead kicker="03 — about" title="How I work" />
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-14">
          <figure className="flex max-w-[340px] flex-col border-2 border-ink bg-white p-2 shadow-[6px_7px_0_var(--sk-soft)]">
            {hasAvatar ? (
              <Image
                src="/about-avatar.svg"
                alt="Ink self-portrait of Anson Boby"
                width={320}
                height={320}
                className="aspect-square w-full bg-paper object-contain"
              />
            ) : (
              /* Fallback while the drawing is missing: the terminal plate. */
              <div className="plate-dark flex aspect-[4/5] flex-col p-5 font-mono text-white">
                <div className="flex items-center gap-2 border-b border-white/15 pb-2.5">
                  <span className="flex gap-1">
                    <i className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                    <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
                    <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
                  </span>
                  <span className="text-[10px] tracking-[0.18em] text-white/55">
                    ~/anson
                  </span>
                </div>

                <p className="mt-5 text-[2rem] font-black leading-[0.95] tracking-tight">
                  Anson
                  <br />
                  Boby
                </p>
                <p className="mt-2.5 text-[11px] leading-relaxed text-white/60">
                  ai systems · on-device ml · linux
                </p>

                <dl className="mt-7 flex flex-col gap-2.5 text-[11px] leading-relaxed">
                  <div className="flex gap-3">
                    <dt className="w-[3.2rem] shrink-0 text-accent/90">base</dt>
                    <dd className="text-white/70">kerala, india</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-[3.2rem] shrink-0 text-accent/90">study</dt>
                    <dd className="text-white/70">b.tech cse</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-[3.2rem] shrink-0 text-accent/90">led</dt>
                    <dd className="text-white/70">six @ nasa space apps</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-[3.2rem] shrink-0 text-accent/90">stack</dt>
                    <dd className="text-white/70">py / ts / rust / qml</dd>
                  </div>
                </dl>

                <p className="mt-auto border-t border-white/15 pt-2 text-[10px] tracking-[0.12em] text-white/50">
                  six projects, no filler
                </p>
              </div>
            )}
            <figcaption className="flex items-center justify-between gap-3 pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
              <span>03 — profile</span>
              <span>Kerala, 2026</span>
            </figcaption>
          </figure>
          <div>
            <p className="text-xl font-medium leading-snug text-ink lg:text-2xl">
              I&apos;d rather ship something that shows its error bars than
              something that claims to be right.
            </p>
            <div className="mt-6 grid max-w-[56ch] gap-5 text-base leading-relaxed text-dim">
              <p>
                I&apos;m finishing a B.Tech in Computer Science at CE Kallooppara,
                Kerala. Most of what I build starts with a data source that
                doesn&apos;t want to cooperate — sixty years of NASA combustion
                papers that don&apos;t state their oxygen levels, a smartwatch SDK
                with no documentation, an embedded controller that reports a fan
                speed of zero.
              </p>
              <p>
                So I write the pipeline that makes the source usable, then the
                thing that makes it legible. Python and TypeScript for the work,
                Rust and QML when it has to live in a Linux bar, Kotlin when it
                has to be on a phone.
              </p>
            </div>

            {/* The plate's rows, kept as marginalia once the drawing takes the frame. */}
            {hasAvatar && (
              <>
                <dl className="mt-8 grid max-w-[56ch] gap-x-8 gap-y-2 border-t-2 border-ink/15 pt-4 font-mono text-[11px] leading-relaxed sm:grid-cols-2">
                  <div className="flex gap-3">
                    <dt className="w-[3.2rem] shrink-0 text-accent">base</dt>
                    <dd className="text-dim">kerala, india</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-[3.2rem] shrink-0 text-accent">study</dt>
                    <dd className="text-dim">b.tech cse</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-[3.2rem] shrink-0 text-accent">led</dt>
                    <dd className="text-dim">six @ nasa space apps</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-[3.2rem] shrink-0 text-accent">stack</dt>
                    <dd className="text-dim">py / ts / rust / qml</dd>
                  </div>
                </dl>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-dim/70">
                  six projects, no filler
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-8 border-t-2 border-ink py-14 pb-24"
      >
        <SectionHead kicker="04 — contact" title="Say something" />
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div>
            <p className="max-w-[46ch] text-xl leading-relaxed text-ink sm:text-2xl">
              Open to internships, freelance, and anything where the problem is
              harder than the framework.
            </p>
            <a
              href={`mailto:${links.email}`}
              className="mt-6 inline-block break-all font-mono text-lg font-bold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent sm:text-xl"
            >
              {links.email}
            </a>
          </div>
          <div className="flex flex-col items-start gap-7 lg:pb-1">
            <CopyEmail email={links.email} />
            <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm font-semibold uppercase tracking-wider">
              <li>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={links.x}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent"
                >
                  X
                </a>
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

      <footer className="flex flex-wrap items-center justify-between gap-3 py-6 font-mono text-[11px] uppercase tracking-wider text-dim">
        <span>Kerala, India · 2026</span>
        <span>Effects by Sakuga VFX</span>
      </footer>
    </main>
  );
}
