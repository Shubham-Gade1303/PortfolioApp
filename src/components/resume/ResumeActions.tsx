"use client";

import { ArrowLeft, Download, Mail, Printer } from "lucide-react";
import { SITE } from "@/constants/data";
import Link from "next/link";

export function ResumeActions({ downloadAvailable }: { downloadAvailable: boolean }) {
  return (
    <div className="resume-actions flex flex-wrap gap-3 print:hidden">
      <Link href="/" className="resume-action-secondary">
        <ArrowLeft size={17} aria-hidden="true" />
        Back to Portfolio
      </Link>
      {downloadAvailable ? (
        <a
          href={SITE.resumeUrl}
          download
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#294d77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <Download size={17} aria-hidden="true" />
          Download resume
        </a>
      ) : (
        <button
          type="button"
          disabled
          title="Add the original PDF to public/resume.pdf to enable downloads."
          className="inline-flex min-h-11 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[var(--resume-border)] bg-[var(--resume-panel)] px-5 py-2.5 text-sm font-semibold text-[var(--resume-muted)] opacity-75"
        >
          <Download size={17} aria-hidden="true" />
          PDF not available
        </button>
      )}
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--resume-border)] bg-[var(--resume-panel)] px-5 py-2.5 text-sm font-semibold text-[var(--resume-ink)] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        <Printer size={17} aria-hidden="true" />
        Print resume
      </button>
      {!downloadAvailable && (
        <p className="basis-full text-xs text-[var(--resume-muted)]">
          Add the original PDF at <code className="break-all">public/resume.pdf</code> to enable downloads.
        </p>
      )}
      <a href={`mailto:${SITE.email}`} className="resume-action-secondary">
        <Mail size={17} aria-hidden="true" /> Email Me
      </a>
    </div>
  );
}
