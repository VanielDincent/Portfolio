"use client";

import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

/** Honors the visitor's "reduce motion" setting for every animation below. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fades and lifts content into view once, as it scrolls onscreen. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Headline that resolves word by word from a soft blur. */
export function HeroWords({
  text,
  className = "",
  wordClassName = "",
  delay = 0,
  stagger = 0.07,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden="true">
          {i > 0 && " "}
          <motion.span
            className={`inline-block pb-[0.08em] ${wordClassName}`}
            initial={{ opacity: 0, y: "0.35em", filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease, delay: delay + i * stagger }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Fades a block in on page load (used under hero headlines). */
export function FadeIn({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function ScrollWord({
  children,
  progress,
  range,
  accent,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={accent ? "text-red" : undefined}>
        {children}
      </motion.span>{" "}
    </>
  );
}

/** A statement that lights up word by word as you scroll through it. */
export function ScrollWords({ text, accent = [], className }: { text: string; accent?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <ScrollWord
          key={`${w}-${i}`}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          accent={accent.includes(w.replace(/[.,!]/g, ""))}
        >
          {w}
        </ScrollWord>
      ))}
    </p>
  );
}

/** Counts up to a number the first time it scrolls into view. */
export function CountUp({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;
    if (reduce) {
      node.textContent = `${value}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease,
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, suffix]);

  return (
    <span className={className}>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        0{suffix}
      </span>
    </span>
  );
}

/** Hero that gently scales back and fades as you scroll past it. */
export function HeroParallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);

  return (
    <div ref={ref} className={`relative ${className ?? ""}`}>
      <motion.div
        aria-hidden="true"
        style={{ y: glowY, scale: glowScale }}
        className="pointer-events-none absolute top-[-10%] left-1/2 -z-10 h-[70vh] w-[110vw] max-w-[1400px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_59_48/0.34),rgb(215_0_21/0.12)_45%,transparent_75%)] blur-2xl"
      />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <motion.div style={{ scale, opacity, y }} className="origin-top">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Apple-style product reveal: content starts tilted back in 3-D and settles
 * flat as it scrolls into the middle of the screen.
 */
export function ScrollTilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 1]);
  return (
    <div ref={ref} className={`[perspective:1800px] ${className}`}>
      <motion.div style={{ rotateX, scale, opacity, transformOrigin: "50% 100%" }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/** Card with a soft red light that follows the cursor. */
export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  function onMove(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  }
  return (
    <div
      onPointerMove={onMove}
      style={{ "--x": "50%", "--y": "0%" } as CSSProperties}
      className={`group/spot relative overflow-hidden rounded-[28px] border border-line bg-surface transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/15 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: "radial-gradient(520px circle at var(--x) var(--y), rgb(255 59 48 / 0.13), transparent 45%)",
        }}
      />
      {children}
    </div>
  );
}

/** Infinite horizontal ribbon of items; pauses on hover. */
export function Marquee({ items, reverse = false, duration = 45 }: { items: string[]; reverse?: boolean; duration?: number }) {
  const row = [...items, ...items];
  return (
    <div className="mask-fade-x group/marquee overflow-hidden" aria-hidden="true">
      <div
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
        className={`flex w-max gap-3 group-hover/marquee:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="rounded-full border border-line bg-surface px-5 py-2.5 text-[15px] whitespace-nowrap text-muted"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
