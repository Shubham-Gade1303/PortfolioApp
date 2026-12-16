"use client";

import type { Project } from "@/types";

export type ProjectCategory =
  | "All Projects"
  | "Java"
  | "Spring Boot"
  | "Full Stack"
  | "Artificial Intelligence"
  | "Algorithms";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All Projects",
  "Java",
  "Spring Boot",
  "Full Stack",
  "Artificial Intelligence",
  "Algorithms",
];

export function projectMatchesCategory(
  project: Project,
  category: ProjectCategory
) {
  if (category === "All Projects") return true;

  const technologies = project.techStack.map((technology) => technology.toLowerCase());
  if (category === "Java") {
    return technologies.some((technology) => technology === "java" || technology.startsWith("java "));
  }
  if (category === "Spring Boot") {
    return technologies.includes("spring boot");
  }
  if (category === "Full Stack") {
    const hasBackend = technologies.some((technology) =>
      ["spring boot", "spring mvc", "java servlets"].includes(technology)
    );
    const hasFrontend = technologies.some((technology) =>
      ["react", "react.js", "next.js", "html", "html5"].includes(technology)
    );
    return hasBackend && hasFrontend;
  }
  if (category === "Artificial Intelligence") {
    return technologies.some((technology) =>
      ["rag", "anthropic api", "generative ai", "ai agents"].includes(technology)
    );
  }

  return technologies.some((technology) =>
    ["graph algorithms", "data structures", "dijkstra's algorithm"].includes(technology)
  );
}

export function ProjectFilters({
  selected,
  counts,
  onSelect,
}: {
  selected: ProjectCategory;
  counts: Record<ProjectCategory, number>;
  onSelect: (category: ProjectCategory) => void;
}) {
  return (
    <div className="project-filters" role="group" aria-label="Filter projects by category">
      {PROJECT_CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          className={`project-filter${selected === category ? " is-active" : ""}`}
          aria-pressed={selected === category}
          onClick={() => onSelect(category)}
        >
          {category}
          <span>{counts[category]}</span>
        </button>
      ))}
    </div>
  );
}
