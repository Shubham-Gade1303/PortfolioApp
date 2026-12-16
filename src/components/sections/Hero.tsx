"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, MapPin, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import {
  PROFILE_IMAGE_PATH,
  SITE,
  SOCIAL_LINKS,
} from "@/constants/data";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { AnimatedText } from "@/components/ui/AnimationSystem";

const ROLES = [
  "Java Backend Developer",
  "Spring Boot Developer",
  "Full Stack Developer",
  "REST API Developer",
];

const ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  Github: FaGithub,
  Linkedin: FaLinkedin,
  LeetCode: SiLeetcode,
  Mail: FaEnvelope,
};

export function Hero({ resumeAvailable }: { resumeAvailable: boolean }) {
  const typed = useTypingEffect({ words: ROLES });
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-1rem)] items-center overflow-hidden pb-16 pt-24 sm:pt-28"
    >
      <div className="grid-fade absolute inset-0" />
      <div
        className="hero-glow pointer-events-none absolute -top-40 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-primary), transparent 70%)" }}
      />

      <Container className="relative grid min-w-0 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="min-w-0">
          <AnimatedText as="p" delay={0.05} className="font-mono text-sm text-[var(--color-accent)]">
            Hello, I&apos;m
          </AnimatedText>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.08 }}
            className="mt-2 break-words font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
          >
            <span className="text-gradient">{SITE.name}</span>
          </motion.h1>

          <p className="mt-3 text-lg font-semibold text-[var(--color-text)] sm:text-xl">
            {SITE.role}
          </p>

          <div className="mt-3 flex min-h-7 items-center gap-2 font-mono text-sm text-[var(--color-text-muted)] sm:text-base">
            <span className="text-[var(--color-accent)]" aria-hidden="true">&gt;</span>
            <span aria-live="polite">{typed}</span>
            {!reduceMotion && <span className="caret h-5" aria-hidden="true" />}
          </div>

          <AnimatedText delay={0.2} className="mt-5 max-w-xl text-[var(--color-text-muted)]">
            {SITE.tagline}
          </AnimatedText>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[var(--color-text-muted)]">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-[var(--color-accent)]" aria-hidden="true" />
              {SITE.location}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <Sparkles size={14} aria-hidden="true" />
              Open to work
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <LinkButton href="/resume" variant="primary" className="min-h-11">
              View Resume
            </LinkButton>
            {resumeAvailable && (
              <LinkButton href={SITE.resumeUrl} download variant="secondary" className="min-h-11">
                <Download size={16} aria-hidden="true" /> Download Resume
              </LinkButton>
            )}
            <LinkButton href="#projects" variant="secondary" className="min-h-11">
              View Projects
            </LinkButton>
          </div>

          <AnimatedText delay={0.4} className="mt-6 flex gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = ICONS[social.icon];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  {Icon ? <Icon size={17} /> : null}
                </a>
              );
            })}
          </AnimatedText>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.15 }}
          className="glass-panel mx-auto w-full max-w-[500px] rounded-2xl p-3 sm:p-4"
        >
          <Image
            src={PROFILE_IMAGE_PATH}
            alt={`${SITE.name} profile illustration`}
            width={560}
            height={560}
            priority
            sizes="(max-width: 1023px) 90vw, 42vw"
            className="h-[320px] w-full rounded-xl object-contain sm:h-[420px]"
          />
        </motion.div>
      </Container>

      {!reduceMotion && (
        <motion.a
          href="#about"
          aria-label="Scroll to about section"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[var(--color-text-muted)]"
        >
          <ArrowDown size={20} />
        </motion.a>
      )}
    </section>
  );
}
