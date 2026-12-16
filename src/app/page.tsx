import { existsSync } from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Certifications } from "@/components/sections/Certifications";
import { Services } from "@/components/sections/Services";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { GitHubDashboard } from "@/components/sections/GitHubDashboard";
import { LeetCodeProfile } from "@/components/sections/LeetCodeProfile";
import { RESUME_PDF_PATH } from "@/constants/data";

export default function Home() {
  const resumeAvailable = existsSync(
    path.join(process.cwd(), "public", RESUME_PDF_PATH.slice(1))
  );

  return (
    <>
      <Navbar />
      <main>
        <Hero resumeAvailable={resumeAvailable} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Services />
        <Achievements />
        <GitHubDashboard />
        <LeetCodeProfile />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
