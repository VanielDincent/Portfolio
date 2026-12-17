"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { earlierRoles, experience, leadership, type Role } from "@/data/profile";
import { ease } from "./motion";
import { SegmentedTabs } from "./tabs";

type View = "professional" | "leadership" | "earlier";

function Timeline({ roles }: { roles: Role[] }) {
  return (
    <ol className="relative space-y-6">
      {roles.map((r, i) => (
        <motion.li
          key={r.title}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.05 + i * 0.07 }}
          className="rounded-[28px] border border-line bg-surface p-7 sm:p-9"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-2xl font-semibold tracking-tight">{r.title}</h3>
            {r.dates && <p className="shrink-0 text-sm text-faint">{r.dates}</p>}
          </div>
          {r.org && <p className="mt-1 text-[15px] text-red-soft">{r.org}</p>}
          {r.points.length > 0 && (
            <ul className="mt-5 space-y-3">
              {r.points.map((p) => (
                <li key={p} className="flex gap-4 text-[16px] leading-relaxed text-muted">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          )}
          {r.tags && (
            <div className="mt-5 flex flex-wrap gap-2">
              {r.tags.map((t) => (
                <span key={t} className="rounded-full border border-line px-3 py-1 text-[13px] text-faint">
                  {t}
                </span>
              ))}
            </div>
          )}
        </motion.li>
      ))}
    </ol>
  );
}

export function ExperienceTabs() {
  const [view, setView] = useState<View>("professional");
  const tabs = [
    { id: "professional" as const, label: "Professional", count: experience.length },
    { id: "leadership" as const, label: "Leadership", count: leadership.length },
    { id: "earlier" as const, label: "Earlier", count: earlierRoles.length },
  ];
  const roles = { professional: experience, leadership, earlier: earlierRoles }[view];

  return (
    <div>
      <div className="mb-10 flex justify-center sm:justify-start">
        <SegmentedTabs id="experience" label="Experience type" tabs={tabs} value={view} onChange={setView} />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view}
          id="experience-panel"
          role="tabpanel"
          aria-labelledby={`experience-tab-${view}`}
          initial={{ opacity: 0, filter: "blur(6px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.3, ease }}
        >
          <Timeline roles={roles} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
