---
paths: src/components/**/*.tsx, src/app/**/*.tsx
---

# Frontend Component Rules

## File Structure

- UI primitives go in `src/components/ui/`
- Page sections go in `src/components/sections/`
- Layout components and shared building blocks go in `src/components/`
- Fallback content goes in `src/lib/data/fallbacks.ts`
- Pages go in `src/app/`

## Required Imports

```tsx
import { cn } from "@/lib/utils";  // Always use for className merging
```

## Component Template

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";

function ComponentName({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="component-name"
      className={cn("base-classes", className)}
      {...props}
    />
  );
}

export { ComponentName };
```

## Styling Requirements

1. Use Tailwind CSS classes only - no CSS modules or styled-components for new components
2. Use CSS custom properties for colors: `var(--ink)`, `var(--graphite)`, `var(--rule)`, `var(--paper)`, `var(--wash)`
3. The site is light-only. Never add `dark:` variants
4. Coral has two tokens: `var(--accent)` for fills (dots, bar fills, rules) and `var(--accent-strong)` for anything that is text. `--accent` is 2.9:1 on paper and fails as text
5. Every section below the hero follows the repeating shell in `CLAUDE.md` (`bg-[var(--paper)]`/`bg-[var(--wash)]` band + ghost numeral + eyebrow/rule + two-line `font-display text-5xl lg:text-7xl` heading, second line `.text-gradient-primary`, wrapped in `max-w-7xl px-6 lg:px-12`). Copy that pattern rather than inventing a new one; the hero's desk scene is the one exception and does not follow it
6. Use responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`

## Animation Guidelines

- Hero centre block: `animate-fade-up` / `animate-fade-in`, staggered with `delay-100`–`delay-1000` classes
- Section body content: `opacity-0 group-data-[reveal=shown]:animate-fade-up`, staggered with inline `style={{ animationDelay: "..ms" }}` (not `.delay-*` classes — see the Tailwind v4 note below)
- Everything below the fold: wrap the section's content in `<Reveal bare className="group ...">` rather than writing another IntersectionObserver; `Reveal` writes `data-reveal="pending"|"shown"` on the wrapper, which the `group-data-[reveal=shown]:` variant reads
- Hover effects: `transition-colors duration-300`
- Use cubic-bezier for smooth easing: `cubic-bezier(0.16, 1, 0.3, 1)`
- The desk scene (`src/components/desk/`) uses `motion` with its own spring configs (`deskConfig.ts`) — don't mix in CSS keyframe animation there
- `globals.css` carries a global `prefers-reduced-motion` block. Do not override it

### Tailwind v4: custom classes used with variants must be `@utility`

If you write a hand-rolled CSS class that will ever be combined with a
variant prefix — `group-data-[...]:your-class`, `hover:your-class`, etc. —
declare it with `@utility your-class { ... }` in `globals.css`, not a plain
`.your-class { ... }` rule. Tailwind's JIT scanner can only generate the
combined selector for classes it recognizes as utilities; a bare class
compiles fine standalone but silently produces **no CSS at all** when a
variant is prefixed onto it. `animate-fade-up` and `animate-fade-in` are
declared this way for exactly this reason — do not revert them to plain
classes.

### Tailwind v4: plain custom classes always beat Tailwind utilities of equal specificity

`.type-label`, `.type-script`, `.type-mono`, and the other hand-written
classes in `globals.css` are declared as **unlayered** rules (plain
`.classname { }`, not inside any `@layer` block). Per the CSS cascade-layers
spec, unlayered author styles always win over *any* layered style — and every
Tailwind utility lives inside `@layer utilities`. This means a plain custom
class's properties cannot be overridden by a same-property Tailwind utility
on the same element, no matter which one appears later in the `className`
string or the compiled CSS.

Concretely: `className="type-mono text-[14px]"` will **not** render at 14px —
`.type-mono`'s `font-size: .75rem` silently wins every time. This already
happened once in `Hero.tsx` (the city/timezone line and the description both
tried to override `.type-mono`'s size this way).

**Fix**: don't combine a plain custom class with a Tailwind utility that sets
the same CSS property. Either extend the custom class itself, or — for a
one-off override — skip the custom class and compose the individual
Tailwind utilities directly, e.g. `font-[family-name:var(--font-mono)]
text-[14px] tracking-[0.01em]` instead of `type-mono text-[14px]`.

## Accessibility

- Include `aria-label` on icon-only buttons
- Use semantic HTML elements (`section`, `nav`, `article`, `header`, `footer`)
- Ensure focus states are visible (default ring style is sufficient)
- Add `sr-only` text for screen readers when needed

## Sanity Data Components

Sections are **async server components**. Client-side `useEffect` fetching is no
longer used: it painted stale fallback content before the real data arrived.

1. No `"use client"` directive on sections
2. `await` the helpers from `@/lib/sanity/fetch`, with `.catch(() => null)` (or `[]`)
3. Fall back to `@/lib/data/fallbacks` only when the fetch returns nothing
4. Use types from `@/lib/sanity/types`
5. Keep `"use client"` for interactive leaves only (`Readout`, `SkillBar`, `Reveal`, everything in `src/components/desk/`)
6. Pages that read the CMS need `export const revalidate = 3600` so Studio edits appear without a redeploy

Fallback data mirrors the live dataset. Regenerate it from Sanity rather than
hand-editing it, or the site will ship stale content.

## Performance

- Use `next/image` for all images with proper `width`/`height` or `fill`
- Add `priority` prop to above-the-fold images
- Lazy load below-fold sections if needed
