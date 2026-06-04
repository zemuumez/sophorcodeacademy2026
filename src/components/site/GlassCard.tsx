import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/40 bg-white/55 shadow-[0_8px_32px_rgba(30,80,180,0.08)] backdrop-blur-xl",
        className,
      )}
    >
      {children}
    </div>
  );
}
