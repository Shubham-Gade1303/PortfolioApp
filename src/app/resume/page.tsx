import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ResumeActions } from "@/components/resume/ResumeActions";
import { ResumeExperience } from "@/components/resume/ResumeExperience";
import { ResumeMotion } from "@/components/resume/ResumeMotion";
import { ResumeProjects } from "@/components/resume/ResumeProjects";
import { ResumeSidebar } from "@/components/resume/ResumeSidebar";
import { ResumeSummary } from "@/components/resume/ResumeSummary";
import { resumeData } from "@/data/resumeData";

export const metadata: Metadata = {
  title: "Shubham Gade | Java Full Stack Developer",
  description:
    "Resume of Shubham Gade, Java Full Stack Developer experienced in Java, Spring Boot, React.js and REST API development.",
};

const resumePdfPath = path.join(
  process.cwd(),
  "public",
  "resume",
  "Shubham_Gade_Java_Developer.pdf"
);

export default function ResumePage() {
  const downloadAvailable = existsSync(resumePdfPath);

  return (
    <>
      <Navbar />
      <ResumeMotion>
        <div className="resume-page-inner mx-auto max-w-[1100px] px-4 pb-14 pt-28 sm:px-6 lg:px-8">
          <div className="resume-page-toolbar mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end print:hidden">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--resume-accent)]">
                Professional profile
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Resume</h1>
              <p className="mt-1 text-sm text-[var(--resume-muted)]">
                {resumeData.name} · {resumeData.designation}
              </p>
            </div>
            <ResumeActions downloadAvailable={downloadAvailable} />
          </div>

          <div className="resume-sheet grid min-w-0 overflow-hidden rounded-2xl border shadow-xl lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.9fr)]">
            <ResumeSidebar />
            <div className="resume-main min-w-0 space-y-8 p-6 sm:p-8 lg:p-9">
              <ResumeSummary />
              <ResumeExperience />
              <ResumeProjects />
            </div>
          </div>
        </div>
      </ResumeMotion>
      <Footer />
    </>
  );
}
