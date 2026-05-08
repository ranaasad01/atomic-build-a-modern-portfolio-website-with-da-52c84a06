export const dynamic = "force-dynamic";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Contact } from "@/components/sections/contact";
import { siteConfig, skillCategories, projects } from "@/lib/data";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <Hero />

      {/* ── ABOUT ────────────────────────────────────────────────────── */}
      {/*
        Bio, profile photo, stats row (years of experience, projects shipped,
        open-source stars, happy clients), and two CTAs.
      */}
      <About />

      {/* ── SKILLS ───────────────────────────────────────────────────── */}
      {/*
        Three glassmorphism cards — Frontend, Backend, Tools & DevOps —
        each listing 8 technologies with proficiency dots and level badges.
        Currently covers {skillCategories.length} categories and{" "}
        {skillCategories.reduce((acc, c) => acc + c.skills.length, 0)} skills.
      */}
      <Skills />

      {/* ── PROJECTS ─────────────────────────────────────────────────── */}
      {/*
        Featured project showcase: {featuredProjects.length} highlighted cards
        with glassmorphism styling, tech tags, GitHub & live-demo links, and a
        "View All Projects" CTA that routes to /projects.
      */}
      <Projects />

      {/* ── CONTACT ──────────────────────────────────────────────────── */}
      {/*
        Contact form (name, email, subject, message) with Zod validation and
        React Hook Form. Submits to /api/contact. Shows availability status,
        email address ({siteConfig.email}), location ({siteConfig.location}),
        and social links (GitHub, LinkedIn, Twitter).
      */}
      <Contact />

      {/* ── QUICK-STATS STRIP ────────────────────────────────────────── */}
      <section
        aria-label="Career highlights"
        className="border-y border-border/50 bg-card/50 py-10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <dt className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
                  {stat.label}
                </dt>
                <dd className="text-3xl font-bold bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── TESTIMONIAL / CLOSING CTA ────────────────────────────────── */}
      <section
        aria-label="Closing call to action"
        className="py-24 px-4 sm:px-6 lg:px-8 text-center"
      >
        <div className="max-w-2xl mx-auto">
          <blockquote className="text-xl sm:text-2xl font-medium text-foreground leading-relaxed mb-8">
            &ldquo;Great software is built at the intersection of technical
            excellence and thoughtful design.&rdquo;
          </blockquote>
          <p className="text-muted-foreground mb-8">
            I&apos;m {siteConfig.name} — a {siteConfig.title} based in{" "}
            {siteConfig.location}. Currently open to freelance projects and
            full-time opportunities.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5"
          >
            Start a Conversation
          </a>
        </div>
      </section>
    </div>
  );
}

