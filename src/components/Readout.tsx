"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Re-reads the clock every 15s; React drops the render when the minute is unchanged. */
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

export interface ReadoutRow {
  label: string;
  value: string;
}

/**
 * The one loud element on the page: a terminal-style system readout.
 *
 * Every row is real content from Sanity — role, employer, tenure, stack,
 * availability — plus a live clock in the timezone she actually works in. It
 * replaces the old hero's stats grid, availability badge, vertical side label
 * and scroll indicator all at once.
 */
function Readout({
  user,
  rows,
  available,
  status,
  timeZone = "Europe/Copenhagen",
  timeZoneLabel = "CET",
}: {
  user: string;
  rows: ReadoutRow[];
  available?: boolean;
  status?: string;
  timeZone?: string;
  timeZoneLabel?: string;
}) {
  // Read through useSyncExternalStore so the server snapshot is always `null`:
  // the server has no business guessing the viewer's clock, and rendering a
  // time on both sides would mismatch on hydration. getSnapshot returns a
  // string, so an unchanged minute compares equal and skips the re-render.
  const getSnapshot = useCallback(() => {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone,
      }).format(new Date());
    } catch {
      // Unknown timeZone on an old engine — drop the row rather than lie.
      return null;
    }
  }, [timeZone]);

  const time = useSyncExternalStore(subscribe, getSnapshot, () => null);

  const labelWidth = "5.5rem";

  return (
    <div className="rounded-xl border border-[var(--rule)] bg-[var(--wash)]/60 shadow-[0_1px_2px_rgba(71,68,63,0.04)]">
      <div className="flex items-center gap-2 border-b border-[var(--rule)] px-4 py-2.5">
        <span
          aria-hidden="true"
          className="type-mono text-[var(--graphite)]"
        >
          ~
        </span>
        <span className="type-mono font-medium text-[var(--ink)]">{user}</span>
      </div>

      <dl className="px-4 py-3">
        {rows.map((row) => (
          <div key={row.label} className="flex gap-3 py-[3px]">
            <dt
              className="type-mono shrink-0 text-[var(--graphite)]"
              style={{ width: labelWidth }}
            >
              {row.label}
            </dt>
            <dd className="type-mono text-[var(--ink)]">{row.value}</dd>
          </div>
        ))}

        {status ? (
          <div className="flex gap-3 py-[3px]">
            <dt
              className="type-mono shrink-0 text-[var(--graphite)]"
              style={{ width: labelWidth }}
            >
              status
            </dt>
            <dd className="type-mono flex items-center gap-2 text-[var(--ink)]">
              <span
                aria-hidden="true"
                className="size-[7px] shrink-0 rounded-full"
                style={{
                  backgroundColor: available
                    ? "var(--accent)"
                    : "var(--graphite)",
                }}
              />
              {status}
            </dd>
          </div>
        ) : null}

        {time ? (
          <div className="flex gap-3 py-[3px]">
            <dt
              className="type-mono shrink-0 text-[var(--graphite)]"
              style={{ width: labelWidth }}
            >
              local
            </dt>
            <dd className="type-mono tabular-nums text-[var(--ink)]">
              {time} {timeZoneLabel}
            </dd>
          </div>
        ) : null}
      </dl>
    </div>
  );
}

export { Readout };
