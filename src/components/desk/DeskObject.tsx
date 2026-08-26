"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ENTER, HOVER, RELEASE, SHIFT, type DeskMode, type DeskSlot } from "./deskConfig";
import { useIsDesktop } from "@/lib/useIsDesktop";

/**
 * One photographic object on the desk.
 *
 * The images are JPEGs on a near-white field, not cut-outs with alpha. A small
 * brightness lift pushes that field to pure white (measured: every generated
 * object needs at most 1.054), and `multiply` then drops white out against the
 * paper while keeping the object's own contact shadow. Measured result on
 * `--paper`: an exact match, no visible box.
 */
function DeskObject({
  slot,
  src,
  mode,
}: {
  slot: DeskSlot;
  src: string;
  mode: DeskMode;
}) {
  const reduceMotion = useReducedMotion();
  const canDrag = useIsDesktop();
  // The entrance carries a 200ms delay; mode switches must not.
  const [entered, setEntered] = useState(false);

  const placement = slot.modes[mode];

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute hidden lg:block"
      style={{
        left: placement.x,
        top: placement.y,
        width: slot.width,
        zIndex: slot.z,
        // The blend has to sit on the outermost element: this div already
        // creates a stacking context (transform + z-index), so a blend on the
        // <img> inside would composite against nothing and leave a white box.
        mixBlendMode: "multiply",
      }}
      // The rotation is the entrance: objects fade in and twist into place
      // together, exactly as the reference does. No stagger, no y-offset.
      initial={reduceMotion ? false : { opacity: 0, rotate: 0 }}
      animate={{
        opacity: placement.hidden ? 0 : 1,
        rotate: placement.rotate,
        left: placement.x,
        top: placement.y,
      }}
      transition={reduceMotion ? { duration: 0 } : entered ? SHIFT : ENTER}
      onAnimationComplete={() => setEntered(true)}
    >
      <motion.div
        className={
          canDrag && !placement.hidden
            ? "pointer-events-auto cursor-grab active:cursor-grabbing"
            : ""
        }
        drag={canDrag && !placement.hidden}
        dragSnapToOrigin
        dragMomentum={false}
        dragTransition={RELEASE}
        whileTap={{ cursor: "grabbing" }}
        // Hover straightens the object toward the reader — an absolute angle,
        // not a delta. This is the reference's signature hover.
        whileHover={
          reduceMotion || !canDrag
            ? undefined
            : { scale: 1.1, rotate: slot.hoverRotate - placement.rotate, transition: HOVER }
        }
      >
        <Image
          src={src}
          alt=""
          width={slot.width}
          height={slot.width}
          draggable={false}
          className="h-auto w-full select-none"
          style={{ filter: "brightness(1.06)" }}
        />
      </motion.div>
    </motion.div>
  );
}

export { DeskObject };
