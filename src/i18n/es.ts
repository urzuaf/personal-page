import type { Translations } from "./types";

export const es: Translations = {
  lang: "es",
  meta: {
    defaultTitle: "Software Engineer",
    description:
      "Fernando Urzúa — Ingeniero de Software enfocado en backend, sistemas de almacenamiento y aplicaciones web de alto rendimiento (.NET, Go, TypeScript).",
    locale: "es_CL",
  },
  nav: {
    experience: "Experiencia",
    projects: "Proyectos",
    stack: "Stack",
    languageLabel: "Cambiar idioma",
  },
  hero: {
    badge: "Software Engineer @ Haulmer · Chile",
    greeting: "Hola, soy",
    role: "Software Engineer · Backend, Systems & Full-Stack",
    bio: "Ingeniero Civil en Computación enfocado en arquitectura backend, sistemas de almacenamiento de datos y aplicaciones web de alto rendimiento. Actualmente construyo infraestructura de pagos en Haulmer (.NET / Next.js) y desarrollo herramientas CLI y sistemas en Go.",
    ctaContact: "LinkedIn",
    ctaGithub: "GitHub",
    ctaLinkedin: "LinkedIn",
  },
  experience: {
    title: "Experiencia",
    subtitle: "Trayectoria en producción, investigación aplicada y docencia.",
    items: [
      {
        role: "Software Engineer L1",
        company: "Haulmer · Promovido desde IT Intern (mar. 2026)",
        period: "Ene 2026 — Actualidad",
        location: "Chile",
        highlights: [
          "Desarrollo full-stack (.NET / Next.js) de herramientas internas para el equipo de pagos: gestión de flujos de pago, cuentas de comercios, reportería y listas de bloqueo, reduciendo de forma sostenida la carga de tickets de soporte.",
          "Integración de datos sobre Azure SQL Server, MongoDB y Redis para habilitar operaciones internas confiables y de baja latencia.",
          "Diseño e implementación de un servicio bridge configurable sobre Azure Service Bus que consume, sanitiza y reenvía eventos desde un entorno PCI hacia un entorno no-PCI con múltiples entradas y salidas.",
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
        role: "Asistente de Investigación",
        company: "Universidad de Talca — Proyecto FONDECYT",
        period: "Ago 2025 — Jun 2026",
        location: "Región del Maule, Chile",
        highlights: [
          "Diseño e implementación desde cero de una capa de almacenamiento persistente en disco con RocksDB y Java (graph-storage) para PathDB, un motor de grafos orientado a consultas de caminos regulares (RPQs).",
          "Extensión de una arquitectura en memoria hacia almacenamiento secundario usando Column Families especializadas, serialización binaria manual, batching de escritura y caché híbrida.",
          "Benchmark comparativo de 5 motores (RocksDB, Sparksee, MapDB, PostgreSQL y Neo4j) sobre grafos LDBC SNB escalando hasta SF10 (27M de nodos y 170M de aristas).",
        ],
        stack: ["Java", "RocksDB", "PostgreSQL", "Neo4j", "Python", "Linux"],
      },
      {
        role: "Ayudante de Diseño de Bases de Datos",
        company: "Universidad de Talca",
        period: "Jul 2023 — Dic 2025",
        location: "Región del Maule, Chile",
        highlights: [
          "Apoyo docente y evaluación durante 5 semestres en modelamiento entidad-relación, normalización, álgebra relacional, diseño físico y optimización de consultas SQL.",
        ],
        stack: [
          "SQL",
          "PostgreSQL",
          "Modelamiento de Datos",
          "Optimización de Consultas",
        ],
      },
    ],
  },
  projects: {
    title: "Proyectos",
    subtitle: "Sistemas, herramientas CLI y aplicaciones construidas por cuenta propia e investigación.",
    otherTitle: "Otros proyectos y experimentos",
    toolsLabel: "Herramientas",
    readMore: "Saber más",
    viewRepo: "Ver código",
    viewDemo: "Ver en vivo",
    backHome: "Volver al inicio",
  },
  stack: {
    title: "Stack Técnico",
    subtitle: "Tecnologías que uso en producción y proyectos personales.",
    categories: [
      {
        id: "backend",
        title: "Backend & Sistemas",
        description:
          "APIs REST, servicios transaccionales, mensajería asíncrona y herramientas CLI compiladas.",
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
          "Aplicaciones web y paneles operativos con foco en rendimiento y mantenibilidad.",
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
        title: "Bases de Datos & Storage",
        description:
          "Modelamiento relacional y documental, caché distribuida y motores clave-valor en disco.",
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
        title: "Cloud, Infraestructura & DevOps",
        description:
          "Servicios en la nube, contenedores, pipelines CI/CD, edge serverless y sistemas Linux.",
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
    tagline: "Construyendo software confiable, rápido y mantenible.",
    rights: "Todos los derechos reservados.",
  },
  notFound: {
    title: "Página no encontrada",
    heading: "404",
    message: "La página que buscas no existe o fue movida.",
    backHome: "Volver al inicio",
  },
};
