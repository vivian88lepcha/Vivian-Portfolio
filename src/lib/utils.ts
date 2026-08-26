import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Fractional years between `date` and now.
 *
 * Lives outside any component on purpose: reading the clock is impure, and the
 * only caller is an async server component whose output is baked at render and
 * refreshed by the route's revalidate window.
 */
export function yearsSince(date: string): number {
  const MS_PER_YEAR = 31_557_600_000;
  return (Date.now() - new Date(date).getTime()) / MS_PER_YEAR;
}
