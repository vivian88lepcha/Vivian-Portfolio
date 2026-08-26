"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";
import { ENTER, HOVER, RELEASE, SHIFT, type DeskMode } from "./deskConfig";
import { useIsDesktop } from "@/lib/useIsDesktop";

export interface CardPlacement {
  x: string;
  y: string;
  rotate: number;
  hidden?: boolean;
}

/**
 * A widget card on the desk — same motion contract as `DeskObject`, but it
 * wraps live markup instead of a photograph, so it stays nearer upright and
 * never scales on hover (scaling readable text looks broken).
 *
 * Below `lg` the scene cannot scatter, so cards drop out of absolute placement
 * and flow as a normal column.
 */
function DeskCard({
  modes,
  mode,
  z,
  label,
  children,
}: {
  modes: Record<DeskMode, CardPlacement>;
  mode: DeskMode;
  z: number;
  label: string;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const canDrag = useIsDesktop();
  const [entered, setEntered] = useState(false);

  const placement = modes[mode];

  return (
    <motion.div
      role="group"
      aria-label={label}
      data-desk-object=""
      className="static mx-auto w-fit max-w-full lg:absolute"
      style={{ zIndex: z }}
      initial={reduceMotion ? false : { opacity: 0, rotate: 0 }}
      animate={{
        opacity: placement.hidden ? 0 : 1,
        rotate: placement.rotate,
        left: placement.x,
        top: placement.y,
      }}
      transition={reduceMotion ? { duration: 0 } : entered ? SHIFT : ENTER}
      onAnimationComplete={() => setEntered(true)}
      drag={canDrag && !placement.hidden}
      dragSnapToOrigin
      dragMomentum={false}
      dragTransition={RELEASE}
      whileTap={{ cursor: "grabbing" }}
      whileHover={
        reduceMotion || !canDrag
          ? undefined
          : { rotate: 0, transition: HOVER }
      }
    >
      <div className={canDrag ? "cursor-grab active:cursor-grabbing" : ""}>
        {children}
      </div>
    </motion.div>
  );
}

export { DeskCard };
