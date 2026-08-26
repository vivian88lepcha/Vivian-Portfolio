"use client";

import { useState, type ReactNode } from "react";
import { DeskCard, type CardPlacement } from "./DeskCard";
import { DeskObject } from "./DeskObject";
import { DESK_SLOTS, type DeskMode } from "./deskConfig";

export interface DeskCardItem {
  key: string;
  label: string;
  z: number;
  modes: Record<DeskMode, CardPlacement>;
  node: ReactNode;
}

/**
 * The three modes are lifted from the reference, which switches its whole
 * collage between named variants rather than nudging pieces around:
 * Chaos (the default mess), Cleaned-up (everything square), and Notebook
 * (most of the desk cleared away).
 */
const MODES: { id: DeskMode; label: string; hint: string; glyph: string }[] = [
  { id: "chaos", label: "Chaos", hint: "Put the mess back", glyph: "✦" },
  { id: "clean", label: "Tidy", hint: "Straighten everything up", glyph: "✳" },
  { id: "notebook", label: "Notebook", hint: "Clear the desk", glyph: "▤" },
];

function DeskScene({
  objects,
  cards,
  children,
}: {
  objects: string[];
  cards: DeskCardItem[];
  children: ReactNode;
}) {
  const [mode, setMode] = useState<DeskMode>("chaos");

  return (
    <div className="relative isolate bg-[var(--paper)] flex min-h-[34rem] flex-col items-center justify-center gap-12 overflow-hidden px-6 py-16 lg:block lg:min-h-[46rem] lg:py-24">
      {objects.map((src, index) => {
        const slot = DESK_SLOTS[index];
        if (!slot) return null;
        return (
          <DeskObject key={slot.key} slot={slot} src={src} mode={mode} />
        );
      })}

      {cards.map((card) => (
        <DeskCard
          key={card.key}
          modes={card.modes}
          mode={mode}
          z={card.z}
          label={card.label}
        >
          {card.node}
        </DeskCard>
      ))}

      <div className="relative z-40 order-first w-full lg:absolute lg:left-1/2 lg:top-1/2 lg:order-none lg:-translate-x-1/2 lg:-translate-y-1/2">
        {children}
      </div>

      <div
        role="group"
        aria-label="Desk arrangement"
        className="relative z-40 hidden items-center gap-2 lg:absolute lg:bottom-12 lg:left-1/2 lg:flex lg:-translate-x-1/2"
      >
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setMode(item.id)}
            title={item.hint}
            aria-pressed={mode === item.id}
            className="flex size-11 items-center justify-center rounded-xl border transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent-strong)] aria-pressed:border-[var(--accent)] aria-pressed:bg-[var(--wash)] aria-pressed:text-[var(--accent-strong)] border-[var(--rule)] bg-[var(--paper)] text-[var(--graphite)]"
          >
            <span aria-hidden="true" className="text-[0.9rem] leading-none">
              {item.glyph}
            </span>
            <span className="sr-only">
              {item.label} — {item.hint}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export { DeskScene };
