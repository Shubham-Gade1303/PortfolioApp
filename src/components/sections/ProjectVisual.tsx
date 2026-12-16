import { BookOpenCheck, BrainCircuit, BriefcaseBusiness, Code2, Route, Scissors } from "lucide-react";
import type { Project } from "@/types";

const PROJECT_ICONS = {
  "school-erp-system": BookOpenCheck,
  tailorhouse: Scissors,
  "enterprise-rag-system": BrainCircuit,
  "route-suggestion-system": Route,
  "personal-portfolio": Code2,
  "home-price-prediction-system": BriefcaseBusiness,
} as const;

export function ProjectVisual({ project }: { project: Project }) {
  const Icon = PROJECT_ICONS[project.slug as keyof typeof PROJECT_ICONS] ?? Code2;

  return (
    <div
      className="project-visual relative flex aspect-[16/8] min-w-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#101a2d] p-5"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(59,130,246,0.28),transparent_42%),radial-gradient(circle_at_85%_85%,rgba(139,92,246,0.2),transparent_40%)]" />
      <div className="project-visual-window relative w-full max-w-[26rem] rounded-lg border border-white/10 bg-[#0b1220]/85 p-3 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-300/80" />
          </div>
          <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-slate-400">
            Interface concept
          </span>
        </div>
        <div className="grid grid-cols-[auto_1fr] gap-3 pt-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-400/10 text-blue-200">
            <Icon size={20} />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-100">{project.name}</p>
            <p className="mt-1 truncate text-[9px] text-slate-400">{project.techStack.slice(0, 3).join(" · ")}</p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((cell) => (
            <div key={cell} className="h-8 rounded-md border border-white/5 bg-white/[0.04] p-1.5">
              <span className={`block h-1 rounded-full ${cell === 1 ? "w-2/3" : "w-full"} bg-blue-300/40`} />
              <span className="mt-1.5 block h-1 w-1/2 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
