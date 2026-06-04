import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Search, BookOpen, Wrench, BarChart3, Smartphone } from "lucide-react";
import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { CourseCard } from "@/components/site/CourseCard";
import { GlassCard } from "@/components/site/GlassCard";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { FeatureIcon } from "@/components/site/FeatureIcon";
import { COURSES, HERO_FEATURES, VALUES } from "@/constants/courses";
import { GALLERY, IMAGES, TESTIMONIALS } from "@/constants/gallery";
import { SITE } from "@/constants/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sophor Code Academy — Code. Create. Conquer." },
      { name: "description", content: SITE.description },
      { property: "og:title", content: "Sophor Code Academy" },
      { property: "og:description", content: SITE.description },
    ],
  }),
  component: Home,
});

const VALUE_PROPS = [
  { title: "Guided by Specialists", desc: "Industry mentors from Ethiopia and abroad.", icon: BookOpen },
  { title: "Interactive Tools", desc: "Labs, kits, and modern dev environments.", icon: Wrench },
  { title: "Progress Tracking", desc: "Badges, sprints, and Demo Day milestones.", icon: BarChart3 },
  { title: "Mobile-Friendly", desc: "Learn on campus or continue projects at home.", icon: Smartphone },
];

function Home() {
  const featured = COURSES.slice(0, 3);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/bootcamps", search: query ? { q: query } : {} });
  };

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-8 pt-4 sm:pb-12">
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-70" />
        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-6">
            <ScrollReveal>
              <h1 className="text-[38px] font-bold uppercase leading-[1.02] tracking-tight text-[var(--primary)] sm:text-[52px] lg:text-[56px]">
                Shaping minds,
                <br />
                building futures
                <br />
                through smarter learning
              </h1>
              <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-muted-foreground">
                {SITE.description} Summer bootcamps in coding, AI, and life skills for the next
                generation of Ethiopian creators.
              </p>

              <form onSubmit={handleSearch} className="mt-8 flex max-w-md overflow-hidden rounded-full glass-panel p-1.5">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search bootcamps, tracks, ages…"
                  className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  className="btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-sm"
                >
                  <Search size={15} /> Search
                </button>
              </form>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {TESTIMONIALS.slice(0, 4).map((t) => (
                    <img
                      key={t.name}
                      src={t.avatar}
                      alt=""
                      className="h-9 w-9 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">300+</span> learners already joined
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12} direction="right">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[var(--accent)]/20 to-transparent blur-2xl" />
                <img
                  src={IMAGES.heroStudent}
                  alt="Sophor student with graduation cap"
                  className="relative h-[380px] w-full rounded-3xl border border-white/50 object-cover shadow-[0_20px_60px_rgba(30,80,180,0.2)] sm:h-[460px]"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Hero feature cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {HERO_FEATURES.map((f, i) => (
              <ScrollReveal key={f.title} delay={0.05 * i}>
                <GlassCard className="p-6">
                  <FeatureIcon name={f.icon} />
                  <h3 className="mt-4 text-base font-bold text-[var(--primary)]">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* STAT STRIP */}
      <Section tone="glass" className="py-12 sm:py-16">
        <div className="grid grid-cols-3 gap-6 text-center">
          {[
            { n: "300+", l: "Students trained" },
            { n: "12", l: "Industry mentors" },
            { n: "6", l: "Bootcamp tracks" },
          ].map((s, i) => (
            <ScrollReveal key={s.l} delay={i * 0.06}>
              <div className="font-display text-4xl font-bold text-[var(--primary)] sm:text-5xl">
                {s.n}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.l}</div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* LAB ACADEMY */}
      <Section eyebrow="Sophor Academy" title="Shaping the future of learning with hands-on labs">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <img
              src={IMAGES.classroom}
              alt="Students learning to code in a bright classroom"
              className="h-[320px] w-full rounded-3xl border border-white/50 object-cover shadow-lg sm:h-[400px]"
            />
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.1}>
            <p className="text-[17px] leading-relaxed text-muted-foreground">
              Every cohort blends structured curriculum with project sprints. Learners move from
              fundamentals to shipping real products — with mentors, peer squads, and Demo Day on
              the calendar.
            </p>
            <Link
              to="/bootcamps"
              className="mt-6 inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] hover:underline"
            >
              Explore all tracks <ArrowRight size={15} />
            </Link>
          </ScrollReveal>
        </div>
      </Section>

      {/* VALUE PROPS */}
      <Section tone="muted" eyebrow="Why Sophor" title="Built for builders at every stage">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.05}>
              <GlassCard className="p-6">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-[var(--accent)] text-white">
                  <v.icon size={18} strokeWidth={2} />
                </div>
                <h3 className="mt-4 text-sm font-bold text-[var(--primary)]">{v.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{v.desc}</p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* VALUES */}
      <Section
        eyebrow="Our approach"
        title="More than code"
        subtitle="We blend technical skills with the human skills that turn learners into leaders."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.05}>
              <GlassCard className="p-7">
                <FeatureIcon name={v.icon} />
                <h3 className="mt-5 text-lg font-bold text-[var(--primary)]">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* FEATURED BOOTCAMPS */}
      <Section
        tone="muted"
        eyebrow="Bootcamps"
        title="Pick your track"
        subtitle="From first-time coders to AI tinkerers — there is a squad for every age."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((c, i) => (
            <ScrollReveal key={c.id} delay={i * 0.06}>
              <CourseCard course={c} />
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="mt-10 text-center">
          <Link
            to="/bootcamps"
            className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
          >
            See all bootcamps <ArrowRight size={14} />
          </Link>
        </ScrollReveal>
      </Section>

      {/* LEARNING MOMENTS — themed photos */}
      <Section eyebrow="Campus life" title="Real moments from our academy">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { src: IMAGES.graduation, title: "Graduation & Demo Day", cat: "Graduation" },
            { src: IMAGES.classroom, title: "Coding classroom", cat: "Coding Classroom" },
            { src: IMAGES.lifeSkills, title: "Life skills session", cat: "Life Skills" },
            { src: IMAGES.groupProject, title: "Group capstone project", cat: "Group Projects" },
          ].map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.06}>
              <Link to="/gallery" className="group block">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-white/50 shadow-md">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {item.cat}
                </div>
                <div className="mt-1 text-sm font-semibold text-[var(--primary)]">{item.title}</div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* GALLERY TEASER */}
      <Section tone="muted" eyebrow="Gallery" title="Inside the room">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {GALLERY.slice(0, 4).map((g, i) => (
            <ScrollReveal key={g.id} delay={i * 0.04}>
              <div className="aspect-square overflow-hidden rounded-2xl border border-white/50 shadow-sm">
                <img
                  src={g.src}
                  alt={g.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-[1.04]"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="mt-8 text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
          >
            View full gallery <ArrowRight size={14} />
          </Link>
        </ScrollReveal>
      </Section>

      {/* TESTIMONIALS */}
      <Section eyebrow="Voices" title="300+ happy learners">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <ScrollReveal>
            <p className="text-[17px] leading-relaxed text-muted-foreground">
              Families, alumni, and partners share how Sophor changed the way their kids learn —
              from first line of code to Demo Day on stage.
            </p>
            <Link
              to="/gallery"
              className="btn-primary mt-6 inline-flex items-center gap-1.5 px-6 py-3 text-sm"
            >
              Read success stories <ArrowUpRight size={15} />
            </Link>
          </ScrollReveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TESTIMONIALS.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.04}>
                <div className="overflow-hidden rounded-xl border-2 border-[var(--accent)]/30 bg-[var(--accent)]/5 p-1">
                  <img src={t.avatar} alt={t.name} className="aspect-square w-full object-cover" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.06}>
              <GlassCard className="p-7">
                <blockquote className="text-[16px] leading-relaxed">"{t.quote}"</blockquote>
                <figcaption className="mt-5 text-sm">
                  <div className="font-bold text-[var(--primary)]">{t.name}</div>
                  <div className="text-muted-foreground">{t.role}</div>
                </figcaption>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <ScrollReveal>
          <GlassCard className="p-12 text-center sm:p-16">
            <h2 className="text-[36px] font-bold uppercase leading-[1.05] tracking-tight text-[var(--primary)] sm:text-[48px]">
              Summer is short.
              <br />
              Skills are forever.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-[17px] text-muted-foreground">
              Limited seats per cohort. Reserve yours before the squad fills up.
            </p>
            <Link
              to="/register"
              className="btn-primary mt-8 inline-flex items-center gap-1.5 px-8 py-3.5 text-[15px]"
            >
              Start enrollment <ArrowUpRight size={16} />
            </Link>
          </GlassCard>
        </ScrollReveal>
      </Section>
    </>
  );
}
