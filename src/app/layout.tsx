import type { Metadata } from "next";
import { Instrument_Serif, Sora } from "next/font/google";
import { MobileNav } from "@/components/MobileNav";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const sora = Sora({
  variable: "--font-body",
  subsets: ["latin"],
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
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${instrumentSerif.variable} ${sora.variable} antialiased min-h-screen bg-background text-foreground`}
      >
        {children}
        <MobileNav />
      </body>
    </html>
  );
}
