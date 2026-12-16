"use client";

import { useState } from "react";
import { ArrowUpRight, Eye } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCard } from "@/components/ui/AnimationSystem";
import { ACADEMIC_PROJECTS, PROJECTS } from "@/constants/data";
import type { Project } from "@/types";
import { ProjectDetailsModal } from "./ProjectDetailsModal";
import { ProjectVisual } from "./ProjectVisual";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <AnimatedCard delay={(index % 2) * 0.06}>
      <article className="glass-panel group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl p-4 sm:p-5">
        <ProjectVisual project={project} />
        <div className="flex flex-1 flex-col pt-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              {project.context && (
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                  {project.context}
                </p>
              )}
              <h3 className="mt-1 break-words font-[family-name:var(--font-display)] text-xl font-semibold">
                {project.name}
              </h3>
            </div>
            {project.duration && (
              <span className="rounded-full border border-[var(--color-border)] px-2.5 py-1 text-[10px] text-[var(--color-text-muted)]">
                {project.duration}
              </span>
            )}
          </div>
          <p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">
            {project.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-2.5 py-1 text-[10px] text-[var(--color-text-muted)]"
              >
                {technology}
              </li>
            ))}
          </ul>

          <ul className="mt-4 space-y-2 text-xs leading-5 text-[var(--color-text-muted)]">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            {project.backendGithub && (
              <a href={project.backendGithub} target="_blank" rel="noreferrer" className="project-action">
                <FaGithub size={14} aria-hidden="true" /> Backend Code
              </a>
            )}
            {project.frontendGithub && (
              <a href={project.frontendGithub} target="_blank" rel="noreferrer" className="project-action">
                <FaGithub size={14} aria-hidden="true" /> Frontend Code
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="project-action">
                <FaGithub size={14} aria-hidden="true" /> GitHub
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="project-action project-action-primary">
                Live Demo <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            <button type="button" onClick={() => setDetailsOpen(true)} className="project-action">
              <Eye size={14} aria-hidden="true" /> View Details
            </button>
          </div>
        </div>
      </article>
      <ProjectDetailsModal project={project} open={detailsOpen} onClose={() => setDetailsOpen(false)} />
    </AnimatedCard>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          index="03."
          label="projects"
          title="Selected projects"
          description="Full-stack applications, backend services and technical projects built with Java and modern web technologies."
        />

        <div className="grid min-w-0 gap-5 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <div className="mt-14">
          <h3 className="mb-5 text-xl font-semibold">Academic project</h3>
          <div className="grid min-w-0 gap-5 lg:grid-cols-2">
            {ACADEMIC_PROJECTS.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
