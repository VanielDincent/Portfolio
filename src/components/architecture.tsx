import type { ArchitectureLayer } from "@/data/projects";
import { Reveal } from "./motion";

/** A layered architecture diagram rendered from data: top layer first. */
export function ArchitectureDiagram({ layers }: { layers: ArchitectureLayer[] }) {
  return (
    <ol className="flex flex-col items-stretch" aria-label="Architecture, from top layer to bottom">
      {layers.map((layer, i) => (
        <li key={layer.label} className="flex flex-col items-center">
          <Reveal delay={i * 0.08} y={16} className="w-full">
            <div className="w-full rounded-2xl border border-line bg-surface-2 px-5 py-4 sm:grid sm:grid-cols-[10rem_1fr] sm:items-center sm:gap-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-red uppercase">{layer.label}</p>
              <p className="mt-1 text-[15px] text-muted sm:mt-0">{layer.detail}</p>
            </div>
          </Reveal>
          {i < layers.length - 1 && (
            <span className="h-6 w-px bg-gradient-to-b from-red/60 to-line" aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  );
}
