import Image from "next/image";
import type { Screenshot } from "@/data/projects";

/** A screenshot presented in a minimal dark browser window. */
export function BrowserFrame({
  shot,
  priority = false,
  sizes = "(min-width: 1024px) 960px, 100vw",
}: {
  shot: Screenshot;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure className="overflow-hidden rounded-[18px] border border-white/12 bg-surface-2 shadow-[0_40px_120px_-30px_rgb(255_59_48/0.35),0_30px_60px_-30px_rgb(0_0_0/0.9)] sm:rounded-[22px]">
      <div className="flex items-center gap-2 border-b border-white/[0.08] bg-[#141416] px-4 py-3" aria-hidden="true">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        {shot.caption && (
          <span className="ml-3 hidden truncate rounded-md bg-white/[0.05] px-3 py-1 text-xs text-faint sm:block">
            {shot.caption}
          </span>
        )}
      </div>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </figure>
  );
}
