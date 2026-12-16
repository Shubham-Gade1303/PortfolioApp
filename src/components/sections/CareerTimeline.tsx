"use client";

import { Award, BookOpenCheck, BriefcaseBusiness, GraduationCap, Scissors } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { CAREER_MILESTONES } from "@/constants/data";

const MILESTONE_ICONS = [
  GraduationCap,
  GraduationCap,
  BriefcaseBusiness,
  Scissors,
  BookOpenCheck,
  Award,
];

export function CareerTimeline() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="career-timeline-wrap">
      <h3 className="mb-6 font-[family-name:var(--font-display)] text-xl font-semibold">
        Career journey
      </h3>
      <ol className="career-timeline">
        {CAREER_MILESTONES.map((milestone, index) => {
          const Icon = MILESTONE_ICONS[index] ?? BriefcaseBusiness;
          return (
            <motion.li
              key={`${milestone.date}-${milestone.title}`}
              className="career-timeline-item"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reduceMotion ? 0 : 0.3 }}
            >
              <span className="career-timeline-icon" aria-hidden="true">
                <Icon size={17} />
              </span>
              <div className="career-timeline-card">
                <p className="career-timeline-date">{milestone.date}</p>
                <h4>{milestone.title}</h4>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {milestone.organization}
                </p>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                  {milestone.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {milestone.technologies.map((technology) => (
                    <li key={technology} className="project-tech-badge">
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
