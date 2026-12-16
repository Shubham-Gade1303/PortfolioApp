"use client";

import { LayoutTemplate, Server, Database, Wrench, Workflow, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCard } from "@/components/ui/AnimationSystem";
import { SKILL_CATEGORIES } from "@/constants/data";

const ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  LayoutTemplate,
  Server,
  Database,
  Wrench,
  Workflow,
  Sparkles,
};

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <Container>
        <SectionHeading
          index="02."
          label="skills"
          title="Technical skills"
          description="Core development technologies, computer science fundamentals and the AI areas I am currently exploring."
        />

        <div className="grid min-w-0 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((category, i) => {
            const Icon = ICONS[category.icon];
            return (
              <AnimatedCard key={category.title} delay={(i % 2) * 0.08}>
                <GlassCard className="h-full min-w-0">
                  <div className="mb-4 flex min-w-0 items-center gap-3">
                    {Icon && <Icon size={20} />}
                    <div className="min-w-0">
                      <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
                        {category.title}
                      </h3>
                      {category.exploring && (
                        <p className="mt-0.5 text-xs text-[var(--color-accent)]">Currently exploring</p>
                      )}
                    </div>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-3 py-1.5 text-xs text-[var(--color-text-muted)]"
                      >
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </AnimatedCard>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
