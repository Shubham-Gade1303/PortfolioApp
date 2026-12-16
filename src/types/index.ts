export interface SkillItem {
  name: string;
}

export interface SkillCategory {
  title: string;
  icon: string; // lucide icon name
  skills: SkillItem[];
  exploring?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  problem?: string;
  techStack: string[];
  features: string[];
  duration?: string;
  context?: string;
  architecture?: string;
  contribution?: string[];
  screenshots?: string[];
  github?: string;
  frontendGithub?: string;
  backendGithub?: string;
  live?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  organization?: string;
  period?: string;
  location?: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year?: string;
  validity?: string;
  skills?: string[];
  credentialUrl?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface Highlight {
  label: string;
  detail: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
