import Image from "next/image";
import {
  Award,
  Code2,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Globe,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { resumeData } from "@/data/resumeData";
import { ResumeSection } from "./ResumeSection";

const socialLinks = [
  { label: "GitHub", href: resumeData.contact.github, icon: FaGithub },
  { label: "LinkedIn", href: resumeData.contact.linkedin, icon: FaLinkedin },
  { label: "Portfolio", href: resumeData.contact.portfolio, icon: Globe },
  { label: "LeetCode", href: resumeData.contact.leetcode, icon: SiLeetcode },
];

export function ResumeSidebar() {
  const { contact } = resumeData;

  return (
    <aside className="resume-sidebar min-w-0 p-6 sm:p-8 lg:p-7 xl:p-8">
      <div className="mb-8 flex flex-col items-center text-center">
        <Image
          src={resumeData.profileImage}
          alt={`${resumeData.name} profile`}
          width={112}
          height={112}
          priority
          className="mb-4 h-28 w-28 rounded-full border-4 border-white/25 object-cover"
        />
        <p className="text-2xl font-bold leading-tight">{resumeData.name}</p>
        <p className="mt-2 text-sm font-medium text-white/75">{resumeData.designation}</p>
      </div>

      <section aria-labelledby="resume-contact" className="mb-8">
        <h2 id="resume-contact" className="resume-sidebar-heading">Contact</h2>
        <ul className="mt-4 space-y-3 text-sm">
          <li className="flex items-start gap-3">
            <MapPin size={16} className="mt-1 shrink-0 text-blue-200" aria-hidden="true" />
            <span>{contact.location}</span>
          </li>
          <li className="flex items-start gap-3">
            <Phone size={16} className="mt-1 shrink-0 text-blue-200" aria-hidden="true" />
            <a className="resume-sidebar-link" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
              {contact.phone}
            </a>
          </li>
          <li className="flex items-start gap-3">
            <Mail size={16} className="mt-1 shrink-0 text-blue-200" aria-hidden="true" />
            <a className="resume-sidebar-link break-all" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </li>
        </ul>
        <div className="mt-5 grid grid-cols-4 gap-2">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="resume-social-link"
            >
              <Icon size={17} aria-hidden="true" />
              <span className="sr-only">{label}</span>
              <ExternalLink size={10} className="absolute right-1 top-1 opacity-60" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="resume-skills" className="mb-8">
        <div className="resume-sidebar-heading flex items-center gap-2">
          <Code2 size={16} aria-hidden="true" />
          <h2 id="resume-skills">Technical Skills</h2>
        </div>
        <div className="mt-4 space-y-4">
          {resumeData.skillCategories.map((category) => (
            <div key={category.name}>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/70">
                {category.name}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <li key={skill} className="resume-skill-badge">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <ResumeSection title="Education" icon={GraduationCap} className="resume-sidebar-section">
        <div className="space-y-4">
          {resumeData.education.map((item) => (
            <article key={item.qualification} className="resume-sidebar-entry">
              <h3 className="text-sm font-semibold leading-snug">{item.qualification}</h3>
              <p className="mt-1 text-xs text-white/75">{item.institution}</p>
              <p className="mt-1 text-xs text-white/65">{item.period}</p>
              <p className="mt-1 text-xs font-semibold text-blue-100">{item.result}</p>
            </article>
          ))}
        </div>
      </ResumeSection>

      <ResumeSection title="Certification" icon={Award} className="resume-sidebar-section">
        <article className="resume-sidebar-entry">
          <h3 className="text-sm font-semibold leading-snug">
            {resumeData.certification.name}
          </h3>
          <p className="mt-1 text-xs text-white/75">
            Valid {resumeData.certification.validity}
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {resumeData.certification.skills.map((skill) => (
              <li key={skill} className="resume-skill-badge">{skill}</li>
            ))}
          </ul>
        </article>
      </ResumeSection>
    </aside>
  );
}
