"use client";

import { cn } from "@/lib/cn";

export function Button({
  className,
  variant = "default",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "ghost" | "danger";
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition",
        "disabled:pointer-events-none disabled:opacity-50",
        variant === "default" && "border-[#222] bg-surface-1 text-white/90 hover:shadow-glow",
        variant === "ghost" && "border-transparent bg-transparent text-white/70 hover:border-[#222] hover:bg-surface-1",
        variant === "danger" &&
          "border-[#3a1b22] bg-[#1a0f14] text-[#ffd7df] hover:shadow-[0_0_0_1px_rgba(255,71,117,0.25),0_0_24px_rgba(255,71,117,0.12)]",
        className
      )}
      {...props}
    />
  );
}

