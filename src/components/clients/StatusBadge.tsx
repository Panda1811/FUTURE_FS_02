"use client";

import { cn } from "@/lib/cn";

type Status = "NEW" | "CONTACTED" | "CONVERTED";

const styles: Record<Status, { label: string; dot: string; ring: string }> = {
  NEW: {
    label: "New",
    dot: "bg-indigoGlow shadow-[0_0_18px_rgba(91,92,255,0.45)]",
    ring: "border-indigoGlow/25"
  },
  CONTACTED: {
    label: "Contacted",
    dot: "bg-amber-300 shadow-[0_0_18px_rgba(252,211,77,0.35)]",
    ring: "border-amber-400/25"
  },
  CONVERTED: {
    label: "Converted",
    dot: "bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.45)]",
    ring: "border-emerald-500/25"
  }
};

export function StatusBadge({ status }: { status: Status }) {
  const s = styles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border bg-surface-2 px-2.5 py-1 text-xs font-medium text-white/75",
        s.ring
      )}
    >
      <span className={cn("h-2 w-2 rounded-full", s.dot, status === "NEW" && "animate-pulse")} />
      {s.label}
    </span>
  );
}

