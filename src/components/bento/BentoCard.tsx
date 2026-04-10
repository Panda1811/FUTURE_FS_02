"use client";

import { cn } from "@/lib/cn";

export function BentoCard({
  title,
  children,
  className
}: {
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-[#222] bg-surface-1 p-5",
        "transition-shadow duration-200 hover:shadow-glow",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-wide text-white/90">{title}</h2>
        <div className="h-2 w-2 rounded-full bg-indigoGlow/70 shadow-[0_0_18px_rgba(91,92,255,0.45)]" />
      </div>
      <div className="text-sm text-white/75">{children}</div>
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <div className="absolute -inset-24 bg-[radial-gradient(closest-side,rgba(91,92,255,0.18),transparent)]" />
      </div>
    </section>
  );
}

