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
  solution?: string;
  techStack: string[];
  features: string[];
  duration?: string;
  context?: string;
  architecture?: string;
  architectureComponents?: ArchitectureComponent[];
  databaseOverview?: string;
  apiOverview?: string;
  technicalChallenges?: string[];
  implementationDecisions?: string[];
  contribution?: string[];
  screenshots?: string[];
  galleryDirectory?: string;
  github?: string;
  frontendGithub?: string;
  backendGithub?: string;
  live?: string;
  featured?: boolean;
}

export interface ArchitectureComponent {
  id: string;
  name: string;
  technology: string;
  description: string;
  x: number;
  y: number;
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
  issueDate?: string;
  expiryDate?: string;
  skills?: string[];
  credentialUrl?: string;
  certificateImage?: string;
}

export interface CareerMilestone {
  date: string;
  title: string;
  organization: string;
  description: string;
  technologies: string[];
}

export interface GitHubRepositorySummary {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  updatedAt: string;
}

export interface GitHubActivityItem {
  id: string;
  type: string;
  repository: string;
  createdAt: string;
}

export interface GitHubContributionDay {
  date: string;
  count: number;
  color: string;
}

export interface GitHubDashboardData {
  profile: {
    login: string;
    name: string | null;
    bio: string | null;
    url: string;
    publicRepos: number;
    followers: number;
    following: number;
  };
  totalStars: number;
  languages: string[];
  repositories: GitHubRepositorySummary[];
  activity: GitHubActivityItem[];
  contributionCalendar: GitHubContributionDay[] | null;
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
