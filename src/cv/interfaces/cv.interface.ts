export interface PersonalInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
  location: string;
  languages: string[];
  profile: string;
}

export interface WorkExperience {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  thesis: string;
}

export interface Course {
  name: string;
  institution: string;
  year: number;
}

export interface TechnicalSkills {
  frontend: string[];
  backend: string[];
  cloudDevops: string[];
  databases: string[];
}

export interface FeaturedProject {
  name: string;
  description: string;
  url: string;
  achievements: string[];
  stack: string[];
}

export interface CvData {
  personalInfo: PersonalInfo;
  workExperience: WorkExperience[];
  education: Education[];
  courses: Course[];
  technicalSkills: TechnicalSkills;
  featuredProjects: FeaturedProject[];
}
