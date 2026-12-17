"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { categories, projects, type Category } from "@/data/projects";
import { ease } from "./motion";
import { ProjectCard } from "./project-card";
import { SegmentedTabs } from "./tabs";

type Filter = Category | "all";

export function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const tabs = categories.map((c) => ({
    ...c,
    count: c.id === "all" ? projects.length : projects.filter((p) => p.category === c.id).length,
  }));

  return (
    <div>
      <div className="mb-10 flex justify-center sm:justify-start">
        <SegmentedTabs id="projects" label="Filter projects" tabs={tabs} value={filter} onChange={setFilter} />
      </div>
      <motion.div
        layout
        id="projects-panel"
        role="tabpanel"
        aria-labelledby={`projects-tab-${filter}`}
        className="grid gap-4 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
              transition={{ duration: 0.5, ease }}
              className="h-full"
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
