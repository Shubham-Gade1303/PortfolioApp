import Image from "next/image";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import {
  PROFILE_IMAGE_PATH,
  RESUME_LEETCODE_URL,
  SITE,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/constants/data";

const iconBySocialName = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  LeetCode: SiLeetcode,
} as const;

export function ResumeHeader() {
  return (
    <header className="resume-header">
      <Image
        src={PROFILE_IMAGE_PATH}
        alt={`${SITE.name} profile illustration`}
        width={88}
        height={88}
        className="resume-profile-image"
      />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
          {SITE.role}
        </p>
        <h1 className="mt-1 break-words text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          {SITE.name}
        </h1>
        <ul className="resume-contact-list mt-3">
          <li><MapPin size={14} aria-hidden="true" />{SITE.location}</li>
          <li>
            <Phone size={14} aria-hidden="true" />
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
          </li>
          <li>
            <Mail size={14} aria-hidden="true" />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </li>
          {SOCIAL_LINKS.filter((social) => social.name !== "Email").map((social) => {
            const Icon = iconBySocialName[social.name as keyof typeof iconBySocialName];
            const href =
              social.name === "LeetCode"
                ? RESUME_LEETCODE_URL
                : social.url;
            return (
              <li key={social.name}>
                <Icon size={14} aria-hidden="true" />
                <a href={href} target="_blank" rel="noreferrer">{social.name}</a>
              </li>
            );
          })}
          <li>
            <Globe size={14} aria-hidden="true" />
            <a href={SITE_URL} target="_blank" rel="noreferrer">Portfolio</a>
          </li>
        </ul>
      </div>
    </header>
  );
}
