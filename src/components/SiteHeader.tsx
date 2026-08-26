import Link from "next/link";
import { fallbackNavItems, fallbackSiteSettings } from "@/lib/data/fallbacks";
import { getSiteSettings } from "@/lib/sanity/fetch";

/**
 * Desktop nav: name on the left, section anchors on the right.
 *
 * The original kept its nav inline inside Hero, but the desk collage has no
 * room for it. `MobileNav` (a fixed bottom bar) covers everything below `lg`,
 * so this is desktop-only to avoid two navs stacking on tablet/mobile.
 */
async function SiteHeader() {
  const settings = (await getSiteSettings().catch(() => null)) ?? fallbackSiteSettings;
  const navItems = settings.navigation?.length ? settings.navigation : fallbackNavItems;
  const name = fallbackSiteSettings.siteTitle;

  return (
    <header className="sticky top-0 z-50 hidden border-b border-[var(--rule)] bg-[var(--paper)]/85 backdrop-blur-md lg:block">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 lg:px-12">
        <Link
          href="/"
          className="font-display text-xl text-[var(--ink)] transition-colors hover:text-[var(--accent-strong)]"
        >
          {name}
        </Link>

        <nav aria-label="Sections">
          <ul className="flex items-center gap-5">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href.startsWith("#") ? `/${item.href}` : item.href}
                  className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--graphite)] transition-colors hover:text-[var(--accent-strong)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export { SiteHeader };
