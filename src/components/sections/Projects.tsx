import { useState } from "react";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "Multi AI",
    subtitle: "AI SaaS Toolbox",
    description:
      "An AI-powered SaaS platform used by 650+ people to edit images, review resumes with AI, and generate blog content. Built with React, Node.js, Gemini API, and OpenAI.",
    details: [
      "Image editing, résumé feedback, and blog generation are available in one dashboard.",
      "The React interface drives the tools and the Node.js backend connects them to Gemini and OpenAI.",
    ],
    tags: ["React", "Node.js", "Gemini API", "OpenAI", "Tailwind CSS"],
    category: "AI",
    featured: true,
    live: "https://multi-ai.vercel.app",
    github: "https://github.com/mr-kunal-07/",
    stats: [
      { label: "Active Users", value: "650+" },
      { label: "AI Tools", value: "3+" },
    ],
    accent: "from-neutral-500/10 to-neutral-700/5",
  },
  {
    id: 2,
    title: "Oohpoint Platform",
    subtitle: "Founding Engineer · Full Stack",
    description:
      "Contributed as a Founding Engineer building scalable web infrastructure for an out-of-home advertising platform. Architected core APIs and dashboards used in production.",
    details: [
      "Built dashboard features for out-of-home advertising campaigns.",
      "Designed REST APIs that served campaign data to production tools.",
    ],
    tags: ["React", "TypeScript", "Node.js", "REST API", "MongoDB"],
    category: "Full Stack",
    featured: true,
    live: "https://www.oohpoint.com",
    github: null,
    stats: [
      { label: "Role", value: "Founding Eng." },
      { label: "Scale", value: "Production" },
    ],
    accent: "from-neutral-400/10 to-neutral-600/5",
  },
  {
    id: 3,
    title: "KodxMedia",
    subtitle: "Media & Tech Studio",
    description:
      "A personal media and tech studio website showcasing creative and technical services. Built as a professional brand presence for digital and design-focused work.",
    details: [
      "Built a public-facing site that introduces the studio’s creative and technical services.",
      "Used Next.js and Tailwind CSS for the site and its visual presentation.",
    ],
    tags: ["React", "Tailwind CSS", "Next.js"],
    category: "Frontend",
    featured: false,
    live: "https://www.kodxmedia.site",
    github: "https://github.com/mr-kunal-07/",
    stats: [
      { label: "Type", value: "Studio" },
      { label: "Stack", value: "Next.js" },
    ],
    accent: "from-neutral-300/10 to-neutral-500/5",
  },
  {
    id: 5,
    title: "StudyZone",
    subtitle: "Educational Platform",
    description:
      "A real-world educational website offering a comprehensive learning experience for users. Fully responsive, developed using HTML, CSS, and JavaScript with a content-first approach.",
    details: [
      "Built the learning site with responsive layouts for both phones and larger screens.",
      "Implemented the interface in HTML, CSS, and JavaScript without a frontend framework.",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Frontend",
    featured: false,
    live: null,
    github: "https://github.com/mr-kunal-07/StudyZone",
    stats: [
      { label: "Type", value: "Ed-Tech" },
      { label: "Stack", value: "Vanilla JS" },
    ],
    accent: "from-neutral-500/10 to-neutral-300/5",
  },
  {
    id: 8,
    title: "Aptos Blockchain DApp",
    subtitle: "Web3 · #1 Rank among 1000+",
    description:
      "A decentralized application built on the Aptos blockchain during RiseIn's bootcamp — secured 1st place among 1000+ participants. Covers smart contract interaction and Move language fundamentals.",
    details: [
      "Built the DApp during the RiseIn Aptos bootcamp, where it placed first among more than 1,000 participants.",
      "Used React for the interface and explored how it interacts with Aptos smart contracts written in Move.",
    ],
    tags: ["Aptos", "Move", "React", "Web3"],
    category: "Web3",
    featured: false,
    live: null,
    github: "https://github.com/mr-kunal-07/",
    stats: [
      { label: "Rank", value: "#1" },
      { label: "Participants", value: "1000+" },
    ],
    accent: "from-neutral-300/10 to-neutral-500/5",
  },
];

const CATEGORIES = ["All", "AI", "Full Stack", "Web3", "Frontend"];

type Project = (typeof PROJECTS)[number];

function ProjectCard({ project }: { project: Project }) {
  const titleId = `project-title-${project.id}`;
  return (
    <article
      aria-labelledby={titleId}
      className="project-card relative isolate flex min-w-0 flex-col gap-4 rounded-xl border border-border bg-card p-6"
    >
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-gradient-to-br ${project.accent}`} />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="tag-pill mb-2">{project.category}</span>
          <h3 id={titleId} className={project.featured ? "text-xl font-bold" : "text-lg font-bold"}>
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-muted-foreground">{project.subtitle}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="project-link flex h-11 w-11 items-center justify-center rounded-full border border-border bg-secondary text-foreground"
            >
              <Github size={17} aria-hidden="true" />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${project.title} live site`}
              className="project-link flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background"
            >
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>

      <dl className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-3">
        {project.stats.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="font-semibold text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      <details className="project-details mt-auto border-t border-border">
        <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-sm text-sm font-semibold">
          Project details <span className="sr-only">for {project.title}</span>
          <ChevronDown className="project-chevron shrink-0" size={17} aria-hidden="true" />
        </summary>
        <ul className="project-detail-copy list-disc space-y-2 pb-3 pl-5 text-sm leading-relaxed text-muted-foreground">
          {project.details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
      </details>

      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => <span key={tag} className="tag-pill">{tag}</span>)}
      </div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState("All");
  const [hasFiltered, setHasFiltered] = useState(false);
  const projects = active === "All" ? PROJECTS : PROJECTS.filter((project) => project.category === active);
  const featured = projects.filter((project) => project.featured);
  const compact = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section-container" aria-labelledby="projects-heading">
      <h2 className="section-title" id="projects-heading">
        <span className="gradient-text">Projects</span>
      </h2>
      <div aria-hidden="true" className="mb-4 mt-2 h-0.5 w-24 bg-gradient-to-r from-foreground/50 to-transparent" />
      <p className="section-subtitle">Explore the tools, features, and technical decisions behind my work.</p>

      <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => {
              setActive(category);
              setHasFiltered(true);
            }}
            className={`min-h-11 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${active === category ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"}`}
          >
            {category}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{projects.length} {projects.length === 1 ? "project" : "projects"} shown</p>
      <div key={active} className={hasFiltered ? "project-list enter-motion space-y-4" : "project-list space-y-4"}>
        {featured.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            {featured.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        )}
        {compact.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {compact.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        )}
      </div>
      <div className="mt-10 flex justify-center">
        <a
          href="https://github.com/mr-kunal-07/"
          target="_blank"
          rel="noreferrer"
          className="hero-button-outline min-h-11"
        >
          <Github size={16} aria-hidden="true" />
          View all repositories on GitHub
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
