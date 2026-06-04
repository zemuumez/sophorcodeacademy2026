import type { ReactNode } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { Container } from "./Container";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden pt-16 pb-12 sm:pt-20 sm:pb-16", className)}>
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" />
      <Container className="relative">
        <ScrollReveal>
          {eyebrow && (
            <div className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {eyebrow}
            </div>
          )}
          <h1 className="mt-3 max-w-3xl text-[36px] font-bold uppercase leading-[1.05] tracking-tight text-[var(--primary)] sm:text-[52px]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
          )}
          {children}
        </ScrollReveal>
      </Container>
    </section>
  );
}
