"use client";

import Link from "next/link";
import { ArrowRight } from 'lucide-react';
import { projects } from "@/lib/data";
import { ProjectCard } from "@/components/ui/project-card";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";

export function Projects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="section-padding bg-background">
      <div className="container-max">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-400 uppercase tracking-widest">
            Portfolio
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
            Things I&apos;ve built
            <br />
            <span className="text-gradient">that I&apos;m proud of</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            A selection of projects ranging from open-source libraries to
            full-stack SaaS products.
          </p>
        </ScrollReveal>

        {/* Featured project (first one) */}
        {featured[0] && (
          <ScrollReveal className="mb-8">
            <ProjectCard project={featured[0]} featured />
          </ScrollReveal>
        )}

        {/* Grid of remaining featured */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {featured.slice(1).map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* View all CTA */}
        <ScrollReveal className="text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-border hover:border-indigo-500/50 bg-card hover:bg-accent text-foreground font-semibold transition-all duration-200 hover:-translate-y-0.5 group"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
