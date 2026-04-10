"use client";

import { cn } from "@/lib/cn";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-10 w-full rounded-xl border border-[#222] bg-surface-1 px-3 text-sm text-white/90",
        "placeholder:text-white/35 outline-none",
        "focus:border-indigoGlow/70 focus:shadow-[0_0_0_1px_rgba(91,92,255,0.35),0_0_24px_rgba(91,92,255,0.12)]",
        className
      )}
      {...props}
    />
  );
}

