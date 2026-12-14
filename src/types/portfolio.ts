export type SectionId =
  | 'hero'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'ai-work'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface ProfileData {
  name: string;
  roleTitle: string;
  positioning: string;
  heroHeadline: string;
  heroSubheadline: string;
  location: string;
  email: string;
  experienceSummary: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    score: string;
  };
  aboutParagraphs: string[];
  focusAreas: {
    title: string;
    description: string;
    emphasis: 'primary' | 'secondary' | 'exploration';
  }[];
  resumeAsset: {
    path: string;
    isVerifiedPublic: boolean;
    note: string;
  };
}

export interface SkillItem {
  name: string;
  tier: 'core' | 'proficient' | 'hands-on';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  emphasisNote?: string;
  isPrimary?: boolean;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export type ProjectCategory =
  | 'Client / Professional'
  | 'Personal Project'
  | 'Professional / Automation'
  | 'Internal Learning Project';

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  category: ProjectCategory;
  summary: string;
  contribution: string[];
  technologies: string[];
  previewVariant: 'fintech' | 'realtime' | 'performance' | 'editorial' | 'automation' | 'rag';
  imagePath?: string;
  liveUrl?: string;
  repoUrl?: string;
  linkNotice: string;
}

export interface AIWorkItem {
  id: string;
  title: string;
  classification: 'Professional Work' | 'Internal Learning & Exploration';
  summary: string;
  details: string[];
  tools: string[];
}

export interface SocialLink {
  id: 'email' | 'github' | 'linkedin';
  label: string;
  displayValue: string;
  href: string | null;
  verified: boolean;
  placeholderNote?: string;
}
