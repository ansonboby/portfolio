"use client";

import { Command } from "cmdk";
import posthog from "posthog-js";
import { useEffect, useState } from "react";
import { copyEmail } from "@/lib/copy-email";
import { links, projects } from "@/lib/projects";

const sections = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Contact", "#contact"],
] as const;

const elsewhere = [
  ["GitHub", links.github, "github.com"],
  ["LinkedIn", links.linkedin, "linkedin.com"],
  ["X", links.x, "x.com"],
] as const;

/** Every word has to appear — fuzzy scoring matched "pyro" against half the list. */
function filterCommand(value: string, search: string) {
  const haystack = value.toLowerCase();
  const terms = search.toLowerCase().split(/\s+/).filter(Boolean);
  return terms.every((term) => haystack.includes(term)) ? 1 : 0;
}

function capture(event: string, properties: Record<string, string>) {
  if (
    process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim() &&
    process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim()
  ) {
    posthog.capture(event, properties);
  }
}

/**
 * ⌘K palette. Navigation lives on the trigger, not the palette, so it can sit
 * in the header; the dialog portals itself out of the nav.
 */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => {
          if (!value) {
            capture("command_palette_opened", { trigger: "keyboard" });
          }
          return !value;
        });
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          capture("command_palette_opened", { trigger: "button" });
        }}
        aria-label="Jump to a section, project, or link"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="Meta+K Control+K"
        className="inline-flex items-center gap-1.5 border border-ink/20 px-1.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-dim transition-colors hover:border-ink hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text sm:px-2"
      >
        <span className="hidden sm:inline">Jump</span>
        <kbd aria-hidden>⌘K</kbd>
      </button>

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Jump to a section, project, or link"
        overlayClassName="cmdk-overlay"
        contentClassName="cmdk-plate"
        filter={filterCommand}
      >
        <Command.Input
          className="cmdk-input"
          placeholder="Jump to a project, section, or link"
        />
        <Command.List className="cmdk-list">
          <Command.Empty className="cmdk-empty">
            No match. Try <span className="text-ink">pyro</span>,{" "}
            <span className="text-ink">about</span>, or{" "}
            <span className="text-ink">email</span>.
          </Command.Empty>

          <Command.Group heading="Sections">
            {sections.map(([name, target]) => (
              <Command.Item
                key={target}
                value={`${name} ${target}`}
                onSelect={() => {
                  setOpen(false);
                  capture("command_palette_section_selected", { section: name });
                  // Radix restores focus to the trigger as the dialog closes.
                  // Move focus to the target before scrolling so the next Tab
                  // continues from there, not from the page top.
                  window.setTimeout(() => {
                    const el = document.querySelector<HTMLElement>(target);
                    el?.focus({ preventScroll: true });
                    el?.scrollIntoView({ behavior: "instant" });
                  }, 0);
                }}
                className="cmdk-item"
              >
                <span className="cmdk-num">§</span>
                {name}
                <span className="cmdk-meta">{target}</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Projects">
            {projects.map((project, index) => (
              <Command.Item
                key={project.name}
                value={`${project.name} ${project.tags.join(" ")} ${
                  project.live ? "live" : "code"
                }`}
                onSelect={() => {
                  setOpen(false);
                  capture("command_palette_project_opened", {
                    project: project.name,
                    destination_type: project.live ? "live" : "repository",
                  });
                  window.open(
                    project.live ?? project.repo,
                    "_blank",
                    "noopener",
                  );
                }}
                className="cmdk-item"
              >
                <span className="cmdk-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {project.name}
                <span className="cmdk-meta">
                  {project.live ? "live" : "code"}
                </span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Elsewhere">
            {elsewhere.map(([name, url, host]) => (
              <Command.Item
                key={name}
                value={name}
                onSelect={() => {
                  setOpen(false);
                  capture("command_palette_external_link_opened", {
                    destination: name.toLowerCase(),
                  });
                  window.open(url, "_blank", "noopener");
                }}
                className="cmdk-item"
              >
                <span className="cmdk-num">↗</span>
                {name}
                <span className="cmdk-meta">{host}</span>
              </Command.Item>
            ))}
            <Command.Item
              value={`copy email ${links.email}`}
              onSelect={async () => {
                setOpen(false);
                if (await copyEmail(links.email)) {
                  capture("email_copied", { placement: "command_palette" });
                }
              }}
              className="cmdk-item"
            >
              <span className="cmdk-num">✉</span>
              Copy email
              <span className="cmdk-meta">{links.email}</span>
            </Command.Item>
          </Command.Group>
        </Command.List>

        <div className="cmdk-foot">
          <span>↑↓ move · ↵ open</span>
          <span>esc close</span>
        </div>
      </Command.Dialog>
    </>
  );
}
