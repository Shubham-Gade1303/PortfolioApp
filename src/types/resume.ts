export interface ResumeContact {
  location: string;
  phone: string;
  email: string;
  github: string;
  linkedin: string;
  portfolio: string;
  leetcode: string;
}

export interface ResumeSkillCategory {
  name: string;
  skills: string[];
}

export interface ResumeExperience {
  role: string;
  organization?: string;
  duration?: string;
  responsibilities: string[];
}

export interface ResumeProject {
  name: string;
  context?: string;
  duration?: string;
  technologies: string[];
  achievements: string[];
  statistics?: { label: string; value: string }[];
  links?: { label: string; url: string }[];
}

export interface ResumeEducation {
  qualification: string;
  institution: string;
  period: string;
  result: string;
}

export interface ResumeCertification {
  name: string;
  validity: string;
  skills: string[];
}

export interface ResumeData {
  name: string;
  designation: string;
  profileImage: string;
  contact: ResumeContact;
  summary: string;
  skillCategories: ResumeSkillCategory[];
  experience: ResumeExperience[];
  projects: ResumeProject[];
  education: ResumeEducation[];
  certification: ResumeCertification;
}
