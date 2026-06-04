import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { ScrollReveal } from "./ScrollReveal";

export function Section({
  children,
  className,
  id,
  eyebrow,
  title,
  subtitle,
  centered = false,
  tone = "default",
  animate = true,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  centered?: boolean;
  tone?: "default" | "muted" | "glass";
  animate?: boolean;
}) {
  const header =
    (eyebrow || title || subtitle) && (
      <div className={cn("mb-12 max-w-3xl", centered && "mx-auto text-center")}>
        {eyebrow && (
          <div className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {eyebrow}
          </div>
        )}
        {title && (
          <h2 className="mt-3 text-[32px] font-bold uppercase leading-[1.08] tracking-tight text-[var(--primary)] sm:text-[44px]">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{subtitle}</p>
        )}
      </div>
    );

  return (
    <section
      id={id}
      className={cn(
        "py-16 sm:py-24",
        tone === "muted" && "bg-[var(--surface)]/80",
        tone === "glass" && "bg-white/30",
        className,
      )}
    >
      <Container>
        {animate ? (
          <>
            {header && <ScrollReveal>{header}</ScrollReveal>}
            <ScrollReveal delay={0.08}>{children}</ScrollReveal>
          </>
        ) : (
          <>
            {header}
            {children}
          </>
        )}
      </Container>
    </section>
  );
}
