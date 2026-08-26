import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { fallbackContact, fallbackHero, fallbackSiteSettings } from "@/lib/data/fallbacks";
import { getContact, getHero, getSiteSettings } from "@/lib/sanity/fetch";
import type { SocialPlatform } from "@/lib/sanity/types";

const platformIcons: Record<SocialPlatform, ReactNode> = {
  github: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  linkedin: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  ),
  twitter: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  instagram: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  youtube: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
    </svg>
  ),
  dribbble: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 0c-6.628 0-12 5.373-12 12s5.372 12 12 12 12-5.373 12-12-5.372-12-12-12zm9.885 11.441c-2.575-.422-4.943-.445-7.103-.073-.244-.563-.497-1.125-.767-1.68 2.31-1 4.165-2.358 5.548-4.082 1.35 1.594 2.197 3.619 2.322 5.835zm-3.842-7.282c-1.205 1.554-2.868 2.783-4.986 3.68-1.016-1.861-2.178-3.676-3.488-5.438.779-.197 1.591-.314 2.431-.314 2.275 0 4.368.779 6.043 2.072zm-10.516-.993c1.331 1.742 2.511 3.538 3.537 5.381-2.43.715-5.331 1.082-8.684 1.105.692-2.835 2.601-5.193 5.147-6.486zm-5.44 8.834l.013-.256c3.849-.005 7.169-.448 9.95-1.322.233.475.456.952.67 1.432-3.38 1.057-6.165 3.222-8.337 6.48-1.432-1.719-2.296-3.927-2.296-6.334zm3.829 7.81c1.969-3.088 4.482-5.098 7.598-6.027.928 2.42 1.609 4.91 2.043 7.46-3.349 1.291-6.953.666-9.641-1.433zm11.586.43c-.438-2.353-1.08-4.653-1.92-6.897 1.876-.265 3.94-.196 6.199.196-.437 2.786-2.028 5.192-4.279 6.701z" />
    </svg>
  ),
};

const platformNames: Record<SocialPlatform, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  twitter: "X / Twitter",
  instagram: "Instagram",
  youtube: "YouTube",
  dribbble: "Dribbble",
};

export async function Contact() {
  const [contactResult, heroResult, settingsResult] = await Promise.all([
    getContact().catch(() => null),
    getHero().catch(() => null),
    getSiteSettings().catch(() => null),
  ]);

  const contact = contactResult ?? fallbackContact;
  const heroName = heroResult?.name ?? fallbackHero.name;
  const footerText = settingsResult?.footerText ?? fallbackSiteSettings.footerText;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[var(--wash)] py-16 lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--paper)] via-transparent to-transparent opacity-50" />

      <div className="pointer-events-none absolute -right-20 top-1/4 hidden select-none font-display text-[16rem] font-normal leading-none text-[var(--ink)]/[0.05] lg:block">
        04
      </div>

      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[600px] w-[600px] rounded-full bg-[var(--accent)]/[0.06] blur-3xl" />
      </div>

      <Reveal bare className="group relative mx-auto max-w-7xl px-6 lg:px-12">
        <div
          className="mb-16 opacity-0 group-data-[reveal=shown]:animate-fade-up"
          style={{ animationFillMode: "both" }}
        >
          <div className="mb-4 flex items-center gap-4">
            <span className="font-mono text-sm text-[var(--accent-strong)]">04</span>
            <div className="h-px w-12 bg-gradient-to-r from-[var(--accent)] to-transparent" />
          </div>
          <h2 className="font-display text-5xl text-[var(--ink)] lg:text-7xl">
            Let&apos;s Work
          </h2>
          <h2 className="font-display text-5xl text-[var(--ink)] lg:text-7xl">
            <span className="text-gradient-primary">Together</span>
          </h2>
        </div>

        <div className="grid gap-16 lg:grid-cols-2">
          <div
            className="opacity-0 group-data-[reveal=shown]:animate-fade-up"
            style={{ animationFillMode: "both", animationDelay: "200ms" }}
          >
            <p className="max-w-lg text-lg leading-relaxed text-[var(--graphite)] lg:text-xl">
              {contact.introText ?? fallbackContact.introText}
            </p>

            <div className="mt-10">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--graphite)]">
                Get in touch
              </p>
              <Link
                href={`mailto:${contact.email}`}
                className="group/email relative inline-flex items-center gap-4"
              >
                <span className="font-display text-2xl text-[var(--ink)] transition-colors group-hover/email:text-[var(--accent-strong)] lg:text-4xl">
                  {contact.email}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--paper)] transition-all duration-300 group-hover/email:border-[var(--accent)] group-hover/email:bg-[var(--accent)]">
                  <svg
                    className="h-5 w-5 text-[var(--ink)] transition-all duration-300 group-hover/email:-translate-y-1 group-hover/email:translate-x-1 group-hover/email:text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </div>
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-4 border-t border-[var(--rule)] pt-8">
              <div className="relative">
                <div
                  className={`h-3 w-3 rounded-full ${
                    contact.availabilityStatus?.available ? "bg-[var(--accent)]" : "bg-[var(--graphite)]"
                  }`}
                />
                {contact.availabilityStatus?.available && (
                  <div className="absolute inset-0 h-3 w-3 animate-ping rounded-full bg-[var(--accent)]/50" />
                )}
              </div>
              <div>
                <p className="text-sm text-[var(--ink)]">
                  {contact.availabilityStatus?.message ?? fallbackContact.availabilityStatus?.message}
                </p>
                <p className="text-xs text-[var(--graphite)]">
                  {contact.availabilityStatus?.responseTime ?? fallbackContact.availabilityStatus?.responseTime}
                </p>
              </div>
            </div>
          </div>

          <div
            className="space-y-12 opacity-0 group-data-[reveal=shown]:animate-fade-up"
            style={{ animationFillMode: "both", animationDelay: "400ms" }}
          >
            {contact.socialLinks?.length ? (
              <div>
                <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-[var(--graphite)]">
                  Connect
                </h3>
                <div className="space-y-4">
                  {contact.socialLinks.map((link) => (
                    <Link
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link flex items-center gap-4 text-[var(--ink)] transition-all duration-300 hover:text-[var(--accent-strong)]"
                    >
                      <span className="flex h-12 w-12 items-center justify-center border border-[var(--rule)] bg-[var(--paper)] transition-all duration-300 group-hover/link:border-[var(--accent)]/50 group-hover/link:bg-[var(--accent)]/5">
                        {platformIcons[link.platform]}
                      </span>
                      <span className="text-base">{platformNames[link.platform]}</span>
                      <svg
                        className="ml-auto h-4 w-4 text-[var(--graphite)] opacity-0 transition-all duration-300 group-hover/link:translate-x-1 group-hover/link:opacity-100"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            <div>
              <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-[var(--graphite)]">
                Location
              </h3>
              <div className="flex items-center gap-3">
                <svg className="h-5 w-5 text-[var(--accent-strong)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="text-base text-[var(--ink)]">
                    {contact.location?.city && contact.location?.country
                      ? `${contact.location.city}, ${contact.location.country}`
                      : "Copenhagen, Denmark"}
                  </p>
                  <p className="text-xs text-[var(--graphite)]">
                    {contact.location?.timezone ?? "CET (Central European Time)"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-[var(--rule)] pt-12 opacity-0 group-data-[reveal=shown]:animate-fade-up lg:flex-row"
          style={{ animationFillMode: "both", animationDelay: "600ms" }}
        >
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span className="font-display text-lg text-[var(--ink)]">{heroName}</span>
          </div>
          <p className="text-center text-xs text-[var(--graphite)] lg:text-right">
            {footerText ?? "Designed & built with care."}{" "}
            <span className="text-[var(--ink)]/50">{new Date().getFullYear()}</span>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
