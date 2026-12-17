"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-[15px] font-medium text-ink transition-[background-color,border-color,transform] duration-300 hover:border-white/40 hover:bg-white/5 active:scale-[0.97]"
    >
      Print / save as PDF
    </button>
  );
}
