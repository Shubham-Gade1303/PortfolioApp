import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface ResumeSectionProps {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
}

export function ResumeSection({
  title,
  icon: Icon,
  children,
  className = "",
}: ResumeSectionProps) {
  return (
    <section className={`resume-section ${className}`}>
      <div className="mb-4 flex items-center gap-3">
        <span className="resume-section-icon" aria-hidden="true">
          <Icon size={18} />
        </span>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
