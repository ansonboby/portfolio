import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const OG_ALT =
  "I build things that have to be defensible — a manga impact frame from Anson Boby's portfolio";

const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anson Boby",
  url: "https://ansonboby.is-a.dev",
  jobTitle: "B.Tech CSE student and AI systems developer",
  description:
    "B.Tech CSE student in Kerala. I build AI systems, on-device ML, and native Linux tooling. PYRO-0G, PlateWise, twila, and more.",
  sameAs: [
    "https://github.com/ansonboby",
    "https://www.linkedin.com/in/anson-boby",
    "https://x.com/AnsonBoby",
  ],
  knowsAbout: [
    "AI systems",
    "on-device machine learning",
    "Linux tooling",
    "Next.js",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ansonboby.is-a.dev"),
  title: "Anson Boby — AI systems, on-device ML, native tooling",
  description:
    "B.Tech CSE student in Kerala. I build AI systems, on-device ML, and native Linux tooling. PYRO-0G, PlateWise, twila, and more.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Anson Boby",
    description:
      "AI systems, on-device ML, and native Linux tooling. Built PYRO-0G for NASA Space Apps 2026.",
    url: "/",
    siteName: "Anson Boby",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anson Boby",
    description:
      "AI systems, on-device ML, and native Linux tooling. Built PYRO-0G for NASA Space Apps 2026.",
    images: [{ url: "/og.png", alt: OG_ALT }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {/* Arms the scroll reveals before first paint; without JS the class is
            absent and the page renders fully visible. Disarms if the effects
            library never lands, so copy is never trapped off-screen. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('fx-armed');setTimeout(function(){if(!window.SakugaFX&&!document.querySelector('[data-fx].is-in'))document.documentElement.classList.remove('fx-armed')},3500)",
          }}
        />
        {children}
        {/* button.js defines the VFX core; toast.js carries a duplicate core and
            is lazy-loaded by ToastHost on first copy. */}
        <Script src="/sakuga-vfx/button.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
