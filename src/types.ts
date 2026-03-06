export interface PersonalInfo {
  fullName: string;
  profilePhoto: string; // base64 or URL
  email: string;
  phone: string;
  address: string;
  linkedin: string;
}

export interface Education {
  id: string;
  degree: string;
  institute: string;
  year: string;
  grade: string;
}

export interface Skill {
  id: string;
  name: string;
}

export interface Experience {
  id: string;
  company: string;
  jobTitle: string;
  duration: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  technologies: string;
  description: string;
}

export interface Certification {
  id: string;
  name: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  education: Education[];
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  certifications: Certification[];
}

export type TemplateId = 'modern' | 'minimal' | 'creative' | 'corporate' | 'elegant';
