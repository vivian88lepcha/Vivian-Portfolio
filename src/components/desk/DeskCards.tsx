import Link from "next/link";

const card =
  "rounded-xl border border-[var(--rule)] bg-[var(--paper)] shadow-[0_10px_30px_-12px_rgba(71,68,63,0.28)]";

/**
 * The "now playing" of a career: current post, and how much of her fourteen
 * years it accounts for. The bar is computed from real dates — nothing here is
 * invented telemetry.
 */
function TenureCard({
  company,
  role,
  startDate,
  years,
  totalYears,
  stack,
}: {
  company: string;
  role: string;
  startDate: string;
  years: number;
  totalYears: number;
  stack: string[];
}) {
  const pct = totalYears > 0 ? Math.min(100, (years / totalYears) * 100) : 0;
  const since = new Date(startDate).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });

  return (
    <div className={`${card} w-[17.5rem] px-4 py-3.5`}>
      <p className="type-label text-[var(--graphite)]">Currently building</p>

      <p className="mt-2 text-[1.0625rem] font-semibold leading-tight tracking-[-0.01em] text-[var(--ink)]">
        {company}
      </p>
      <p className="type-meta text-[var(--graphite)]">{role}</p>

      <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-[var(--rule)]">
        <div
          className="h-full rounded-full bg-[var(--accent)]"
          style={{ width: `${pct}%` }}
        />
      </div>

      <p className="type-mono mt-1.5 flex justify-between text-[var(--graphite)]">
        <span>since {since}</span>
        <span className="tabular-nums">
          {years.toFixed(1)} / {totalYears} yrs
        </span>
      </p>

      {stack.length ? (
        <p className="type-mono mt-3 text-[var(--graphite)]">
          {stack.join(" · ")}
        </p>
      ) : null}
    </div>
  );
}

/** Availability, in her own hand. */
function StickyNote({ message, href }: { message: string; href: string }) {
  return (
    <div className="w-[11.5rem] bg-[#fbe9a8] px-4 py-4 shadow-[0_10px_26px_-12px_rgba(71,68,63,0.4)]">
      <p className="font-[family-name:var(--font-script)] text-[1.5rem] leading-[1.15] text-[#4a4433]">
        {message}
      </p>
      <Link
        href={href}
        className="type-mono link-underline mt-2 inline-block text-[#6d6448]"
      >
        get in touch →
      </Link>
    </div>
  );
}

/** Every engineer has this folder. */
function FolderCard({ count, names }: { count: number; names: string[] }) {
  return (
    <div className="w-[13.5rem]">
      <div className="ml-0 h-3 w-20 rounded-t-md border border-b-0 border-[#8fb9de] bg-[#a9cdea]" />
      <div className="rounded-b-xl rounded-tr-xl border border-[#8fb9de] bg-[#bcd9f2] px-3.5 py-3 shadow-[0_10px_30px_-12px_rgba(71,68,63,0.3)]">
        <p className="type-mono font-medium text-[#2f537a]">
          ~/projects
        </p>
        <ul className="mt-2 space-y-1">
          {names.map((name) => (
            <li key={name} className="type-mono truncate text-[#3d6291]">
              {name}
            </li>
          ))}
        </ul>
        <p className="type-mono mt-2 text-[#5b7ea8]">{count} items</p>
      </div>
    </div>
  );
}

/** Her stack as a tile palette, in the manner of an old paint toolbar. */
function StackPalette({ tools }: { tools: string[] }) {
  return (
    <div className={`${card} p-1.5`}>
      <ul className="grid grid-cols-2 gap-1.5">
        {tools.map((tool) => (
          <li key={tool}>
            <span
              title={tool}
              className="flex h-11 w-[5.25rem] items-center justify-center rounded-md border border-[var(--rule)] bg-[var(--wash)] px-1.5 text-center font-[family-name:var(--font-mono)] text-[0.5625rem] font-medium leading-[1.25] text-[var(--graphite)]"
            >
              {tool}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { TenureCard, StickyNote, FolderCard, StackPalette };
