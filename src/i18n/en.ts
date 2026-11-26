import type { Translations } from "./types";

export const en: Translations = {
  lang: "en",
  meta: {
    defaultTitle: "Software Engineer",
    description:
      "Fernando Urzúa — Software Engineer focused on backend architecture, storage systems, and high-performance web applications (.NET, Go, TypeScript).",
    locale: "en_US",
  },
  nav: {
    experience: "Experience",
    projects: "Projects",
    stack: "Stack",
    languageLabel: "Switch language",
  },
  hero: {
    badge: "Software Engineer @ Haulmer · Chile",
    greeting: "Hi, I'm",
    role: "Software Engineer · Backend, Systems & Full-Stack",
    bio: "Computer Science Engineer focused on backend architecture, data storage systems, and high-performance web applications. Currently building payment infrastructure at Haulmer (.NET / Next.js) and crafting CLI tools and systems in Go.",
    ctaContact: "LinkedIn",
    ctaGithub: "GitHub",
    ctaLinkedin: "LinkedIn",
  },
  experience: {
    title: "Experience",
    subtitle: "Production engineering, applied systems research, and teaching.",
    items: [
      {
        role: "Software Engineer L1",
        company: "Haulmer · Promoted from IT Intern (Mar 2026)",
        period: "Jan 2026 — Present",
        location: "Chile",
        highlights: [
          "Full-stack development (.NET / Next.js) of internal tools for the Payments team—covering payment workflow operations, merchant accounts, reporting, and blacklists—significantly reducing incoming support tickets.",
          "Integrated data workflows across Azure SQL Server, MongoDB, and Redis to power reliable, low-latency internal operations.",
          "Designed and built a configurable bridge service on Azure Service Bus to consume, sanitize, and forward events from a PCI environment to a non-PCI environment across multiple inputs and outputs.",
        ],
        stack: [
          "C# / .NET",
          "ASP.NET Core",
          "EF Core",
          "Next.js",
          "TypeScript",
          "Azure Service Bus",
          "Azure SQL Server",
          "MongoDB",
          "Redis",
        ],
      },
      {
        role: "Research Assistant",
        company: "Universidad de Talca — FONDECYT Project",
        period: "Aug 2025 — Jun 2026",
        location: "Maule Region, Chile",
        highlights: [
          "Designed and built a disk-based persistent storage layer from scratch using RocksDB and Java (graph-storage) for PathDB, a graph database engine focused on Regular Path Queries (RPQs).",
          "Extended an in-memory engine to secondary storage using specialized Column Families, manual binary serialization, write batching, and hybrid caching.",
          "Benchmarked 5 storage engines (RocksDB, Sparksee, MapDB, PostgreSQL, and Neo4j) on LDBC SNB graphs scaling up to SF10 (27M nodes and 170M edges).",
        ],
        stack: ["Java", "RocksDB", "PostgreSQL", "Neo4j", "Python", "Linux"],
      },
      {
        role: "Database Design Teaching Assistant",
        company: "Universidad de Talca",
        period: "Jul 2023 — Dec 2025",
        location: "Maule Region, Chile",
        highlights: [
          "Teaching and grading support across 5 semesters covering entity-relationship modeling, normalization, relational algebra, physical design, and SQL query optimization.",
        ],
        stack: ["SQL", "PostgreSQL", "Data Modeling", "Query Optimization"],
      },
    ],
  },
  projects: {
    title: "Projects",
    subtitle: "Systems, CLI tools, and applications built through research and personal work.",
    otherTitle: "Other projects & experiments",
    toolsLabel: "Stack",
    readMore: "Learn more",
    viewRepo: "View source",
    viewDemo: "Live demo",
    backHome: "Back to home",
  },
  stack: {
    title: "Tech Stack",
    subtitle: "Technologies I use in production and personal projects.",
    categories: [
      {
        id: "backend",
        title: "Backend & Systems",
        description:
          "REST APIs, transactional services, async messaging, and compiled CLI utilities.",
        items: [
          "C# / .NET",
          "ASP.NET Core",
          "EF Core",
          "Go",
          "Azure Service Bus",
        ],
      },
      {
        id: "frontend",
        title: "Frontend & Web",
        description:
          "Web apps and operational dashboards built for performance and maintainability.",
        items: [
          "TypeScript",
          "Next.js",
          "React",
          "Svelte",
          "Astro",
          "Tailwind CSS",
        ],
      },
      {
        id: "data",
        title: "Databases & Storage",
        description:
          "Relational and document modeling, distributed caching, and disk-based key-value engines.",
        items: [
          "Azure SQL Server",
          "PostgreSQL",
          "MongoDB",
          "Redis",
          "RocksDB",
        ],
      },
      {
        id: "infra",
        title: "Cloud, Infrastructure & DevOps",
        description:
          "Cloud services, containers, CI/CD pipelines, edge serverless runtimes, and Linux systems.",
        items: [
          "Azure",
          "GNU/Linux",
          "Docker",
          "GitHub Actions",
          "Cloudflare Workers",
          "Git",
        ],
      },
    ],
  },
  footer: {
    tagline: "Building reliable, fast, and maintainable software.",
    rights: "All rights reserved.",
  },
  notFound: {
    title: "Page not found",
    heading: "404",
    message: "The page you are looking for does not exist or has been moved.",
    backHome: "Back to home",
  },
};
