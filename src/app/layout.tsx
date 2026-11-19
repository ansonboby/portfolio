import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const OG_ALT =
  "I build things that have to be defensible — a manga impact frame from Anson Boby's portfolio";

export const metadata: Metadata = {
  metadataBase: new URL("https://ansonboby.vercel.app"),
  title: "Anson Boby — AI systems, on-device ML, native tooling",
  description:
    "B.Tech CSE student in Kerala. I build AI systems, on-device ML, and native Linux tooling. PYRO-0G, PlateWise, twila, and more.",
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
        {children}
        {/* The first script sets window.SakugaFX; the second reuses it — one canvas, one loop. */}
        <Script src="/sakuga-vfx/button.js" strategy="afterInteractive" />
        <Script src="/sakuga-vfx/toast.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
