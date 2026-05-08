"use client";

import { motion } from "framer-motion";
import { MapPin, Download, ArrowRight } from 'lucide-react';
import { siteConfig } from "@/lib/data";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";

export function About() {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-max">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-400 uppercase tracking-widest">
            About Me
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
            Crafting digital experiences
            <br />
            <span className="text-gradient">with purpose</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <ScrollReveal direction="left">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-indigo-500/20 to-violet-500/20">
                <img
                  src="/images/developer-working-desk-setup.jpg"
                  alt="Alex Rivera working"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-indigo-500/30 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-violet-500/20 rounded-2xl -z-10" />
              {/* Location badge */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-card/90 backdrop-blur-sm border border-border/50 shadow-lg">
                <MapPin className="w-4 h-4 text-indigo-400" />
                <span className="text-sm font-medium">{siteConfig.location}</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal direction="right" delay={0.1}>
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {siteConfig.bio}
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  I believe great software is built at the intersection of
                  technical excellence and thoughtful design. Every line of code
                  I write is guided by a commitment to performance,
                  accessibility, and maintainability.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                {siteConfig.stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i, duration: 0.5 }}
                    className="p-4 rounded-xl border border-border/50 bg-card hover:border-indigo-500/30 transition-colors"
                  >
                    <div className="text-2xl font-bold text-gradient">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
                <button
                  onClick={() => {
                    const el = document.querySelector("#contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border hover:border-indigo-500/50 bg-card hover:bg-accent text-foreground font-semibold transition-all duration-200 hover:-translate-y-0.5"
                >
                  Let&apos;s Talk
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
