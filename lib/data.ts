export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  github?: string;
  live?: string;
  featured: boolean;
  year: string;
}

export interface Skill {
  name: string;
  level: "Expert" | "Advanced" | "Intermediate";
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const siteConfig = {
  name: "Alex Rivera",
  title: "Full-Stack Developer & UI Engineer",
  email: "alex@alexrivera.dev",
  bio: "I'm a full-stack developer with 5+ years of experience crafting high-performance web applications. I specialize in React, Next.js, and Node.js — turning complex problems into elegant, user-friendly solutions. When I'm not coding, I'm exploring new design systems or contributing to open source.",
  shortBio: "Full-stack developer passionate about building beautiful, performant web experiences.",
  location: "San Francisco, CA",
  github: "https://github.com/alexrivera",
  linkedin: "https://linkedin.com/in/alexrivera",
  twitter: "https://twitter.com/alexrivera",
  stats: [
    { label: "Years Experience", value: "5+" },
    { label: "Projects Shipped", value: "40+" },
    { label: "Open Source Stars", value: "2.1k" },
    { label: "Happy Clients", value: "30+" },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: "Expert" },
      { name: "Next.js", level: "Expert" },
      { name: "TypeScript", level: "Expert" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "Framer Motion", level: "Advanced" },
      { name: "Vue.js", level: "Advanced" },
      { name: "GraphQL", level: "Advanced" },
      { name: "Three.js", level: "Intermediate" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: "Expert" },
      { name: "PostgreSQL", level: "Expert" },
      { name: "Prisma", level: "Advanced" },
      { name: "Redis", level: "Advanced" },
      { name: "REST APIs", level: "Expert" },
      { name: "tRPC", level: "Advanced" },
      { name: "Python", level: "Intermediate" },
      { name: "MongoDB", level: "Advanced" },
    ],
  },
  {
    category: "Tools & DevOps",
    skills: [
      { name: "Git & GitHub", level: "Expert" },
      { name: "Docker", level: "Advanced" },
      { name: "Vercel", level: "Expert" },
      { name: "AWS", level: "Intermediate" },
      { name: "CI/CD", level: "Advanced" },
      { name: "Figma", level: "Advanced" },
      { name: "Vitest", level: "Advanced" },
      { name: "Playwright", level: "Intermediate" },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "nexus-dashboard",
    title: "Nexus Dashboard",
    description:
      "A real-time analytics dashboard for SaaS businesses with live charts, user segmentation, and revenue tracking.",
    longDescription:
      "Nexus Dashboard is a comprehensive analytics platform built for modern SaaS companies. It provides real-time insights into user behavior, revenue metrics, and product performance. The dashboard features live WebSocket-powered charts, customizable widgets, and an intuitive drag-and-drop layout editor. Built with Next.js 14, Prisma, and PostgreSQL, it handles millions of events per day with sub-second query performance thanks to Redis caching and optimized database indexes. The UI was designed from scratch in Figma with a focus on data density and readability.",
    image: "/images/nexus-analytics-dashboard-saas.jpg",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Prisma", "Recharts"],
    github: "https://github.com/alexrivera/nexus-dashboard",
    live: "https://nexus-dashboard.vercel.app",
    featured: true,
    year: "2024",
  },
  {
    slug: "orbit-ui",
    title: "Orbit UI",
    description:
      "An open-source React component library with 60+ accessible, themeable components built on Radix UI primitives.",
    longDescription:
      "Orbit UI is a production-ready React component library that prioritizes accessibility, customization, and developer experience. It ships 60+ components built on top of Radix UI primitives, fully typed with TypeScript, and styled with CSS variables for effortless theming. The library includes a Storybook documentation site, automated visual regression tests with Playwright, and a CLI tool for scaffolding new components. It has been adopted by 15+ teams and accumulated over 1,200 GitHub stars since its launch.",
    image: "/images/orbit-ui-component-library-react.jpg",
    tags: ["React", "TypeScript", "Radix UI", "Storybook", "Rollup", "CSS Variables"],
    github: "https://github.com/alexrivera/orbit-ui",
    live: "https://orbit-ui.dev",
    featured: true,
    year: "2024",
  },
  {
    slug: "threadly",
    title: "Threadly",
    description:
      "A social platform for developers to share code snippets, discuss tech, and build their personal brand.",
    longDescription:
      "Threadly is a developer-focused social platform that combines the best of Twitter and GitHub Gist. Users can share syntax-highlighted code snippets, start technical discussions, follow other developers, and build a portfolio of their best work. The platform features a custom rich-text editor with code block support, real-time notifications via Server-Sent Events, and a recommendation engine that surfaces relevant content based on your tech stack. Built with Next.js App Router, tRPC, and PlanetScale.",
    image: "/images/threadly-social-platform-developers.jpg",
    tags: ["Next.js", "tRPC", "PlanetScale", "Tailwind CSS", "NextAuth"],
    github: "https://github.com/alexrivera/threadly",
    live: "https://threadly.app",
    featured: true,
    year: "2023",
  },
  {
    slug: "codeflow",
    title: "CodeFlow",
    description:
      "A browser-based collaborative code editor with real-time sync, AI code completion, and one-click deployment.",
    longDescription:
      "CodeFlow is a fully-featured browser IDE that enables teams to write, review, and deploy code together in real time. It leverages Yjs CRDTs for conflict-free collaborative editing, Monaco Editor for a VS Code-like experience, and OpenAI's API for intelligent code suggestions. Users can spin up isolated Docker containers for code execution, share live sessions via URL, and deploy directly to Vercel or Railway with a single click. The project was built as a 48-hour hackathon entry and later evolved into a full product.",
    image: "/images/codeflow-browser-collaborative-editor.jpg",
    tags: ["React", "Monaco Editor", "Yjs", "WebSockets", "Docker", "OpenAI"],
    github: "https://github.com/alexrivera/codeflow",
    live: "https://codeflow.dev",
    featured: false,
    year: "2023",
  },
  {
    slug: "pulse-finance",
    title: "Pulse Finance",
    description:
      "Personal finance tracker with AI-powered spending insights, budget forecasting, and bank sync via Plaid.",
    longDescription:
      "Pulse Finance is a personal finance management app that connects to your bank accounts via Plaid, automatically categorizes transactions, and uses machine learning to identify spending patterns and forecast future expenses. The app features a beautiful dashboard with interactive charts, customizable budget envelopes, recurring transaction detection, and weekly email digests. It was built with a focus on privacy — all sensitive data is encrypted at rest and the ML models run entirely on-device using TensorFlow.js.",
    image: "/images/pulse-finance-personal-budget-tracker.jpg",
    tags: ["Next.js", "Plaid API", "TensorFlow.js", "Prisma", "Stripe"],
    github: "https://github.com/alexrivera/pulse-finance",
    live: "https://pulse-finance.app",
    featured: false,
    year: "2023",
  },
  {
    slug: "devlog",
    title: "DevLog",
    description:
      "A minimalist blogging platform for developers with MDX support, syntax highlighting, and newsletter integration.",
    longDescription:
      "DevLog is a blazing-fast blogging platform purpose-built for developers who want to share their knowledge without the bloat of traditional CMS platforms. It supports MDX for rich interactive content, Shiki for beautiful syntax highlighting in 100+ languages, and integrates with ConvertKit for newsletter subscriptions. The platform generates fully static pages at build time for maximum performance, scores 100/100 on Lighthouse, and includes an RSS feed, sitemap, and structured data for SEO. Open-source and self-hostable.",
    image: "/images/devlog-developer-blogging-platform-mdx.jpg",
    tags: ["Next.js", "MDX", "Shiki", "ConvertKit", "Vercel"],
    github: "https://github.com/alexrivera/devlog",
    live: "https://devlog.alexrivera.dev",
    featured: false,
    year: "2022",
  },
];
