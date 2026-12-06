import React, { memo } from "react";
import AnimatedSection from "@/components/AnimatedSection";

import { SiDocker, SiNodedotjs, SiReact } from "react-icons/si";
import { Code2, Database, Gauge, Layers, Rocket } from "lucide-react";

interface SkillItem {
  label: string;
  color: string;
}

interface SkillCategory {
  category: string;
  headerIcon: React.ReactElement;
  headerColor: string;
  headerBg: string;
  items: SkillItem[];
}

const skill = (label: string, color: string): SkillItem => ({ label, color });

const SKILLS: SkillCategory[] = [
  {
    category: "Core Stack",
    headerIcon: <Rocket size={22} />,
    headerColor: "text-orange-400",
    headerBg: "bg-orange-400/10",
    items: [
      skill("JavaScript", "#F7DF1E"),
      skill("TypeScript", "#3178C6"),
      skill("React JS", "#61DAFB"),
      skill("Next JS", "#FFFFFF"),
      skill("Node JS", "#339933"),
      skill("Express JS", "#CCCCCC"),
      skill("REST APIs", "#6BA539"),
      skill("MongoDB", "#47A248"),
      skill("Git", "#F05032"),
    ],
  },
  {
    category: "Frontend",
    headerIcon: <SiReact size={22} color="#61DAFB" />,
    headerColor: "text-blue-400",
    headerBg: "bg-blue-400/10",
    items: [
      skill("HTML", "#E34F26"),
      skill("CSS", "#1572B6"),
      skill("Tailwind CSS", "#06B6D4"),
      skill("Redux Toolkit", "#764ABC"),
      skill("PWA", "#5A0FC8"),
    ],
  },
  {
    category: "Backend",
    headerIcon: <SiNodedotjs size={22} color="#339933" />,
    headerColor: "text-green-400",
    headerBg: "bg-green-400/10",
    items: [
      skill("REST API Design", "#6BA539"),
      skill("WebSockets", "#848484"),
      skill("Authentication", "#607D8B"),
      skill("Authorization", "#607D8B"),
      skill("JWT", "#D63AFF"),
      skill("OAuth", "#4285F4"),
      skill("Webhooks", "#FF9800"),
    ],
  },
  {
    category: "Cloud & DevOps",
    headerIcon: <SiDocker size={22} color="#2496ED" />,
    headerColor: "text-cyan-400",
    headerBg: "bg-cyan-400/10",
    items: [
      skill("Docker", "#2496ED"),
      skill("Vercel", "#FFFFFF"),
    ],
  },
  {
    category: "Databases",
    headerIcon: <Database size={22} />,
    headerColor: "text-indigo-400",
    headerBg: "bg-indigo-400/10",
    items: [
      skill("Firebase", "#FFCA28"),
      skill("MongoDB", "#47A248"),
      skill("PostgreSQL", "#4169E1"),
    ],
  },
  {
    category: "System Design",
    headerIcon: <Layers size={22} />,
    headerColor: "text-purple-400",
    headerBg: "bg-purple-400/10",
    items: [
      skill("MVC", "#78909C"),
      skill("Event Driven Architecture", "#FFA726"),
      skill("RESTful Architecture", "#6BA539"),
      skill("Scalable Systems", "#42A5F5"),
      skill("Design Patterns", "#8D6E63"),
    ],
  },
  {
    category: "Performance",
    headerIcon: <Gauge size={22} />,
    headerColor: "text-amber-400",
    headerBg: "bg-amber-400/10",
    items: [
      skill("Performance Optimization", "#FFCA28"),
      skill("Lazy Loading", "#42A5F5"),
      skill("Code Splitting", "#FF7043"),
      skill("Image Optimization", "#26C6DA"),
      skill("Caching", "#FF4438"),
      skill("Core Web Vitals", "#4285F4"),
    ],
  },
  {
    category: "Software Engineering",
    headerIcon: <Code2 size={22} />,
    headerColor: "text-violet-400",
    headerBg: "bg-violet-400/10",
    items: [
      skill("Algorithms", "#AB47BC"),
      skill("Data Structures", "#66BB6A"),
      skill("OOP", "#42A5F5"),
      skill("Functional Programming", "#7E57C2"),
      skill("Code Reviews", "#78909C"),
      skill("Documentation", "#8D6E63"),
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

const SectionTitle = () => (
  <AnimatedSection>
    <h2 className="section-title">
      <span className="gradient-text">My Skills</span>
    </h2>
    <div aria-hidden="true" className="mb-8 mt-2 h-0.5 w-24 bg-gradient-to-r from-foreground/50 to-transparent" />
  </AnimatedSection>
);

const SkillItemRow = memo(
  ({ item }: { item: SkillItem }) => (
    <li
      className="text-sm text-muted-foreground flex items-center gap-2
      transition-colors duration-200 group-hover:text-foreground/80"
    >
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: item.color }}
        aria-hidden="true"
      />
      {item.label}
    </li>
  ),
);
SkillItemRow.displayName = "SkillItemRow";

const SkillCard = memo(
  ({ category, index }: { category: SkillCategory; index: number }) => (
    <article
      className="glass-card section-reveal group cursor-default"
      aria-labelledby={`skill-cat-${index}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`w-10 h-10 rounded-lg ${category.headerBg} flex items-center justify-center
          ${category.headerColor} transition-transform duration-300
          group-hover:scale-110 group-hover:rotate-3`}
          aria-hidden="true"
        >
          {category.headerIcon}
        </div>
        <h3
          id={`skill-cat-${index}`}
          className="text-base font-bold text-foreground"
        >
          {category.category}
        </h3>
      </div>

      <ul className="space-y-2" role="list">
        {category.items.map((item) => (
          <SkillItemRow key={item.label} item={item} />
        ))}
      </ul>
    </article>
  ),
);
SkillCard.displayName = "SkillCard";

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────

const Skills = memo(() => (
  <section className="mt-16" aria-label="Skills">
    <SectionTitle />
    <div className="skills-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {SKILLS.map((category, i) => (
        <SkillCard key={category.category} category={category} index={i} />
      ))}
    </div>
  </section>
));

Skills.displayName = "Skills";
export default Skills;
