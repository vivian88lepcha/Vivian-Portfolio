---
name: portfolio-design
description: Create frontend components matching the Vivian Portfolio design system. Use when building UI components, pages, sections, or design elements for this project.
---

# Portfolio Frontend Design Guidelines

When generating frontend code for this portfolio, follow these specifications exactly.

## Design Philosophy

Two zones, one palette:

- **The hero** is a playful, full-bleed, interactive desk collage — photographed
  objects and a couple of widget cards scattered and rotated around a
  handwritten signature, modeled on jackiehu.design's actual motion (not just
  its colors).
- **Everything below the hero** is a structured editorial page — big serif
  headings, ghost numerals, hairline rules, alternating paper/wash bands —
  restored from the project's original design and re-skinned onto warm-paper
  tokens. This is a wide, section-formula layout (`max-w-7xl`), not a narrow
  single column.

**Light-only.** There is no dark mode. Never add `dark:` variants.

## Color Usage

```
Page background:     var(--paper)         #FCF7F2
Alternating band:     var(--wash)          #F4EDE5
Primary text:         var(--ink)           #47443F   9.5:1 on paper
Body / meta text:     var(--graphite)      #69645E   6.0:1 on paper
Hairlines:            var(--rule)          #E7E6DE
Coral — FILLS:        var(--accent)        #F76240   dots, bar fills, rails, gradient rules
Coral — TEXT:         var(--accent-strong) #C4441F   4.6:1 on paper
```

**`--accent` is 2.9:1 on paper and fails as text at any size.** If coral is the
`color` of something readable (eyebrow numbers, hover states, links), it must
be `--accent-strong`. If it is a dot, a fill, a timeline rail, or a rule, use
`--accent`.

`.text-gradient-primary` (the second line of every two-line section heading)
runs `--accent-strong` → `--ink` at 135deg — there is only one accent color, so
don't reach for a second brand hue here.

## Typography Rules

Four faces:

```
Instrument Serif   --font-display   section headings, company/project names, email CTA
Manrope             --font-body      body copy, nav, labels, everything structural
IBM Plex Mono        --font-mono      eyebrow numbers, the Readout card
Caveat               --font-script    hero signature only — one use
```

The section type ladder (reuse these exact classes, don't invent new sizes):

```
Eyebrow number    font-mono text-sm text-[var(--accent-strong)]
H2 (×2, stacked)  font-display text-5xl lg:text-7xl text-[var(--ink)]
                  — second line wrapped in <span className="text-gradient-primary">
Body / intro      text-base / text-lg leading-relaxed
Labels            text-xs uppercase tracking-[0.2em]–[0.3em] text-[var(--graphite)]
Ghost numeral     font-display text-[16rem] text-[var(--ink)]/[0.05]
```

## Layout Rules — the section formula

Every section below the hero follows this shell. Copy it; don't invent a new
one:

```tsx
<section id="..." className="relative overflow-hidden bg-[var(--paper)|var(--wash)] py-16 lg:py-24">
  <div className="pointer-events-none absolute [right-0 top-1/4 | -left-20 top-1/3] hidden select-none font-display text-[16rem] font-normal leading-none text-[var(--ink)]/[0.05] lg:block">
    01
  </div>
  <Reveal bare className="group mx-auto max-w-7xl px-6 lg:px-12">
    <div className="mb-16 opacity-0 group-data-[reveal=shown]:animate-fade-up" style={{ animationFillMode: "both" }}>
      {/* eyebrow + rule, then the two-line heading */}
    </div>
    {/* section content, each block using the same opacity-0 group-data-[reveal=shown]:animate-fade-up
        pattern with a staggered inline animationDelay */}
  </Reveal>
</section>
```

- Sections alternate `bg-[var(--paper)]` / `bg-[var(--wash)]`
- Ghost numerals sit at **5% ink opacity**, alternating left/right, `hidden lg:block`
- Wrap content in `<Reveal bare className="group ...">`, not a raw IntersectionObserver
- The hero's desk scene is the one exception to all of this — it's full-bleed and not part of the column/section-formula system

## Shared components — reuse before writing new ones

| Component | Use |
|---|---|
| `Reveal` | Scroll-in fade. Pass `bare` when children drive their own staggered animation via `group-data-[reveal=shown]:animate-fade-up` (the normal case for sections) |
| `Readout` | Terminal-style profile card in the hero. Live clock via `useSyncExternalStore` |
| `SkillBar` | One proficiency bar with its own `IntersectionObserver`, used inside Skills |
| `DeskScene` / `DeskObject` / `DeskCard` | The hero collage — see below |

Do not write another IntersectionObserver for scroll reveals — wrap content in `<Reveal bare>`.

## The desk scene (`src/components/desk/`)

The hero's photographed objects (keyboard, coffee cup, notebook, cable, plant,
index cards, glasses, coffee stain) come from `hero.deskObjects` in Sanity,
mapped in order to `DESK_SLOTS` in `deskConfig.ts`. Two widget cards
(`TenureCard`, `StickyNote`) join them, built from real CMS data — years of
tenure, current role, availability. **Never invent telemetry**: no fake deploy
numbers, build IDs, CI status, or progress percentages.

Motion is ported from the reference site's actual measured Framer props, not
guessed:

```
ENTER    { type: "spring", bounce: 0.2, delay: 0.2, duration: 0.5 }   — the rotation IS the entrance
SHIFT    { type: "spring", bounce: 0.2, delay: 0,   duration: 0.4 }   — mode switches
HOVER    { type: "spring", bounce: 0.25, delay: 0,  duration: 0.45 }  — straightens to an absolute angle
RELEASE  { type: "inertia", bounceStiffness: 400, bounceDamping: 30 } — drag snaps back, no momentum
```

Extend these configs in `deskConfig.ts` rather than inventing new timing values.

**Photographed objects need the blend applied correctly**: `brightness(1.06)`
+ `mix-blend-mode: multiply` on the *outermost positioned element* (not the
`<img>` — a descendant blend composites against nothing once the parent has
its own stacking context from `transform`/`z-index`, leaving a visible white
box). The scene container needs an explicit `bg-[var(--paper)]` for the blend
to land on.

Drag and the mode-switch controls are `useIsDesktop()`-gated (`lg` and up) —
on touch, drag would fight page scrolling.

## Data Rules

Sections are **async server components**:

```tsx
export async function MySection() {
  const result = await getThings().catch(() => []);
  const things = result?.length ? result : fallbackThings;
  // …
}
```

- `await` helpers from `@/lib/sanity/fetch`
- Fall back to `@/lib/data/fallbacks` only when a fetch returns nothing
- Fallbacks mirror the live dataset — regenerate from Sanity, never hand-edit
- Trim CMS strings on render (`tech.trim()`, `skill.name.trim()`); several fields carry stray whitespace
- Pages reading the CMS need `export const revalidate = 3600`
- `"use client"` belongs on interactive leaves only (`Reveal`, `Readout`, `SkillBar`, everything in `src/components/desk/`)

## Tailwind v4: custom classes used with variants must be `@utility`

If a hand-rolled CSS class will ever be combined with a variant prefix
(`group-data-[...]:your-class`, `hover:your-class`), declare it with
`@utility your-class { ... }` in `globals.css`, **not** a plain
`.your-class { ... }` rule. Tailwind's JIT scanner only knows how to compose
variants with classes it recognizes as utilities — a bare class works fine on
its own but silently produces zero CSS when a variant is prefixed onto it.
`animate-fade-up` / `animate-fade-in` are declared this way for exactly this
reason (they're used as `group-data-[reveal=shown]:animate-fade-up`
throughout every section) — don't revert them to plain classes.

## Component Creation Checklist

1. Server component unless it genuinely needs state, effects or events
2. `cn()` from `@/lib/utils` for class merging
3. `data-slot` attribute for styling hooks
4. Colors via the tokens above — never a raw hex
5. Semantic elements (`section`, `nav`, `article`, `header`, `footer`)
6. `aria-label` on icon-only controls; `sr-only` text where meaning is visual
7. Responsive from 375px up; nothing may push `scrollWidth` past the viewport
8. Never override the global `prefers-reduced-motion` block in `globals.css`
