import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/constants/data";
import { ResumeSection } from "./ResumeSection";

export function ResumeCertification() {
  return (
    <ResumeSection title="Certifications" icon={Award}>
      <div className="space-y-3">
        {CERTIFICATIONS.map((certification) => (
          <article key={certification.name} className="resume-entry-card">
            <h3 className="font-semibold">{certification.name}</h3>
            <p className="mt-1 text-sm text-slate-600">{certification.issuer}</p>
            {certification.validity && (
              <p className="mt-1 text-xs text-slate-500">{certification.validity}</p>
            )}
            {certification.skills && (
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {certification.skills.join(" · ")}
              </p>
            )}
          </article>
        ))}
      </div>
    </ResumeSection>
  );
}
