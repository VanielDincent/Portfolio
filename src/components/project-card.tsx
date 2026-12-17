import Link from "next/link";
import type { Project } from "@/data/projects";
import { ArrowRightIcon } from "./icons";
import { SpotlightCard } from "./motion";
import { StatusBadge, Tag } from "./ui";

export function ProjectCard({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <SpotlightCard className={`h-full ${className}`}>
      <article className="relative flex h-full flex-col p-7 sm:p-9">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[13px] text-faint">{project.kind}</p>
          <StatusBadge status={project.status} />
        </div>
        <h3 className="mt-6 text-[28px] leading-tight font-semibold tracking-[-0.03em] sm:text-[34px]">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-[28px]">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-[17px] text-red-soft">{project.tagline}</p>
        <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted">{project.summary}</p>

        {project.highlights && (
          <dl className="mt-6 flex gap-8">
            {project.highlights.slice(0, 3).map((h) => (
              <div key={h.label}>
                <dt className="sr-only">{h.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight">{h.value}</dd>
                <dd className="text-xs text-faint">{h.label}</dd>
              </div>
            ))}
          </dl>
        )}

        {project.stack.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
        <span className="mt-7 inline-flex items-center gap-1.5 text-[15px] font-medium text-ink">
          View case study
          <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover/spot:translate-x-1" />
        </span>
      </article>
    </SpotlightCard>
  );
}
