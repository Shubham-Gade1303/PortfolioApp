import { SKILL_CATEGORIES } from "@/constants/data";
import { ResumeSection } from "./ResumeSection";
import { Code2 } from "lucide-react";

export function ResumeSkills() {
  return (
    <ResumeSection title="Technical Skills" icon={Code2}>
      <div className="space-y-3">
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.title}>
            <h3 className="text-sm font-semibold text-[#1E3A5F]">
              {category.title}{category.exploring ? " · Exploring" : ""}
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              {category.skills.map((skill) => skill.name).join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </ResumeSection>
  );
}
