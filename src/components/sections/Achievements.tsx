import { Award, CalendarCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HIGHLIGHTS } from "@/constants/data";

export function Achievements() {
  const icons = [CalendarCheck, Award];

  return (
    <section id="achievements" className="py-24">
      <Container>
        <SectionHeading index="08." label="highlights" title="Career highlights" />

        <div className="grid gap-5 sm:grid-cols-2">
          {HIGHLIGHTS.map((item, index) => {
            const Icon = icons[index];
            return (
              <article key={item.label} className="glass-panel flex min-w-0 items-start gap-4 rounded-2xl p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold">{item.label}</h3>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">{item.detail}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
