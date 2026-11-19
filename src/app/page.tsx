import Image from "next/image";
import CopyEmail from "@/components/CopyEmail";
import ToastHost from "@/components/ToastHost";
import { alsoBuilt, links, projects, stack, type Project } from "@/lib/projects";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-ink/25 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-dim">
      {children}
    </span>
  );
}

function Card({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col border-2 border-ink bg-white shadow-[6px_7px_0_var(--sk-soft)] transition-shadow duration-200 hover:shadow-[6px_7px_0_var(--sk-pri)]">
      <div className="relative aspect-[16/10] border-b-2 border-ink bg-[#f4f2ff]">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="halftone flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
              {project.plate?.kicker}
            </span>
            <span className="font-mono text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {project.plate?.line}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-bold tracking-tight">{project.name}</h3>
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

        <p className="font-semibold leading-snug">{project.pitch}</p>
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
    <main className="mx-auto w-full max-w-5xl px-5 sm:px-8">
      <ToastHost />
      <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink py-4">
        <span className="font-mono text-sm font-bold tracking-tight">
          Anson Boby
        </span>
        <nav className="flex gap-5 text-[13px] font-medium uppercase tracking-wider text-dim">
          <a href="#work" className="hover:text-ink">
            Work
          </a>
          <a href="#about" className="hover:text-ink">
            About
          </a>
          <a href="#contact" className="hover:text-ink">
            Contact
          </a>
        </nav>
      </header>

      {/* No overflow-hidden here: the button's burst is drawn inside the element
          and a clipping parent would cut it off. */}
      <section className="grid gap-8 py-16 sm:py-24 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
            B.Tech CSE · CE Kallooppara · Kerala
          </p>
          <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            I build things that have to be{" "}
            <span className="relative inline-block">
              <span className="relative z-10">defensible</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 z-0 h-3 bg-accent/40 sm:h-4"
              />
            </span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-dim sm:text-lg">
            AI systems, on-device ML, native Linux tooling. Hostile data sources:
            a dataset with gaps, a device with no internet, a firmware that lies
            about its own fan speed.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#work"
              className="border-2 border-ink bg-ink px-5 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[4px_5px_0_var(--sk-soft)] transition-transform hover:-translate-y-0.5"
            >
              See the work
            </a>
            <CopyEmail email={links.email} />
          </div>
        </div>

        <div className="hidden flex-col gap-2 border-l-2 border-ink/15 pl-6 text-[13px] lg:flex">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
            Right now
          </span>
          <p className="leading-relaxed text-dim">
            Finished the NASA Space Apps challenge with a team of six. Studying
            CSE. Coordinating first-years at TinkerHub. Shipping things and
            writing them down.
          </p>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-dim">
            {stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-8 border-t-2 border-ink py-14">
        <div className="mb-8 flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            Selected work
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
            {projects.length} projects
          </span>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section className="border-t-2 border-ink py-12">
        <h2 className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
          Also built
        </h2>
        <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {alsoBuilt.map((item) => (
            <li
              key={item.name}
              className="flex items-baseline gap-2 text-sm leading-relaxed"
            >
              <a
                href={item.repo}
                target="_blank"
                rel="noreferrer"
                className="font-semibold underline decoration-ink/20 decoration-1 underline-offset-4 hover:decoration-accent hover:decoration-2"
              >
                {item.name}
              </a>
              <span className="text-dim">— {item.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="scroll-mt-8 border-t-2 border-ink py-14">
        <h2 className="mb-6 text-2xl font-black tracking-tight sm:text-3xl">
          About
        </h2>
        <div className="grid max-w-3xl gap-4 text-base leading-relaxed text-dim">
          <p>
            I&apos;m finishing a B.Tech in Computer Science at CE Kallooppara,
            Kerala. Most of what I build starts with a data source that
            doesn&apos;t want to cooperate — sixty years of NASA combustion
            papers that don&apos;t state their oxygen levels, a smartwatch SDK
            with no documentation, an embedded controller that reports a fan
            speed of zero.
          </p>
          <p>
            So I write the pipeline that makes the source usable, then the thing
            that makes it legible. That usually means Python and TypeScript for
            the work, Rust and QML when it has to live in a Linux bar, Kotlin
            when it has to be on a phone.
          </p>
          <p>
            I led a team of six at NASA Space Apps 2026. Before that: TinkerHub
            first-year coordinator, an Android camera that pixelates faces
            before saving, and a few too many bar widgets.
          </p>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-8 border-t-2 border-ink py-14 pb-24"
      >
        <h2 className="mb-3 text-2xl font-black tracking-tight sm:text-3xl">
          Say something
        </h2>
        <p className="mb-7 max-w-lg text-base leading-relaxed text-dim">
          Open to internships, freelance, and anything where the problem is
          harder than the framework.
        </p>
        <div className="mb-10">
          <CopyEmail email={links.email} />
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm font-semibold uppercase tracking-wider">
          <li>
            <a href={links.github} target="_blank" rel="noreferrer" className="hover:text-accent">
              GitHub
            </a>
          </li>
          <li>
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={links.x} target="_blank" rel="noreferrer" className="hover:text-accent">
              X
            </a>
          </li>
          <li>
            <a href={`mailto:${links.email}`} className="hover:text-accent">
              {links.email}
            </a>
          </li>
        </ul>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/20 py-6 font-mono text-[11px] uppercase tracking-wider text-dim">
        <span>Anson Boby · 2026</span>
        <span>Effects by Sakuga VFX</span>
      </footer>
    </main>
  );
}
