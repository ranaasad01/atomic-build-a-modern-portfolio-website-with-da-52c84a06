"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Send, Loader2 } from 'lucide-react';
import { contactSchema, ContactFormData } from "@/lib/validations/contact";
import { siteConfig } from "@/lib/data";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useToast } from "@/components/ui/toaster";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to send");

      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. I'll get back to you within 24 hours.",
        variant: "success",
      });
      reset();
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again or email me directly.",
        variant: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="section-padding bg-gradient-to-b from-background via-indigo-950/5 to-background"
    >
      <div className="container-max">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-400 uppercase tracking-widest">
            Contact
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
            Let&apos;s work together
            <br />
            <span className="text-gradient">on something great</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Have a project in mind or just want to chat? I&apos;m always open to
            new opportunities and interesting conversations.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Contact info */}
          <ScrollReveal direction="left" className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">
                Get in touch
              </h3>
              <div className="space-y-4">
                <a
                  href={"mailto:" + siteConfig.email}
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                    <Mail className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Email</div>
                    <div className="text-sm font-medium">{siteConfig.email}</div>
                  </div>
                </a>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Location</div>
                    <div className="text-sm font-medium">{siteConfig.location}</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">
                Follow me
              </h3>
              <div className="flex gap-3">
                {[
                  { href: siteConfig.github, icon: Github, label: "GitHub" },
                  { href: siteConfig.linkedin, icon: Linkedin, label: "LinkedIn" },
                  { href: siteConfig.twitter, icon: Twitter, label: "Twitter" },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability card */}
            <div className="p-5 rounded-2xl border border-green-500/20 bg-green-500/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-semibold text-green-400">
                  Available for work
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Currently open to freelance projects and full-time opportunities.
                Response time is typically within 24 hours.
              </p>
            </div>
          </ScrollReveal>

          {/* Contact form */}
          <ScrollReveal direction="right" delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="p-6 sm:p-8 rounded-2xl border border-border/50 bg-card space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="John Doe"
                    {...register("name")}
                    className={
                      "w-full px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted-foreground/50 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50 " +
                      (errors.name
                        ? "border-red-500/50 focus:ring-red-500/30"
                        : "border-border/50 focus:border-indigo-500/50")
                    }
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="john@example.com"
                    {...register("email")}
                    className={
                      "w-full px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted-foreground/50 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50 " +
                      (errors.email
                        ? "border-red-500/50 focus:ring-red-500/30"
                        : "border-border/50 focus:border-indigo-500/50")
                    }
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Subject <span className="text-red-400">*</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Project inquiry, collaboration, etc."
                  {...register("subject")}
                  className={
                    "w-full px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted-foreground/50 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50 " +
                    (errors.subject
                      ? "border-red-500/50 focus:ring-red-500/30"
                      : "border-border/50 focus:border-indigo-500/50")
                  }
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell me about your project or idea..."
                  {...register("message")}
                  className={
                    "w-full px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted-foreground/50 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none " +
                    (errors.message
                      ? "border-red-500/50 focus:ring-red-500/30"
                      : "border-border/50 focus:border-indigo-500/50")
                  }
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 active:translate-y-0"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
