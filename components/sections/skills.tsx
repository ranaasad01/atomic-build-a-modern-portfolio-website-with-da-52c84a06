"use client";

import { skillCategories } from "@/lib/data";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";

const levelColors = {
  Expert: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
  Advanced: "bg-violet-500/15 text-violet-400 border-violet-500/30",
  Intermediate: "bg-blue-500/15 text-blue-400 border-blue-500/30",
};

const levelDots = {
  Expert: 3,
  Advanced: 2,
  Intermediate: 1,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="section-padding bg-gradient-to-b from-background via-indigo-950/5 to-background"
    >
      <div className="container-max">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-400 uppercase tracking-widest">
            Tech Stack
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
            Tools I work with
            <br />
            <span className="text-gradient">every day</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            A curated selection of technologies I&apos;ve mastered over 5+ years
            of building production applications.
          </p>
        </ScrollReveal>

        {/* Skill categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((category, catIdx) => (
            <ScrollReveal key={category.category} delay={catIdx * 0.1}>
              <div className="h-full p-6 rounded-2xl border border-border/50 bg-card hover:border-indigo-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5">
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center">
                    <span className="text-xs font-bold text-indigo-400">
                      {catIdx + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground">
                    {category.category}
                  </h3>
                </div>

                {/* Skills list */}
                <StaggerContainer className="space-y-3" staggerDelay={0.05}>
                  {category.skills.map((skill) => (
                    <StaggerItem key={skill.name}>
                      <div className="flex items-center justify-between group">
                        <div className="flex items-center gap-2.5">
                          {/* Level dots */}
                          <div className="flex gap-0.5">
                            {[1, 2, 3].map((dot) => (
                              <div
                                key={dot}
                                className={
                                  "w-1.5 h-1.5 rounded-full transition-colors " +
                                  (dot <= levelDots[skill.level]
                                    ? "bg-indigo-400"
                                    : "bg-border")
                                }
                              />
                            ))}
                          </div>
                          <span className="text-sm font-medium text-foreground">
                            {skill.name}
                          </span>
                        </div>
                        <span
                          className={
                            "text-xs px-2 py-0.5 rounded-full border font-medium " +
                            levelColors[skill.level]
                          }
                        >
                          {skill.level}
                        </span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom note */}
        <ScrollReveal delay={0.3} className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Always learning — currently exploring{" "}
            <span className="text-indigo-400 font-medium">Rust</span>,{" "}
            <span className="text-indigo-400 font-medium">WebAssembly</span>,
            and{" "}
            <span className="text-indigo-400 font-medium">AI/ML integration</span>.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
