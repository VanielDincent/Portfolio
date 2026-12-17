"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { nav } from "@/data/nav";
import { ease } from "./motion";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const pillTarget = hovered ?? nav.find((n) => isActive(n.href))?.href ?? null;

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`no-print sticky top-0 z-50 transition-[background-color,border-color] duration-500 ${
        scrolled || open ? "border-b border-white/[0.08] bg-black/72 backdrop-blur-2xl backdrop-saturate-150" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="relative z-10 text-[17px] font-semibold tracking-tight"
          aria-label={`${profile.name}, home`}
        >
          {profile.initials}
          <span className="text-red">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block" onMouseLeave={() => setHovered(null)}>
          <ul className="flex items-center">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={() => setHovered(item.href)}
                    onFocus={() => setHovered(item.href)}
                    onBlur={() => setHovered(null)}
                    className={`relative isolate block px-3.5 py-1.5 text-[13px] transition-colors duration-300 ${
                      active ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {pillTarget === item.href && (
                      <motion.span
                        layoutId="nav-pill"
                        className={`absolute inset-0 rounded-full ${hovered ? "bg-white/[0.09]" : "bg-white/[0.06]"}`}
                        transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute -bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-red"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="relative z-10 -mr-2 flex size-10 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-[18px]" aria-hidden="true">
            <motion.span
              className="absolute left-0 block h-[1.5px] w-full rounded bg-ink"
              animate={open ? { top: "50%", rotate: 45 } : { top: "0%", rotate: 0 }}
              transition={{ duration: 0.35, ease }}
            />
            <motion.span
              className="absolute left-0 block h-[1.5px] w-full rounded bg-ink"
              animate={open ? { top: "50%", rotate: -45 } : { top: "100%", rotate: 0 }}
              transition={{ duration: 0.35, ease }}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Primary"
            className="fixed inset-x-0 top-14 bottom-0 overflow-y-auto bg-black/95 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease }}
          >
            <ul className="px-8 pt-6 pb-10">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.45, ease, delay: 0.06 + i * 0.04 }}
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block py-2.5 text-[28px] font-semibold tracking-tight ${
                      isActive(item.href) ? "text-ink" : "text-muted"
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && <span className="text-red">.</span>}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
