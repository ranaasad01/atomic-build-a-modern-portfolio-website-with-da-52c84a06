export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from 'lucide-react';
import { projects } from "@/lib/data";
import { ProjectCard } from "@/components/ui/project-card";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A full listing of projects built by Alex Rivera — from open-source libraries to full-stack SaaS products.",
};

export default function ProjectsPage() {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to home
        </Link>

        {/* Header */}
        <div className="mb-12">
          <span className="text-sm font-semibold text-indigo-400 uppercase tracking-widest">
            Portfolio
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-foreground">
            All Projects
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            {projects.length} projects spanning analytics dashboards, developer
            tools, social platforms, and more.
          </p>
        </div>

        {/* Featured */}
        <section className="mb-16">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-6">
            Featured Work
          </h2>
          <div className="space-y-6">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}
          </div>
        </section>

        {/* Other projects */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-6">
            Other Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {other.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
