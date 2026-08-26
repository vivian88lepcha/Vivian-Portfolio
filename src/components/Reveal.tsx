"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Fades its children up once they scroll into view.
 *
 * Replaces the four near-identical IntersectionObservers each section used to
 * declare. State lives in a `data-reveal` attribute rather than React state:
 * the effect only writes to the DOM, so there are no cascading renders and no
 * hydration mismatch. Children are always in the DOM, and the `<noscript>` rule
 * in globals.css reveals everything when JavaScript never runs.
 */
function Reveal({
  className,
  delay = 0,
  bare = false,
  children,
  ...props
}: React.ComponentProps<"div"> & { delay?: number; bare?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      node.dataset.reveal = "shown";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-slot="reveal"
      data-reveal="pending"
      // `bare` carries only the data attribute, so children can drive their own
      // staggered animations off `group-data-[reveal=shown]` without the
      // wrapper fading them a second time.
      className={cn(!bare && "reveal", className)}
      style={bare ? undefined : { transitionDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </div>
  );
}

export { Reveal };
