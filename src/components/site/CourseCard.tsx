import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import type { Course } from "@/constants/courses";
import { GlassCard } from "./GlassCard";

export function CourseCard({ course }: { course: Course }) {
  return (
    <GlassCard className="group flex flex-col p-7 transition hover:shadow-[0_12px_40px_rgba(30,80,180,0.14)]">
      <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        <span>{course.track}</span>
        <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
        <span>{course.ageRange}</span>
      </div>

      <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-[var(--primary)]">
        {course.title}
      </h3>

      <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Clock size={13} /> {course.duration}
      </div>

      <ul className="mt-5 space-y-1.5 text-[15px] text-foreground/85">
        {course.outcomes.map((o) => (
          <li key={o} className="flex gap-2">
            <span className="text-[var(--accent)]">—</span>
            {o}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {course.tools.map((t) => (
          <span
            key={t}
            className="rounded-full border border-[var(--accent)]/15 bg-[var(--accent)]/8 px-2.5 py-1 text-[11px] font-medium text-[var(--accent)]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-[var(--accent)]/10 pt-5">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Badge · <span className="text-foreground">{course.badge}</span>
        </div>
        <Link
          to="/register"
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent)] hover:underline"
        >
          Enroll <ArrowRight size={13} />
        </Link>
      </div>
    </GlassCard>
  );
}
