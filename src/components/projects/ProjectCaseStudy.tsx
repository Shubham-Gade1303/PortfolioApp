import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Container } from "@/components/ui/Container";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ProjectGallery } from "./ProjectGallery";
import type { Project } from "@/types";

function CaseStudySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="case-study-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function ProjectCaseStudy({
  project,
  screenshots,
  sourceDirectory,
}: {
  project: Project;
  screenshots: string[];
  sourceDirectory: string;
}) {
  const projectLinks = [
    ...(project.backendGithub
      ? [{ label: "Backend repository", href: project.backendGithub }]
      : []),
    ...(project.frontendGithub
      ? [{ label: "Frontend repository", href: project.frontendGithub }]
      : []),
    ...(project.github ? [{ label: "GitHub repository", href: project.github }] : []),
    ...(project.live ? [{ label: "Live demonstration", href: project.live }] : []),
  ];

  return (
    <main className="project-case-study">
      <Container className="min-w-0">
        <Link href="/#projects" className="case-study-back">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Projects
        </Link>

        <header className="case-study-header">
          {project.context && <p className="case-study-eyebrow">{project.context}</p>}
          <h1>{project.name}</h1>
          <p className="case-study-tagline">{project.tagline}</p>
          {project.duration && <p className="case-study-date">{project.duration}</p>}
          {projectLinks.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {projectLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="project-action"
                >
                  {link.label.toLowerCase().includes("repository") ? (
                    <FaGithub size={15} aria-hidden="true" />
                  ) : (
                    <ArrowUpRight size={15} aria-hidden="true" />
                  )}
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </header>

        <div className="case-study-layout">
          <div className="case-study-main">
            <CaseStudySection title="Project overview">
              <p>{project.description}</p>
            </CaseStudySection>

            {project.problem && (
              <CaseStudySection title="Problem statement">
                <p>{project.problem}</p>
              </CaseStudySection>
            )}

            {project.solution && (
              <CaseStudySection title="Solution overview">
                <p>{project.solution}</p>
              </CaseStudySection>
            )}

            {project.contribution && project.contribution.length > 0 && (
              <CaseStudySection title="My contribution">
                <ul className="case-study-list">
                  {project.contribution.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </CaseStudySection>
            )}

            <CaseStudySection title="Key features">
              <ul className="case-study-list">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </CaseStudySection>

            {project.architecture && (
              <CaseStudySection title="System architecture">
                <p>{project.architecture}</p>
                {project.architectureComponents && (
                  <ArchitectureDiagram components={project.architectureComponents} />
                )}
              </CaseStudySection>
            )}

            {project.databaseOverview && (
              <CaseStudySection title="Database overview">
                <p>{project.databaseOverview}</p>
              </CaseStudySection>
            )}

            {project.apiOverview && (
              <CaseStudySection title="API overview">
                <p>{project.apiOverview}</p>
              </CaseStudySection>
            )}

            {project.technicalChallenges && (
              <CaseStudySection title="Technical challenges">
                <ul className="case-study-list">
                  {project.technicalChallenges.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </CaseStudySection>
            )}

            {project.implementationDecisions && (
              <CaseStudySection title="Implementation decisions">
                <ul className="case-study-list">
                  {project.implementationDecisions.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </CaseStudySection>
            )}

            <CaseStudySection title="Screenshots">
              <ProjectGallery
                projectName={project.name}
                screenshots={screenshots}
                sourceDirectory={sourceDirectory}
              />
            </CaseStudySection>
          </div>

          <aside className="case-study-sidebar">
            <div className="case-study-sidebar-card">
              <h2>Technology stack</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((technology) => (
                  <li key={technology} className="case-study-tech">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
            {projectLinks.length > 0 && (
              <div className="case-study-sidebar-card">
                <h2>Project links</h2>
                <ul className="mt-3 space-y-3">
                  {projectLinks.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Container>
    </main>
  );
}
