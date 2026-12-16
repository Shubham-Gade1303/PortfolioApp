import { BriefcaseBusiness } from "lucide-react";
import { EXPERIENCE } from "@/constants/data";
import { ResumeSection } from "./ResumeSection";

export function ResumeExperience() {
  return (
    <ResumeSection title="Work Experience" icon={BriefcaseBusiness}>
      <div className="resume-timeline space-y-6">
        {EXPERIENCE.map((item) => (
          <article key={item.role} className="resume-experience-item">
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="text-base font-bold">{item.role}</h3>
              {item.period && (
                <p className="text-xs font-semibold text-[var(--resume-accent)] sm:text-right">
                  {item.period}
                </p>
              )}
            </div>
            {(item.organization || item.location) && (
              <p className="mt-1 text-sm font-medium text-[var(--resume-muted)]">
                {[item.organization, item.location].filter(Boolean).join(" · ")}
              </p>
            )}
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-[var(--resume-muted)] marker:text-[var(--resume-accent)]">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </ResumeSection>
  );
}
