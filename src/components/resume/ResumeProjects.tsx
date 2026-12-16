import { ArrowUpRight, FolderKanban, Layers3 } from "lucide-react";
import { ACADEMIC_PROJECTS, PROJECTS } from "@/constants/data";
import { ResumeSection } from "./ResumeSection";

export function ResumeProjects() {
  return (
    <ResumeSection title="Featured Projects" icon={FolderKanban}>
      <div className="grid gap-4">
        {[...PROJECTS, ...ACADEMIC_PROJECTS].map((project) => (
          <article key={project.name} className="resume-project-card">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div className="min-w-0">
                <h3 className="text-base font-bold">{project.name}</h3>
                {project.context && (
                  <p className="mt-0.5 text-xs font-medium text-[var(--resume-muted)]">
                    {project.context}
                  </p>
                )}
              </div>
              <p className="mt-2 text-sm leading-6 text-[var(--resume-muted)]">
                {project.description}
              </p>
              {project.duration && (
                <p className="shrink-0 text-xs font-semibold text-[var(--resume-accent)]">
                  {project.duration}
                </p>
              )}
            </div>

            <div className="mt-3 flex items-start gap-2">
              <Layers3 size={15} className="mt-1 shrink-0 text-[var(--resume-accent)]" aria-hidden="true" />
              <ul className="flex flex-wrap gap-1.5">
                {project.techStack.map((technology) => (
                  <li key={technology} className="resume-tech-badge">{technology}</li>
                ))}
              </ul>
            </div>

            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-[var(--resume-muted)] marker:text-[var(--resume-accent)]">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            {(project.backendGithub || project.frontendGithub || project.github || project.live) && (
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {[
                  ...(project.backendGithub ? [{ label: "Backend code", url: project.backendGithub }] : []),
                  ...(project.frontendGithub ? [{ label: "Frontend code", url: project.frontendGithub }] : []),
                  ...(project.github ? [{ label: "GitHub", url: project.github }] : []),
                  ...(project.live ? [{ label: "Live demo", url: project.live }] : []),
                ].map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="resume-project-link"
                  >
                    {link.label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </ResumeSection>
  );
}
