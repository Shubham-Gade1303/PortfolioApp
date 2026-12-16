import { BriefcaseBusiness } from "lucide-react";
import { resumeData } from "@/data/resumeData";
import { ResumeSection } from "./ResumeSection";

export function ResumeExperience() {
  return (
    <ResumeSection title="Work Experience" icon={BriefcaseBusiness}>
      <div className="resume-timeline space-y-6">
        {resumeData.experience.map((item) => (
          <article key={`${item.role}-${item.organization ?? "freelance"}`} className="resume-experience-item">
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="text-base font-bold">{item.role}</h3>
              {item.duration && (
                <p className="text-xs font-semibold text-[var(--resume-accent)] sm:text-right">
                  {item.duration}
                </p>
              )}
            </div>
            {item.organization && (
              <p className="mt-1 text-sm font-medium text-[var(--resume-muted)]">
                {item.organization}
              </p>
            )}
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-[var(--resume-muted)] marker:text-[var(--resume-accent)]">
              {item.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </ResumeSection>
  );
}
