import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/constants/site";
import { Container } from "./Container";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();

  return (
    <header className="sticky top-0 z-50 pt-4 pb-2">
      <Container className="flex items-center justify-between gap-4">
        <Link
          to="/"
          className="shrink-0 font-display text-lg font-bold uppercase tracking-wide text-[var(--primary)]"
          onClick={() => setOpen(false)}
        >
          {SITE.short}
        </Link>

        <nav className="glass-nav hidden items-center gap-1 rounded-full px-2 py-1.5 md:flex">
          {NAV_LINKS.filter((l) => l.to !== "/register").map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "rounded-full px-4 py-2 text-[13px] font-medium transition",
                  active
                    ? "bg-[var(--accent)]/12 text-[var(--accent)]"
                    : "text-foreground/75 hover:bg-white/50 hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/register"
          className="btn-primary hidden items-center gap-1.5 px-5 py-2.5 text-[13px] md:inline-flex"
        >
          Register Now <ArrowUpRight size={15} />
        </Link>

        <button
          aria-label="Toggle menu"
          className="glass-nav rounded-full p-2.5 text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </Container>

      {open && (
        <div className="mt-2 md:hidden">
          <Container>
            <div className="glass-panel rounded-2xl p-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/60"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
