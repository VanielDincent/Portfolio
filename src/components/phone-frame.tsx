import Image from "next/image";
import type { Screenshot } from "@/data/projects";

/** A mobile screenshot inside a minimal modern-phone frame. */
export function PhoneFrame({ shot, priority = false }: { shot: Screenshot; priority?: boolean }) {
  return (
    <figure className="relative">
      {/* Side buttons */}
      <span aria-hidden="true" className="absolute top-[18%] -left-[3px] h-10 w-[3px] rounded-l bg-[#2a2a2e]" />
      <span aria-hidden="true" className="absolute top-[27%] -left-[3px] h-16 w-[3px] rounded-l bg-[#2a2a2e]" />
      <span aria-hidden="true" className="absolute top-[24%] -right-[3px] h-20 w-[3px] rounded-r bg-[#2a2a2e]" />
      <div className="rounded-[2.9rem] bg-gradient-to-b from-[#3a3a3e] to-[#1c1c1f] p-[3px] shadow-[0_50px_100px_-30px_rgb(255_59_48/0.4),0_30px_60px_-20px_rgb(0_0_0/0.9)]">
        <div className="rounded-[2.75rem] bg-black p-[9px]">
          <div className="relative overflow-hidden rounded-[2.2rem]">
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 640px) 300px, 70vw"
              priority={priority}
              className="block h-auto w-full"
            />
          </div>
        </div>
      </div>
      {shot.caption && <figcaption className="mt-5 text-center text-sm text-muted">{shot.caption}</figcaption>}
    </figure>
  );
}
