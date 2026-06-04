import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Award } from "lucide-react";
import { Section } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { CourseCard } from "@/components/site/CourseCard";
import { GlassCard } from "@/components/site/GlassCard";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { FeatureIcon } from "@/components/site/FeatureIcon";
import { COURSES, LIFE_SKILLS, type AgeGroup, type Track } from "@/constants/courses";
import { IMAGES } from "@/constants/gallery";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/bootcamps")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  head: () => ({
    meta: [
      { title: "Bootcamps — Sophor Code Academy" },
      {
        name: "description",
        content:
          "Explore Sophor's summer bootcamps: Scratch, Web, Python & AI, Mobile, Robotics, and Generative AI tracks for kids and youth in Ethiopia.",
      },
      { property: "og:title", content: "Bootcamps — Sophor Code Academy" },
      { property: "og:description", content: "Filterable list of all Sophor summer bootcamp tracks." },
    ],
  }),
  component: BootcampsPage,
});

const AGES: ("All" | AgeGroup)[] = ["All", "Kids", "Teens", "Youth"];
const TRACKS: ("All" | Track)[] = ["All", "Fundamentals", "Web", "AI", "Mobile", "Robotics"];

function BootcampsPage() {
  const { q: searchQuery } = Route.useSearch();
  const [age, setAge] = useState<(typeof AGES)[number]>("All");
  const [track, setTrack] = useState<(typeof TRACKS)[number]>("All");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((c) => {
      const matchAge = age === "All" || c.ageGroup === age;
      const matchTrack = track === "All" || c.track === track;
      const matchSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.track.toLowerCase().includes(q) ||
        c.ageGroup.toLowerCase().includes(q) ||
        c.tools.some((t) => t.toLowerCase().includes(q));
      return matchAge && matchTrack && matchSearch;
    });
  }, [age, track, searchQuery]);

  return (
    <>
      <PageHero
        eyebrow="Summer 2026"
        title="Choose your bootcamp"
        subtitle="Filter by age group or topic. Every track ends in Demo Day and a skill badge."
      />

      <div className="pb-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal>
            <img
              src={IMAGES.classroom}
              alt="Coding classroom at Sophor"
              className="h-[220px] w-full rounded-3xl border border-white/50 object-cover shadow-lg sm:h-[280px]"
            />
          </ScrollReveal>
        </div>
      </div>

      <Section animate={false} className="pt-0">
        <ScrollReveal>
          <div className="mb-10 space-y-3">
            <FilterRow label="Age" options={AGES} value={age} onChange={setAge} />
            <FilterRow label="Track" options={TRACKS} value={track} onChange={setTrack} />
          </div>
        </ScrollReveal>

        {filtered.length === 0 ? (
          <ScrollReveal>
            <GlassCard className="p-12 text-center text-muted-foreground">
              No bootcamps match those filters — try a different combination.
            </GlassCard>
          </ScrollReveal>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, i) => (
              <ScrollReveal key={c.id} delay={i * 0.04}>
                <CourseCard course={c} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </Section>

      <Section
        tone="muted"
        eyebrow="Common core"
        title="Life skills, taught alongside code"
        subtitle="Every Sophor bootcamp, regardless of track, includes our mandatory Life Skills module."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LIFE_SKILLS.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.05}>
              <GlassCard className="p-7">
                <FeatureIcon name={s.icon} />
                <h3 className="mt-5 text-lg font-bold text-[var(--primary)]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Gamified" title="Collect your skill badges">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((c, i) => (
            <ScrollReveal key={c.id} delay={i * 0.04}>
              <GlassCard className="flex items-center gap-4 p-5">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--accent)]/12 text-[var(--accent)]">
                  <Award size={20} />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {c.title}
                  </div>
                  <div className="font-display text-base font-bold text-[var(--primary)]">
                    {c.badge}
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </>
  );
}

function FilterRow<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition",
            value === opt
              ? "border-[var(--accent)] bg-[var(--accent)] text-white"
              : "glass-panel text-muted-foreground hover:text-foreground",
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
