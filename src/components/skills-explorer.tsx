"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { skills } from "@/data/profile";
import { ease } from "./motion";
import { SegmentedTabs } from "./tabs";

type View = "all" | "applied" | "studied";

export function SkillsExplorer() {
  const [view, setView] = useState<View>("all");
  const count = (k: "applied" | "studied") => skills.reduce((n, g) => n + g[k].length, 0);
  const tabs = [
    { id: "all" as const, label: "Everything", count: count("applied") + count("studied") },
    { id: "applied" as const, label: "Used in projects", count: count("applied") },
    { id: "studied" as const, label: "Studied", count: count("studied") },
  ];

  const groups = skills
    .map((g) => ({
      category: g.category,
      items: [
        ...(view !== "studied" ? g.applied.map((name) => ({ name, applied: true })) : []),
        ...(view !== "applied" ? g.studied.map((name) => ({ name, applied: false })) : []),
      ],
    }))
    .filter((g) => g.items.length > 0);

  return (
    <div>
      <div className="mb-6 flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
        <SegmentedTabs id="skills" label="Filter skills" tabs={tabs} value={view} onChange={setView} />
        <div className="flex gap-5 text-[13px] text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-red" aria-hidden="true" /> Used in a project
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full border border-faint" aria-hidden="true" /> Coursework / familiarity
          </span>
        </div>
      </div>

      <motion.div
        layout
        id="skills-panel"
        role="tabpanel"
        aria-labelledby={`skills-tab-${view}`}
        className="overflow-hidden rounded-[28px] border border-line bg-surface"
        transition={{ duration: 0.5, ease }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {groups.map((g, gi) => (
            <motion.div
              key={g.category}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease }}
              className={`grid gap-4 p-6 sm:grid-cols-[14rem_1fr] sm:gap-8 sm:p-8 ${gi > 0 ? "border-t border-line" : ""}`}
            >
              <h2 className="text-lg font-semibold tracking-tight">{g.category}</h2>
              <motion.ul layout className="flex flex-wrap gap-2">
                <AnimatePresence mode="popLayout" initial={false}>
                  {g.items.map((s) => (
                    <motion.li
                      key={s.name}
                      layout
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.35, ease }}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm ${
                        s.applied ? "border-white/15 bg-white/[0.05] text-ink" : "border-line text-faint"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${s.applied ? "bg-red" : "border border-faint"}`}
                        aria-hidden="true"
                      />
                      {s.name}
                      <span className="sr-only">{s.applied ? "(used in a project)" : "(studied)"}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
