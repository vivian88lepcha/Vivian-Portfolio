/**
 * Desk layout and motion, ported from the reference site's serialised Framer
 * props (jackiehu.design).
 *
 * The physics there is unambiguous: 65 of its 67 transitions are springs, and
 * three configs cover almost everything.
 */

/** Desk-object entrance. The rotation IS the entrance — objects twist into place. */
export const ENTER = {
  type: "spring",
  bounce: 0.2,
  delay: 0.2,
  duration: 0.5,
} as const;

/** Mode switches and layout moves. */
export const SHIFT = {
  type: "spring",
  bounce: 0.2,
  delay: 0,
  duration: 0.4,
} as const;

/** Every hover on the reference uses exactly this. */
export const HOVER = {
  type: "spring",
  bounce: 0.25,
  delay: 0,
  duration: 0.45,
} as const;

/** Release after a drag: springs back to origin, no momentum. */
export const RELEASE = {
  type: "inertia",
  bounceStiffness: 400,
  bounceDamping: 30,
} as const;

export type DeskMode = "chaos" | "clean" | "notebook";

export interface DeskSlot {
  /** Matches the order of `hero.deskObjects` in Sanity. */
  key: string;
  label: string;
  /** Rendered width in px at the desktop breakpoint. */
  width: number;
  /** Stacking order. No z-index games on hover — DOM order decides, as in the reference. */
  z: number;
  /** Absolute angle the object straightens to on hover. */
  hoverRotate: number;
  /** Position + resting angle per mode. Percentages are of the scene box. */
  modes: Record<DeskMode, { x: string; y: string; rotate: number; hidden?: boolean }>;
}

/**
 * Eight slots, consumed in the order the images appear in `hero.deskObjects`.
 *
 * Angles are deliberately wide — the reference rests objects at -47°, -26°,
 * +25°, +40°. Timid tilts read as a grid of cards, not a desk.
 */
export const DESK_SLOTS: DeskSlot[] = [
  {
    key: "stain",
    label: "Stain",
    width: 210,
    z: 1,
    hoverRotate: 3,
    modes: {
      chaos: { x: "20%", y: "80%", rotate: -47 },
      clean: { x: "18%", y: "84%", rotate: -20 },
      notebook: { x: "20%", y: "80%", rotate: -47 },
    },
  },
  {
    key: "notebook",
    label: "Notebook",
    width: 290,
    z: 2,
    hoverRotate: -20,
    modes: {
      chaos: { x: "-8%", y: "20%", rotate: -26 },
      clean: { x: "-6%", y: "18%", rotate: 2 },
      notebook: { x: "32%", y: "14%", rotate: -4 },
    },
  },
  {
    key: "keyboard",
    label: "Keyboard",
    width: 300,
    z: 3,
    hoverRotate: 0,
    modes: {
      chaos: { x: "4%", y: "80%", rotate: 13 },
      clean: { x: "6%", y: "82%", rotate: 0 },
      notebook: { x: "4%", y: "80%", rotate: 13, hidden: true },
    },
  },
  {
    key: "coffee",
    label: "Coffee",
    width: 185,
    z: 4,
    hoverRotate: -15,
    modes: {
      chaos: { x: "72%", y: "74%", rotate: -14 },
      clean: { x: "76%", y: "78%", rotate: -33 },
      notebook: { x: "72%", y: "74%", rotate: -14 },
    },
  },
  {
    key: "cable",
    label: "Cable",
    width: 175,
    z: 3,
    hoverRotate: 0,
    modes: {
      chaos: { x: "87%", y: "5%", rotate: 25 },
      clean: { x: "89%", y: "3%", rotate: 0 },
      notebook: { x: "87%", y: "5%", rotate: 25, hidden: true },
    },
  },
  {
    key: "plant",
    label: "Plant",
    width: 160,
    z: 4,
    hoverRotate: 0,
    modes: {
      chaos: { x: "2%", y: "2%", rotate: -16 },
      clean: { x: "3%", y: "1%", rotate: 0 },
      notebook: { x: "2%", y: "2%", rotate: -16 },
    },
  },
  {
    key: "cards",
    label: "Cards",
    width: 170,
    z: 2,
    hoverRotate: 0,
    modes: {
      chaos: { x: "56%", y: "86%", rotate: 40 },
      clean: { x: "58%", y: "88%", rotate: 0 },
      notebook: { x: "56%", y: "86%", rotate: 40, hidden: true },
    },
  },
  {
    key: "glasses",
    label: "Glasses",
    width: 150,
    z: 5,
    hoverRotate: 0,
    modes: {
      chaos: { x: "87%", y: "46%", rotate: -26 },
      clean: { x: "88%", y: "44%", rotate: 0 },
      notebook: { x: "87%", y: "46%", rotate: -26 },
    },
  },
];
