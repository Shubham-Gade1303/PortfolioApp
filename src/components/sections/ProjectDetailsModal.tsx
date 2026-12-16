"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/types";

export function ProjectDetailsModal({
  project,
  open,
  onClose,
}: {
  project: Project;
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby={`project-dialog-title-${project.slug}`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="project-dialog-content">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            {project.context && (
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                {project.context}
              </p>
            )}
            <h2 id={`project-dialog-title-${project.slug}`} className="mt-1 text-2xl font-semibold">
              {project.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.name} details`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-4 leading-7 text-[var(--color-text-muted)]">{project.description}</p>
        {project.problem && (
          <section className="mt-5">
            <h3 className="font-semibold">Problem</h3>
            <p className="mt-1 text-sm leading-6 text-[var(--color-text-muted)]">{project.problem}</p>
          </section>
        )}
        {project.contribution && (
          <section className="mt-5">
            <h3 className="font-semibold">Contribution</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-[var(--color-text-muted)]">
              {project.contribution.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        )}
        {project.architecture && (
          <section className="mt-5">
            <h3 className="font-semibold">Architecture</h3>
            <p className="mt-1 text-sm leading-6 text-[var(--color-text-muted)]">{project.architecture}</p>
          </section>
        )}
        <section className="mt-5">
          <h3 className="font-semibold">Key features</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-[var(--color-text-muted)]">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </section>
        <section className="mt-5">
          <h3 className="font-semibold">Technology stack</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {project.techStack.map((technology) => (
              <li key={technology} className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs text-[var(--color-text-muted)]">
                {technology}
              </li>
            ))}
          </ul>
        </section>
        {project.screenshots && project.screenshots.length > 0 && (
          <section className="mt-5">
            <h3 className="font-semibold">Screenshots</h3>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {project.screenshots.map((screenshot) => (
                <Image
                  key={screenshot}
                  src={screenshot}
                  alt={`${project.name} screenshot`}
                  width={1200}
                  height={675}
                  className="h-auto w-full rounded-lg border border-[var(--color-border)]"
                />
              ))}
            </div>
          </section>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          {project.backendGithub && (
            <a className="resume-detail-link" href={project.backendGithub} target="_blank" rel="noreferrer">
              Backend Code <ArrowUpRight size={15} />
            </a>
          )}
          {project.frontendGithub && (
            <a className="resume-detail-link" href={project.frontendGithub} target="_blank" rel="noreferrer">
              Frontend Code <ArrowUpRight size={15} />
            </a>
          )}
          {project.github && (
            <a className="resume-detail-link" href={project.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={15} />
            </a>
          )}
          {project.live && (
            <a className="resume-detail-link" href={project.live} target="_blank" rel="noreferrer">
              Live Demo <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
