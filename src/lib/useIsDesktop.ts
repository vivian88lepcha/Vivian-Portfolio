"use client";

import { useCallback, useSyncExternalStore } from "react";

const QUERY = "(min-width: 1024px)";

/**
 * True once the viewport is wide enough for the desk to scatter.
 *
 * Read through `useSyncExternalStore` so the server snapshot is always `false`:
 * that keeps hydration stable and means touch devices never get drag handlers
 * competing with page scrolling.
 */
export function useIsDesktop(): boolean {
  const subscribe = useCallback((onChange: () => void) => {
    if (typeof window === "undefined" || !window.matchMedia) return () => {};

    const mql = window.matchMedia(QUERY);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
