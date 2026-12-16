"use client";

import { useState } from "react";
import { ArrowLeft, Check, Copy, Download, Mail, Printer, Share2 } from "lucide-react";
import { SITE, SITE_URL } from "@/constants/data";
import Link from "next/link";

export function ResumeActions({ downloadAvailable }: { downloadAvailable: boolean }) {
  const [feedback, setFeedback] = useState<{ message: string; error: boolean } | null>(null);

  const copyResumeLink = async () => {
    try {
      if (!navigator.clipboard || !window.isSecureContext) {
        throw new Error("Clipboard access requires a secure browser context.");
      }
      await navigator.clipboard.writeText(`${SITE_URL}/resume`);
      setFeedback({ message: "Resume link copied.", error: false });
    } catch (error) {
      console.error("Could not copy the resume link:", error);
      setFeedback({
        message: "Could not copy automatically. Copy the page URL from your browser.",
        error: true,
      });
    }
  };

  const shareResume = async () => {
    const url = `${SITE_URL}/resume`;
    if (!navigator.share) {
      await copyResumeLink();
      return;
    }

    try {
      await navigator.share({
        title: `${SITE.name} — ${SITE.role}`,
        text: `Resume of ${SITE.name}`,
        url,
      });
      setFeedback({ message: "Resume shared.", error: false });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      console.error("Could not share the resume:", error);
      setFeedback({ message: "Could not share the resume.", error: true });
    }
  };

  return (
    <div className="resume-actions print:hidden">
      <Link href="/" className="resume-action-secondary">
        <ArrowLeft size={17} aria-hidden="true" />
        Back to Portfolio
      </Link>
      {downloadAvailable && (
        <a
          href={SITE.resumeUrl}
          download
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#294d77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <Download size={17} aria-hidden="true" />
          Download resume
        </a>
      )}
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--resume-border)] bg-[var(--resume-panel)] px-5 py-2.5 text-sm font-semibold text-[var(--resume-ink)] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        <Printer size={17} aria-hidden="true" />
        Print resume
      </button>
      <button
        type="button"
        onClick={shareResume}
        className="resume-action-secondary"
        aria-label="Share resume"
      >
        <Share2 size={17} aria-hidden="true" />
        Share
      </button>
      <button
        type="button"
        onClick={copyResumeLink}
        className="resume-action-secondary"
        aria-label="Copy resume link"
      >
        {feedback?.message === "Resume link copied." ? (
          <Check size={17} aria-hidden="true" />
        ) : (
          <Copy size={17} aria-hidden="true" />
        )}
        Copy link
      </button>
      {!downloadAvailable && (
        <p className="basis-full text-xs text-[var(--resume-muted)]">
          PDF download is unavailable until the original file is added at{" "}
          <code className="break-all">public/resume.pdf</code>.
        </p>
      )}
      <a href={`mailto:${SITE.email}`} className="resume-action-secondary">
        <Mail size={17} aria-hidden="true" /> Email Me
      </a>
      {feedback && (
        <p
          className={`resume-action-feedback${feedback.error ? " is-error" : ""}`}
          role={feedback.error ? "alert" : "status"}
          aria-live="polite"
        >
          {feedback.message}
        </p>
      )}
    </div>
  );
}
