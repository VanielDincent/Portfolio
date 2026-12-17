"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { ArrowRightIcon } from "./icons";
import { ease } from "./motion";

/**
 * Composes the message in the visitor's own email client.
 * No server, API keys or stored data. To accept messages directly instead,
 * swap the submit handler for a form service or a Next.js route handler.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Portfolio inquiry from ${name}${company ? ` (${company})` : ""}`;
    const body = `${message}\n\n— ${name}${company ? `, ${company}` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "peer mt-2 w-full rounded-2xl border border-line bg-black px-4 py-3.5 text-[15px] text-ink placeholder:text-faint transition-[border-color,box-shadow] duration-300 focus:border-red/70 focus:shadow-[0_0_0_4px_rgb(255_59_48/0.15)] focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-muted">Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm">
          <span className="text-muted">
            Company <span className="text-faint">(optional)</span>
          </span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
      </div>
      <label className="block text-sm">
        <span className="text-muted">Message</span>
        <textarea name="message" required rows={6} className={`${field} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          className="group inline-flex items-center gap-2 rounded-full bg-red px-6 py-3 text-[15px] font-medium text-white shadow-[0_8px_30px_-8px_rgb(255_59_48/0.6)] transition-[background-color,transform,box-shadow] duration-300 hover:bg-red-soft active:scale-[0.97]"
        >
          Open in email app
          <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={sent ? "sent" : "idle"}
            role="status"
            className="text-sm text-faint"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease }}
          >
            {sent
              ? `If nothing opened, email ${profile.email} directly.`
              : "Drafts the message in your email app. Nothing is stored on this site."}
          </motion.p>
        </AnimatePresence>
      </div>
    </form>
  );
}
