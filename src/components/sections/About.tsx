import { GraduationCap, Target, Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCard, AnimatedSection } from "@/components/ui/AnimationSystem";

const CARDS = [
  {
    icon: GraduationCap,
    title: "Education",
    text: "B.Tech in Computer Science and Engineering · DBATU University · 2021–2025",
  },
  {
    icon: Code2,
    title: "Experience",
    text: "Six-month software development internship and freelance web development experience.",
  },
  {
    icon: Target,
    title: "Career Objective",
    text: "Looking for Java Developer, Backend Developer and Full Stack Developer opportunities.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24">
      <Container>
        <SectionHeading
          index="01."
          label="about"
          title="About me"
          description="I am Shubham Gade, a B.Tech Computer Science and Engineering graduate with a strong interest in Java backend development and full-stack web applications. I have hands-on experience developing applications using Java, Spring Boot, Hibernate, React.js and MySQL. During my six-month internship and freelance work, I worked on REST APIs, database integration, debugging and responsive user interfaces. I am also exploring Generative AI, Retrieval-Augmented Generation and AI integration with Java applications."
        />

        <AnimatedSection className="grid gap-5 sm:grid-cols-3" stagger={0.08}>
          {CARDS.map((card, index) => (
            <AnimatedCard key={card.title} delay={index * 0.08}>
              <GlassCard className="h-full">
                <card.icon className="text-[var(--color-primary)]" size={22} />
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-medium">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">{card.text}</p>
              </GlassCard>
            </AnimatedCard>
          ))}
        </AnimatedSection>
      </Container>
    </section>
  );
}
