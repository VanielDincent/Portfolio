import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { Status } from "@/data/projects";
import { FadeIn, HeroWords, Reveal } from "./motion";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-xs font-semibold tracking-[0.22em] text-red uppercase sm:text-[13px] ${className}`}>{children}</p>
  );
}

/** Big page opener: headline, with an optional eyebrow and lead. */
export function PageHeader({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: ReactNode }) {
  return (
    <header className="relative pt-20 pb-14 sm:pt-28 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[420px] w-[90vw] max-w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_59_48/0.16),transparent_70%)] blur-2xl"
      />
      {eyebrow && (
        <FadeIn>
          <Eyebrow>{eyebrow}</Eyebrow>
        </FadeIn>
      )}
      <h1 className="mt-4 max-w-4xl text-[clamp(2.6rem,7vw,5.5rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">
        <HeroWords text={title} wordClassName="text-chrome" delay={0.05} />
      </h1>
      {lead && (
        <FadeIn delay={0.35}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty sm:text-xl">{lead}</p>
        </FadeIn>
      )}
    </header>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  center = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  center?: boolean;
}) {
  return (
    <Reveal className={`mb-10 sm:mb-14 ${center ? "text-center" : ""}`}>
      <div className={`flex flex-wrap items-end gap-4 ${center ? "justify-center" : "justify-between"}`}>
        <div className={center ? "mx-auto" : ""}>
          {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
          <h2 className="max-w-3xl text-[clamp(2rem,5vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance">
            {title}
          </h2>
        </div>
        {action}
      </div>
      {lead && (
        <p className={`mt-5 max-w-2xl text-lg leading-relaxed text-muted text-pretty ${center ? "mx-auto" : ""}`}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}

export function Tag({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "muted" | "red" }) {
  const styles = {
    default: "border-white/12 bg-white/[0.04] text-ink/90",
    muted: "border-line text-faint",
    red: "border-red/30 bg-red/10 text-red-soft",
  }[tone];
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-[13px] whitespace-nowrap ${styles}`}>
      {children}
    </span>
  );
}

const statusColor: Record<Status, string> = {
  "Active development": "bg-red",
  Completed: "bg-ok",
  "Personal tool": "bg-ink",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] text-muted">
      <span className="relative flex size-2" aria-hidden="true">
        {status === "Active development" && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-red opacity-60 motion-reduce:animate-none" />
        )}
        <span className={`relative inline-flex size-2 rounded-full ${statusColor[status]}`} />
      </span>
      {status}
    </span>
  );
}

type Variant = "primary" | "secondary" | "ghost";
const buttonBase =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97]";
const buttonStyles: Record<Variant, string> = {
  primary:
    "bg-red text-white shadow-[0_8px_30px_-8px_rgb(255_59_48/0.6)] hover:bg-red-soft hover:shadow-[0_10px_40px_-6px_rgb(255_59_48/0.75)]",
  secondary: "bg-ink text-black hover:bg-white",
  ghost: "border border-white/15 text-ink hover:border-white/40 hover:bg-white/5",
};

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${buttonBase} ${buttonStyles[variant]} ${className}`} {...props} />;
}

export function ButtonA({ variant = "primary", className = "", ...props }: ComponentProps<"a"> & { variant?: Variant }) {
  return <a className={`${buttonBase} ${buttonStyles[variant]} ${className}`} {...props} />;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[28px] border border-line bg-surface p-6 sm:p-8 ${className}`}>{children}</div>;
}
