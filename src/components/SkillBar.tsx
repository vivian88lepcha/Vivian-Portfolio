"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A single proficiency bar. Keeps its own observer so bars fill as they scroll
 * past rather than all at once — the behaviour the original design had.
 */
function SkillBar({
  name,
  level,
  delay,
}: {
  name: string;
  level: number;
  delay: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = barRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.setTimeout(() => setIsVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={barRef} className="group/skill">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-sm text-[var(--ink)] transition-colors group-hover/skill:text-[var(--accent-strong)]">
          {name}
        </span>
        <span className="font-mono text-xs text-[var(--graphite)]">
          {isVisible ? level : 0}%
        </span>
      </div>
      <div className="h-[2px] w-full overflow-hidden bg-[var(--rule)]">
        <div
          className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent)]/50 transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export { SkillBar };
