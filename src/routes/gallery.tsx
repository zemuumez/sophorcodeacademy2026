import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import { Section } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { GALLERY, IMAGES, type GalleryCategory } from "@/constants/gallery";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Sophor Code Academy" },
      {
        name: "description",
        content:
          "Photos from Sophor bootcamps: graduations, coding classrooms, life skills sessions, and group projects in Addis Ababa.",
      },
      { property: "og:title", content: "Gallery — Sophor Code Academy" },
      { property: "og:description", content: "A look inside Sophor's campus and bootcamps." },
    ],
  }),
  component: GalleryPage,
});

const FILTERS: ("All" | GalleryCategory)[] = [
  "All",
  "Graduation",
  "Coding Classroom",
  "Life Skills",
  "Group Projects",
];

function GalleryPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const items = useMemo(
    () => (filter === "All" ? GALLERY : GALLERY.filter((g) => g.category === filter)),
    [filter],
  );

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Inside the academy"
        subtitle="Graduation ceremonies, coding labs, life skills workshops, and real-world group projects."
      />

      <Section animate={false} className="pt-0">
        <ScrollReveal>
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition",
                  filter === f
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "glass-panel text-muted-foreground hover:text-foreground",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((g, i) => (
            <ScrollReveal key={g.id} delay={i * 0.03}>
              <figure className="group relative aspect-square overflow-hidden rounded-2xl border border-white/50 shadow-sm">
                <img
                  src={g.src}
                  alt={g.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--primary)]/80 to-transparent p-3 text-white opacity-0 transition group-hover:opacity-100">
                  <div className="text-xs font-semibold">{g.title}</div>
                  <div className="text-[10px] uppercase tracking-wider opacity-85">
                    {g.category}
                  </div>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section tone="muted" eyebrow="Campus" title="Find us in Addis">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <ScrollReveal direction="left">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[var(--accent)]">
              <MapPin size={14} /> Bole, Addis Ababa
            </div>
            <h3 className="mt-4 text-2xl font-bold uppercase tracking-tight text-[var(--primary)]">
              A space built for builders
            </h3>
            <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
              Bright classrooms, fast Wi-Fi, makers' lab, quiet study corners, and a mini auditorium
              for Demo Day.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li>{SITE.address}</li>
              <li>{SITE.hours}</li>
              <li>{SITE.phone}</li>
            </ul>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.1}>
            <img
              src={IMAGES.campus}
              alt="Sophor campus workspace"
              loading="lazy"
              className="aspect-video w-full rounded-3xl border border-white/50 object-cover shadow-lg"
            />
          </ScrollReveal>
        </div>
      </Section>
    </>
  );
}
