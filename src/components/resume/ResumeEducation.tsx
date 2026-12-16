import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/constants/data";
import { ResumeSection } from "./ResumeSection";

export function ResumeEducation() {
  return (
    <ResumeSection title="Education" icon={GraduationCap}>
      <div className="space-y-3">
        {EDUCATION.map((item) => (
          <article key={item.degree} className="resume-entry-card">
            <h3 className="font-semibold">{item.degree}</h3>
            <p className="mt-1 text-sm text-slate-600">{item.institution}</p>
            <p className="mt-1 text-xs text-slate-500">{item.period}</p>
            {item.score && <p className="mt-1 text-sm font-medium text-slate-700">{item.score}</p>}
          </article>
        ))}
      </div>
    </ResumeSection>
  );
}
