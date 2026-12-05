export type Project = {
  name: string;
  pitch: string;
  detail: string;
  tags: string[];
  image?: string;
  /** Short muted loop shown over the screenshot. */
  video?: string;
  /** Portrait capture that should be contained, not cropped to 16:10. */
  contain?: boolean;
  live?: string;
  repo: string;
  /** Terminal plate for projects with no screenshot. */
  plate?: { path: string; hero: string; rows: [string, string][]; note: string };
  /** Full-width lead card on desktop. */
  feature?: boolean;
};

export const projects: Project[] = [
  {
    name: "PYRO-0G",
    pitch: "Will this material burn on the way to Mars?",
    detail:
      "NASA's microgravity combustion data turned into a live fire-safety cockpit: pick a crew atmosphere, pick a material, watch the flame regime change. All 25 records run through the dual-model pipeline — 20 pass, the other five are flagged in red rather than hidden. Built in 48 hours at NASA Space Apps 2026 with a team of six; I led it.",
    tags: ["NASA PSI", "Python pipeline", "Canvas", "Vanilla JS"],
    image: "/work/pyro-0g.png",
    video: "/work/pyro-0g-loop.mp4",
    live: "https://pyro-0g.vercel.app",
    repo: "https://github.com/ansonboby/flame-in-freefall",
    feature: true,
  },
  {
    name: "twila",
    pitch: "A 421M model decides how hard the 8.8B model should think.",
    detail:
      "System 1 routes, System 2 reasons. \"What's 2+2\" gets 2k tokens and no thinking; an AIME problem gets 16k and full reasoning. Runs on a 15 GB laptop with no GPU, logs a receipt for every turn, and ships an eval that compares routed against one-size-fits-all. The 8.8B reasoner is TwIL-8B; its model card reports 88–93% of frontier on several reasoning suites.",
    tags: ["Python", "llama.cpp", "Routing"],
    repo: "https://github.com/ansonboby/twila",
    feature: true,
    plate: {
      path: "twila",
      hero: "421M → 8.8B",
      rows: [
        ["ask", "421M picks the effort"],
        ["then", "8.8B writes the answer"],
      ],
      note: "no api · local only",
    },
  },
  {
    name: "PlateWise",
    pitch: "Institutional kitchens can overprepare by 30–45%.",
    detail:
      "Food-waste intelligence for hostels and canteens. Deterministic ML demand forecasting with recency decay, dual-unit auditing that never mixes kilograms with portions, and a surplus board with food-safety countdowns. 43 tests, no paid API.",
    tags: ["TypeScript", "Forecasting", "Tailwind"],
    image: "/work/platewise.png",
    live: "https://platewise-bice.vercel.app",
    repo: "https://github.com/ansonboby/platewise",
  },
  {
    name: "omarchy-localsend",
    pitch: "LocalSend, but it lives in your bar.",
    detail:
      "A Rust daemon on the official LocalSend protocol core with the GUI closed. Incoming transfers are never auto-accepted — an accept/decline card appears instead. Checksum-pinned binary, TLS certificate pinning, transfers that survive restarts.",
    tags: ["Rust", "QML", "Linux"],
    repo: "https://github.com/ansonboby/omarchy-localsend",
    image: "/work/omarchy-localsend.png",
    contain: true,
  },
  {
    name: "sadya-scan",
    pitch: "Physical AI that inspects a banana leaf and fixes it.",
    detail:
      "Sense → think → act, with servos on the end. Gemini vision reads the sadya, a local Gemma reasons about what's missing, and dispensers physically correct the leaf. Hardware, models, and a full pipeline in one weekend.",
    tags: ["Python", "Gemini", "Hardware"],
    repo: "https://github.com/ansonboby/sadya-scan",
    plate: {
      path: "sadya-scan",
      hero: "sense → act",
      rows: [
        ["see", "camera reads the leaf"],
        ["decide", "rules over model"],
        ["do", "servos drop the item"],
      ],
      note: "hardware in the loop",
    },
  },
  {
    name: "Vamanan GPT",
    pitch: "Onam's Mahabali, as an interactive storyteller.",
    detail:
      "A character-driven chat built around Kerala's Onam tradition: five scenes, a challenge, and a conversation that keeps the myth's voice. Next.js 16, React 19, Tailwind v4.",
    tags: ["Next.js", "React 19", "Tailwind v4"],
    image: "/work/vamanan.png",
    live: "https://vamanan-gpt.vercel.app",
    repo: "https://github.com/ansonboby/vamanan-gpt",
  },
];

export const alsoBuilt = [
  { name: "ember-index", note: "PYRO-0G's earlier attempt at the same NASA challenge", repo: "https://github.com/ansonboby/ember-index" },
  { name: "Pulp", note: "web → clean markdown for AI, with an MCP server", repo: "https://github.com/ansonboby/Pulp" },
  { name: "hp-ec-fan-rpm", note: "reverse-engineered Insyde EC register for real fan RPM", repo: "https://github.com/ansonboby/hp-ec-fan-rpm" },
  { name: "opencode-model-banner", note: "per-model ASCII banners for a coding agent", repo: "https://github.com/ansonboby/opencode-model-banner" },
  { name: "omarchy-activity-chip", note: "one severity-ranked stat in a three-pixel-tall bar", repo: "https://github.com/ansonboby/omarchy-activity-chip" },
  { name: "second-brain-template", note: "terminal-first Obsidian vault that profiles itself", repo: "https://github.com/ansonboby/second-brain-template" },
  { name: "Waybar-Visual-Configurator", note: "configure Waybar in a browser", repo: "https://github.com/ansonboby/Waybar-Visual-Configurator" },
];

export const stack = ["TypeScript", "Python", "Rust", "Kotlin", "Go", "QML"];

export const links = {
  github: "https://github.com/ansonboby",
  linkedin: "https://www.linkedin.com/in/anson-boby",
  x: "https://x.com/AnsonBoby",
  email: "ansonboby@gmail.com",
};
