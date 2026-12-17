"use client";

import { motion } from "motion/react";
import { useRef, type KeyboardEvent } from "react";

export type TabItem<T extends string> = { id: T; label: string; count?: number };

/**
 * Segmented control with a sliding pill indicator.
 * Arrow keys move between tabs, following the WAI-ARIA tabs pattern.
 */
export function SegmentedTabs<T extends string>({
  tabs,
  value,
  onChange,
  id,
  label,
}: {
  tabs: TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  id: string;
  label: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = tabs.findIndex((t) => t.id === value);
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-surface/80 p-1 backdrop-blur-xl [scrollbar-width:none]"
    >
      {tabs.map((t, i) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${t.id}`}
            aria-selected={active}
            aria-controls={`${id}-panel`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.id)}
            className="relative shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap outline-offset-2 sm:px-5"
          >
            {active && (
              <motion.span
                layoutId={`${id}-pill`}
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", bounce: 0.15, duration: 0.55 }}
              />
            )}
            <span
              className={`relative z-10 transition-colors duration-300 ${active ? "text-black" : "text-muted hover:text-ink"}`}
            >
              {t.label}
              {t.count !== undefined && (
                <span className={`ml-1.5 tabular-nums ${active ? "text-black/50" : "text-faint"}`}>{t.count}</span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
