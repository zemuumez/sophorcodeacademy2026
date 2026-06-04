import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "@/constants/site";
import { Container } from "./Container";
import { ScrollReveal } from "./ScrollReveal";

export function Footer() {
  return (
    <footer className="relative mt-16 border-t border-white/40 bg-[var(--primary)] text-white">
      <Container className="py-14">
        <ScrollReveal>
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="font-display text-xl font-bold uppercase tracking-wide">
                {SITE.name}
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
                {SITE.description}
              </p>
              <Link
                to="/register"
                className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[var(--primary)] transition hover:opacity-90"
              >
                Join the next cohort <ArrowUpRight size={14} />
              </Link>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Explore
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="hover:text-white hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Visit
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                <li>{SITE.address}</li>
                <li>{SITE.phone}</li>
                <li>{SITE.email}</li>
                <li>{SITE.hours}</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-white/15 pt-6 text-[11px] text-white/55">
            Copyright {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </div>
        </ScrollReveal>
      </Container>
    </footer>
  );
}
