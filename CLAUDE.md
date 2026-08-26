# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run lint     # Run ESLint
npm run start    # Start production server
```

## Architecture

This is a Next.js 16 portfolio website with Sanity CMS integration using the App Router.

### Directory Structure

- `src/app/` - Next.js App Router pages
  - `page.tsx` - Homepage with section components (Hero, Skills, Experience, Projects, Contact)
  - `studio/[[...tool]]/` - Embedded Sanity Studio at `/studio`
  - `projects/` - Projects listing page
- `src/components/sections/` - Page section components that fetch from Sanity
- `src/components/` - Shared chrome (SiteHeader, MobileNav) and primitives (Reveal, Readout, SkillBar)
- `src/components/desk/` - The hero's interactive desk scene (see Design System below)
- `src/components/ui/` - Reusable UI components (button, card, badge) - currently unused
- `src/lib/sanity/` - Sanity data fetching layer (client, queries, fetch functions, types)
- `src/lib/data/fallbacks.ts` - Fallback content mirrored from the live dataset
- `src/sanity/` - Sanity configuration
  - `schemas/` - Custom portfolio schema types (project, blog, experience, hero, skillCategory, contact, siteSettings)
  - `schemaTypes/` - Default Sanity blog types (post, author, category)
  - `structure.ts` - Custom Sanity Studio structure with singletons

### Sanity CMS Integration

- **Sanity Studio**: Embedded at `/studio` route
- **Singletons**: hero, contact, siteSettings (fetched as single documents)
- **Note**: the dataset holds two `siteSettings` documents. `getSiteSettings()` merges them field-by-field, singleton first. Delete the duplicate in Studio and the query can go back to `[0]`.
- **Collections**: project, blog, experience, skillCategory (fetched as arrays)
- **`hero.deskObjects`**: an array of images (mechanical keyboard, coffee cup, notebook, cable, plant, index cards, glasses, coffee stain) scattered behind the hero signature. Generated via Sanity AI, isolated on white so `mix-blend-mode: multiply` drops the background out against the paper ground. This field only exists in the **legacy/MCP-managed** schema record, not yet in the Studio-deployed one — run `npx sanity deploy` once to publish it to the hosted Studio if editors need to manage it there.
- **GROQ Queries**: Defined in `src/lib/sanity/queries.ts`
- **Data Fetching**: Helper functions in `src/lib/sanity/fetch.ts`
- **Image URLs**: Use `urlFor()` from `src/lib/sanity/client.ts`

### Key Patterns

- Path alias `@/*` maps to `./src/*`
- Fonts: Instrument Serif (display headings), Manrope (body), IBM Plex Mono (labels/data), Caveat (hero signature only) via next/font
- Styling: Tailwind CSS v4, light-only - there is no dark mode
- Pages are server-rendered and revalidate hourly (`export const revalidate = 3600`)
- Section components are **async server components** that `await` the helpers in `@/lib/sanity/fetch` and fall back to `@/lib/data/fallbacks` when a fetch returns nothing. Fallback data mirrors the live dataset — regenerate it from Sanity rather than hand-editing, or the site ships stale content
- UI components use class-variance-authority for variants

## Design System

The site has two distinct zones: an interactive **desk hero** (playful, full-bleed, physical) and a restored **editorial page** beneath it (structured, warm-paper, Instrument Serif headings). Both share the same warm-paper color tokens.

### Color Palette (Warm Paper)

The site is **light-only**. There is no dark mode, and `dark:` is pinned to a
class that is never applied.

```
--paper          #FCF7F2   page background
--wash           #F4EDE5   raised surface, alternating section band
--ink            #47443F   headings, primary text   (9.5:1 on paper)
--graphite       #69645E   body copy, meta          (6.0:1 on paper)
--rule           #E7E6DE   hairlines, borders
--accent         #F76240   coral — FILLS ONLY
--accent-strong  #C4441F   coral for TEXT           (4.6:1 on paper)
```

**`--accent` measures 2.9:1 on paper and fails as text at any size.** Use it for
dots, bar fills, underlines, timeline rails and gradient rules; use `--accent-strong`
whenever coral is the `color` of actual text (eyebrow numbers, hover states, links).

`.text-gradient-primary` (used on the second line of every two-line section
heading) runs `--accent-strong` → `--ink`, not `--accent` → a second brand
color — the palette only has one accent, and this keeps both ends legible on
cream.

shadcn aliases (`--background`, `--foreground`, `--primary`, `--muted`, …) map
onto these tokens so the unused primitives in `src/components/ui/` keep working.

### Typography

- **Instrument Serif** — `--font-display`. Section headings (`font-display text-5xl lg:text-7xl`), company/project names, the email CTA. High-contrast serif, restored from the original design.
- **Manrope** — `--font-body`. Everything structural: body copy, nav, labels.
- **IBM Plex Mono** — `--font-mono`. Eyebrow numbers (`01`–`04`), the Readout card, tech chips where used.
- **Caveat** — `--font-script`. The hero signature only (`.type-script`). One use.

The section type ladder (restored from the original, not the intermediate quiet-design scale): eyebrow `font-mono text-sm`, H2 `font-display text-5xl lg:text-7xl`, body `text-base`/`text-lg`, labels `text-xs uppercase tracking-[0.3em]`. Reuse these exact classes rather than inventing new sizes.

### Layout

**Hero**: a full-bleed interactive desk scene (see below), not part of the
`.column`/section-formula system.

**Every section below the hero** follows one repeating shell, lifted from the
original design and re-skinned onto paper tokens — copy this pattern rather
than inventing a new one:

```tsx
<section id="..." className="relative overflow-hidden bg-[var(--paper)|var(--wash)] py-16 lg:py-24">
  {/* optional: bg-gradient-to-b from-[var(--paper)] via-transparent to-[var(--paper)] opacity-50 */}
  <div className="pointer-events-none absolute [right-0 top-1/4 | -left-20 top-1/3] hidden select-none font-display text-[16rem] font-normal leading-none text-[var(--ink)]/[0.05] lg:block">
    01
  </div>
  <Reveal bare className="group mx-auto max-w-7xl px-6 lg:px-12">
    <div className="mb-16 opacity-0 group-data-[reveal=shown]:animate-fade-up" style={{ animationFillMode: "both" }}>
      <div className="mb-4 flex items-center gap-4">
        <span className="font-mono text-sm text-[var(--accent-strong)]">01</span>
        <div className="h-px w-12 bg-gradient-to-r from-[var(--accent)] to-transparent" />
      </div>
      <h2 className="font-display text-5xl text-[var(--ink)] lg:text-7xl">Skills &amp;</h2>
      <h2 className="font-display text-5xl text-[var(--ink)] lg:text-7xl">
        <span className="text-gradient-primary">Expertise</span>
      </h2>
    </div>
    {/* section content */}
  </Reveal>
</section>
```

Ghost numerals sit at **5% ink opacity** (`text-[var(--ink)]/[0.05]`) — the
original's 1.5% was tuned for a near-black background and is invisible on
cream. Sections alternate `bg-[var(--paper)]` and `bg-[var(--wash)]` (Skills/
Projects on paper, Experience/Contact on wash) the way the original alternated
`bg-background`/`bg-card`.

### Component Patterns

UI components in `src/components/ui/` follow these patterns:
- Use `class-variance-authority` (CVA) for variant definitions
- Use `cn()` utility from `@/lib/utils` for class merging
- Add `data-slot` attributes for styling hooks
- Support `asChild` pattern via Radix Slot for composition

### Shared components

| Component | Use |
|---|---|
| `Reveal` | Scroll-in fade wrapper. Pass `bare` when children drive their own staggered `group-data-[reveal=shown]:animate-fade-up` animations (the section formula above) rather than fading the whole wrapper at once. |
| `Readout` | Terminal-style profile card in the hero. Live clock via `useSyncExternalStore`. |
| `SkillBar` | One proficiency bar with its own `IntersectionObserver`; used inside `Skills.tsx`. |

### The desk scene (`src/components/desk/`)

The hero is a full-bleed collage of photographed desk objects and a couple of
widget cards, scattered and rotated around a handwritten signature — modeled
on jackiehu.design's motion, not just its palette.

| File | Role |
|---|---|
| `deskConfig.ts` | Placement, rotation and motion-timing constants. `DESK_SLOTS` maps `hero.deskObjects` (in order) to fixed positions/angles per mode. |
| `DeskScene` | Renders the objects + cards, owns the Chaos / Tidy / Notebook mode switch. |
| `DeskObject` | One photographed object. Entrance is a rotation (`rotate: 0 → resting angle`) matching the reference's actual Framer timing (`{bounce:0.2, delay:0.2, duration:0.5}`); hover straightens it to an absolute angle (`{bounce:0.25, duration:0.45}`); drag snaps back on release (no momentum). |
| `DeskCard` | Same motion contract as `DeskObject`, for widget cards (`Readout`, `TenureCard`, `StickyNote`) — stays upright, never scales on hover (unlike photographed objects). |
| `DeskCards.tsx` | Card contents: `TenureCard`, `StickyNote`. Pure — no clock reads, no randomness. |

Rules for the desk:
- Every card is built from real CMS data. Never invent telemetry (fake deploy numbers, build IDs, CI status, progress percentages).
- Photographed objects need `brightness(1.06)` + `mix-blend-mode: multiply` applied to the **outermost positioned element** (not the `<img>` — that element already creates its own stacking context via `transform`/`z-index`, so a blend on a descendant composites against nothing and leaves a visible box). The scene container needs an explicit `bg-[var(--paper)]` fill for the blend to land on.
- Drag and the mode-switch controls are gated to `lg` and up via `useIsDesktop()`; on touch, drag would fight page scrolling.
- Objects/cards start at `opacity: 0` for their entrance, so the `<noscript>` block in `layout.tsx` must keep unhiding `[data-desk-object]`.
- Placement is percentage-based per mode (`chaos` / `clean` / `notebook`), passed as inline `left`/`top` since Tailwind can't express arbitrary per-object percentages.

### Motion

`motion` (Framer Motion's successor) drives the desk — entrance, hover, drag,
and mode switching all use the two spring configs measured from the reference
site's own serialized props (see `deskConfig.ts`: `ENTER`, `SHIFT`, `HOVER`,
`RELEASE`). Don't invent new easing values here; extend the existing configs.

Below the hero, `animate-fade-up` / `animate-fade-in` with inline
`animationDelay` (not the old `.delay-*` classes) drive the section formula's
staggered reveals, gated by `Reveal`'s `data-reveal` attribute via the
`group-data-[reveal=shown]:` variant.

**Tailwind v4 note**: `animate-fade-up` and `animate-fade-in` are declared via
`@utility` in `globals.css`, not as plain CSS classes. This is required —
Tailwind's JIT can only compose a variant like `group-data-[reveal=shown]:`
with a class it recognizes as a utility. A bare `.animate-fade-up { }` block
compiles fine on its own but silently produces no CSS at all when combined
with a variant prefix. If you add a new keyframe-driven class that needs to be
used with `group-data-[...]:` or similar, declare it with `@utility`, not a
plain selector.

`globals.css` carries a global `prefers-reduced-motion` block — respect it, do
not override it. `DeskObject`/`DeskCard` additionally check `useReducedMotion()`
to skip the entrance and disable drag momentum.

### `/projects` page

Aligned to the same section formula as the homepage (Instrument Serif title,
eyebrow rule, ghost numerals per card) rather than the original's off-system
`font-extralight` treatment.
