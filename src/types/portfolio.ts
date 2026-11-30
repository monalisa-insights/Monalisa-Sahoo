export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'education'
  | 'soft-skills'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface SocialLink {
  id: 'linkedin' | 'github' | 'email';
  label: string;
  href: string;
  external?: boolean;
}

export interface ProfileInfo {
  name: string;
  title: string;
  heroLabel: string;
  heroTagline: string;
  objective: string;
  location: string;
  email: string;
  phone: string;
  resumeFileName: string;
}

export interface AboutHighlight {
  id: string;
  title: string;
  subtitle: string;
}

export type TechIconKey =
  | 'python'
  | 'java'
  | 'pandas'
  | 'numpy'
  | 'sql'
  | 'excel'
  | 'google-sheets'
  | 'power-bi'
  | 'tableau'
  | 'matplotlib'
  | 'seaborn'
  | 'mysql'
  | 'postgresql'
  | 'mongodb'
  | 'git'
  | 'github'
  | 'power-query'
  | 'dax';

export interface TechnicalSkill {
  name: string;
  iconKey: TechIconKey;
  subLabel?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: TechnicalSkill[];
}

export interface SoftSkill {
  id: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  technologies: TechIconKey[];
  technologyLabels: string[];
  analyticalObjective: string;
  keyContributions: string[];
  recommendedPresentation: string;
  githubUrl?: string;
}

export interface AchievementMetric {
  id: string;
  value: number;
  suffix: string;
  description: string;
}

export interface WorkExperienceItem {
  id: string;
  role: string;
  company: string;
  workMode: string;
  duration: string;
  responsibilities: string[];
  achievements: AchievementMetric[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export type ContactSubmitStatus = 'idle' | 'submitting' | 'success' | 'error';
