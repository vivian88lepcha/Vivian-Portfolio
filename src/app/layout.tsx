import type { Metadata } from "next";
import { Caveat, IBM_Plex_Mono, Instrument_Serif, Manrope } from "next/font/google";
import { MobileNav } from "@/components/MobileNav";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// Section headings, company names, and other display type — restored from
// the original design.
const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// The hero opens with a handwritten signature rather than a typeset name.
const caveat = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vivian Lepcha | Lead Digital Engineer",
  description:
    "Lead Digital Engineer specializing in React, PWA Kit, and microfrontend architecture. Building exceptional digital experiences for global e-commerce platforms.",
  keywords: [
    "Frontend Developer",
    "React",
    "TypeScript",
    "SFCC",
    "E-Commerce",
    "Copenhagen",
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${manrope.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable} ${caveat.variable} min-h-screen bg-[var(--paper)] text-[var(--ink)] antialiased`}
      >
        {/* Two things start hidden and are revealed by JS: Reveal waits on an
            IntersectionObserver, and the desk objects wait on their Motion
            entrance. Neither runs without JS, so unhide both up front. */}
        <noscript>
          <style>{`.reveal[data-reveal="pending"]{opacity:1;transform:none}
[data-desk-object]{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <SiteHeader />
        {children}
        <MobileNav />
      </body>
    </html>
  );
}
