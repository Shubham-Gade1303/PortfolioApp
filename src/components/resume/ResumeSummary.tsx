import { FileText } from "lucide-react";
import { SITE } from "@/constants/data";
import { ResumeSection } from "./ResumeSection";

export function ResumeSummary() {
  return (
    <ResumeSection title="Professional Summary" icon={FileText}>
      <p className="text-sm leading-7 text-[var(--resume-muted)] sm:text-[15px]">
        {SITE.summary}
      </p>
    </ResumeSection>
  );
}
