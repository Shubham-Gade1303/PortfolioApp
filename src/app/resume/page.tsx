import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ResumeActions } from "@/components/resume/ResumeActions";
import { ResumeCertification } from "@/components/resume/ResumeCertification";
import { ResumeEducation } from "@/components/resume/ResumeEducation";
import { ResumeExperience } from "@/components/resume/ResumeExperience";
import { ResumeHeader } from "@/components/resume/ResumeHeader";
import { ResumeMotion } from "@/components/resume/ResumeMotion";
import { ResumeProjects } from "@/components/resume/ResumeProjects";
import { ResumeSkills } from "@/components/resume/ResumeSkills";
import { ResumeSummary } from "@/components/resume/ResumeSummary";
import { PROFILE_IMAGE_PATH, RESUME_PDF_PATH, SITE, SITE_URL } from "@/constants/data";

export const metadata: Metadata = {
  title: "Shubham Gade | Java Full Stack Developer",
  description:
    "Resume of Shubham Gade, Java Full Stack Developer experienced in Java, Spring Boot, React.js and REST API development.",
  alternates: { canonical: `${SITE_URL}/resume` },
  openGraph: {
    title: "Shubham Gade | Java Full Stack Developer",
    description:
      "Resume of Shubham Gade, Java Full Stack Developer experienced in Java, Spring Boot, React.js and REST API development.",
    url: `${SITE_URL}/resume`,
    siteName: SITE.name,
    type: "profile",
    images: [PROFILE_IMAGE_PATH],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham Gade | Java Full Stack Developer",
    description:
      "Resume of Shubham Gade, Java Full Stack Developer experienced in Java, Spring Boot, React.js and REST API development.",
    images: [PROFILE_IMAGE_PATH],
  },
};

const resumePdfPath = path.join(
  process.cwd(),
  "public",
  RESUME_PDF_PATH.slice(1)
);

export default function ResumePage() {
  const downloadAvailable = existsSync(resumePdfPath);

  return (
    <>
      <Navbar />
      <ResumeMotion>
        <div className="resume-page-inner mx-auto max-w-[900px] px-4 pb-14 pt-28 sm:px-6 lg:px-8">
          <div className="resume-page-toolbar mb-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end print:hidden">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--resume-accent)]">
                Professional profile
              </p>
              <p className="mt-2 text-sm text-[var(--resume-muted)]">
                HTML resume · {SITE.name}
              </p>
            </div>
            <ResumeActions downloadAvailable={downloadAvailable} />
          </div>

          <article className="resume-sheet">
            <ResumeHeader />
            <div className="resume-content">
              <ResumeSummary />
              <ResumeSkills />
              <ResumeExperience />
              <ResumeProjects />
              <ResumeCertification />
              <ResumeEducation />
            </div>
          </article>
        </div>
      </ResumeMotion>
      <Footer />
    </>
  );
}
