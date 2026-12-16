import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { EXPERIENCE } from "@/constants/data";
import { CareerTimeline } from "./CareerTimeline";

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <Container>
        <SectionHeading
          index="04."
          label="experience"
          title="Professional experience"
        />

        <ol className="relative ml-2 border-l border-[var(--color-border)] pl-7 sm:ml-3 sm:pl-9">
          {EXPERIENCE.map((item, i) => (
            <RevealOnScroll key={item.role} delay={i * 0.1} className="mb-10 last:mb-0">
              <li>
                <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-accent)]" />
                {item.period && (
                  <p className="font-mono text-xs text-[var(--color-text-muted)]">{item.period}</p>
                )}
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-medium">
                  {item.role}
                </h3>
                {(item.organization || item.location) && (
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {[item.organization, item.location].filter(Boolean).join(" · ")}
                  </p>
                )}
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-[var(--color-text-muted)] marker:text-[var(--color-accent)]">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            </RevealOnScroll>
          ))}
        </ol>
        <div className="mt-16">
          <CareerTimeline />
        </div>
      </Container>
    </section>
  );
}
