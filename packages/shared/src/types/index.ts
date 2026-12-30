// Portfolio Types
// Shared type definitions for the portfolio monorepo

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  scholar?: string;
  orcid?: string;
  semanticScholar?: string;
  email?: string;
  meetingLink?: string;
  resumeLink?: string;
}

export interface PersonalInfo {
  name: string;
  alternateNames?: string[];
  tagline: string;
  bio: string;
  avatar: string;
  email: string;
  social: SocialLinks;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'other';
  icon?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  tags?: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  updatedAt?: string;
  stargazerCount?: number;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current?: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  current?: boolean;
  description?: string;
  achievements?: string[];
}

export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
}

export interface PortfolioConfig {
  personal: PersonalInfo;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  seo: SEOConfig;
}
