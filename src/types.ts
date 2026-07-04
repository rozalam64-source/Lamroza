/**
 * Types representing the CV and portfolio data structure for Lam Roza.
 */

export interface ContactInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
  address: string;
  github?: string;
  linkedin?: string;
  website?: string;
  profileImage?: string; // base64 or url
  theme?: string; // active theme name
  birthDate?: string;
  gender?: string;
  nationality?: string;
  maritalStatus?: string;
  religion?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface SkillItem {
  id: string;
  name: string;
  description: string;
  level: number; // Percentage value (0 to 100)
  category: 'core' | 'technical' | 'interpersonal';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface LanguageItem {
  id: string;
  language: string;
  proficiency: string;
}

export interface CVData {
  contact: ContactInfo;
  summary: string;
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  languages: LanguageItem[];
}

export interface VisitorMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}
