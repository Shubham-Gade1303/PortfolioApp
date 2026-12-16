"use client";

import { FormEvent, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimatedCard } from "@/components/ui/AnimationSystem";
import { SITE } from "@/constants/data";

type Status = "idle" | "loading" | "success" | "error";
type ContactField = "name" | "email" | "subject" | "message";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ContactField, string>>>({});
  const submissionLock = useRef(false);

  const handleChange = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submissionLock.current) return;

    const email = form.email.trim();
    const errors: Partial<Record<ContactField, string>> = {};
    if (!form.name.trim()) errors.name = "Enter your name.";
    if (!email) errors.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Enter a valid email address.";
    }
    if (!form.message.trim()) errors.message = "Enter a message.";

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setStatusMessage("Please correct the highlighted fields.");
      return;
    }
    setFieldErrors({});

    submissionLock.current = true;
    setStatus("loading");
    setStatusMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, name: form.name.trim(), email }),
      });
      const result = await res.json();
      if (!res.ok) {
        throw new Error(typeof result.error === "string" ? result.error : "Unable to send your message.");
      }
      if (result.delivered !== true) {
        setStatus("error");
        setStatusMessage("The contact email service is not configured yet. Please email me directly.");
        return;
      }
      setStatus("success");
      setStatusMessage("Thanks for reaching out — I’ll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus("error");
      setStatusMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again or email me directly."
      );
    } finally {
      submissionLock.current = false;
    }
  };

  return (
    <section id="contact" className="py-24">
      <Container>
        <SectionHeading
          index="11."
          label="contact"
          title="Let's build something"
          description="Open to Java Developer, Spring Boot Developer, Backend Developer and Java Full Stack Developer opportunities."
        />

        <div className="grid min-w-0 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="min-w-0 space-y-5">
            <AnimatedCard delay={0.05} className="glass-panel flex items-center gap-4 rounded-2xl p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
                <Mail size={18} />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-[var(--color-text-muted)]">Email</p>
                <a className="block break-all text-sm" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
            </AnimatedCard>
            <AnimatedCard delay={0.12} className="glass-panel flex items-center gap-4 rounded-2xl p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">
                <MapPin size={18} />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-[var(--color-text-muted)]">Location</p>
                <p className="text-sm">{SITE.location}</p>
              </div>
            </AnimatedCard>
          </div>

          <AnimatedCard delay={0.1} className="glass-panel relative min-w-0 overflow-hidden rounded-2xl p-5 sm:p-8">
            <form noValidate onSubmit={handleSubmit} className="min-w-0">
            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="name" className="mb-1.5 block font-mono text-xs text-[var(--color-text-muted)]">
                  Name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  autoComplete="name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "name-error" : undefined}
                  className="box-border min-w-0 w-full max-w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-primary)]"
                  placeholder="Your name"
                />
                {fieldErrors.name && <p id="name-error" className="mt-1 text-xs text-red-400">{fieldErrors.name}</p>}
              </div>
              <div className="sm:col-span-1">
                <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-[var(--color-text-muted)]">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange("email")}
                  autoComplete="email"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  className="box-border min-w-0 w-full max-w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-primary)]"
                  placeholder="you@example.com"
                />
                {fieldErrors.email && <p id="email-error" className="mt-1 text-xs text-red-400">{fieldErrors.email}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="subject" className="mb-1.5 block font-mono text-xs text-[var(--color-text-muted)]">
                  Subject
                </label>
                <input
                  id="subject"
                  value={form.subject}
                  onChange={handleChange("subject")}
                  className="box-border min-w-0 w-full max-w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-primary)]"
                  placeholder="What's this about?"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block font-mono text-xs text-[var(--color-text-muted)]">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange("message")}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "message-error" : undefined}
                  className="box-border min-w-0 w-full max-w-full resize-y rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-primary)]"
                  placeholder="Tell me a bit about the role or project..."
                />
                {fieldErrors.message && <p id="message-error" className="mt-1 text-xs text-red-400">{fieldErrors.message}</p>}
              </div>
            </div>

            <Button
              type="submit"
              disabled={status === "loading" || status === "success"}
              aria-busy={status === "loading"}
              className="mt-6 w-full sm:w-auto"
            >
              <Send size={15} />
              {status === "loading" ? "Sending..." : "Send message"}
            </Button>

            {status === "error" && (
              <p className="mt-3 text-sm text-red-400" role="alert">{statusMessage}</p>
            )}

            <AnimatePresence>
              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-start gap-2 text-sm text-[var(--color-accent)]"
                  role="status"
                >
                  <CheckCircle2 className="mt-0.5 shrink-0" size={17} />
                  <span>{statusMessage}</span>
                </motion.p>
              )}
            </AnimatePresence>
            </form>
          </AnimatedCard>
        </div>
      </Container>
    </section>
  );
}
