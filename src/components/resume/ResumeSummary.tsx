import { FileText } from "lucide-react";
import { resumeData } from "@/data/resumeData";
import { ResumeSection } from "./ResumeSection";

export function ResumeSummary() {
  return (
    <ResumeSection title="Professional Summary" icon={FileText}>
      <p className="text-sm leading-7 text-[var(--resume-muted)] sm:text-[15px]">
        {resumeData.summary}
      </p>
    </ResumeSection>
  );
}
