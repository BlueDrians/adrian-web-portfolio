// ============================================================
// Portfolio TypeScript Types
// ============================================================

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export interface TimelineItem {
  year: string;
  role: string;
  company?: string;
  description?: string;
  current?: boolean;
}

export interface Skill {
  name: string;
  icon?: string;
  level?: "beginner" | "intermediate" | "advanced" | "expert";
}

export interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  skills: Skill[];
}

export interface Experience {
  id: string;
  company: string;
  companyLogo?: string;
  role: string;
  type: string;
  location: string;
  startDate: string;
  endDate: string;
  duration?: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  slug?: string;
  description: string;
  longDescription: string;
  image: string | null;
  architecture?: string;
  techStack: string[];
  category: string;
  githubUrl?: string | null;
  liveUrl?: string | null;
  caseStudyUrl?: string;
  featured?: boolean;
  highlights: string[];
}

export interface Certification {
  id: string;
  name: string;
  shortName?: string;
  issuer: string;
  credentialId: string;
  credentialUrl: string;
  issueDate: string;
  expiryDate?: string;
  badgeColor: string;
  level: string;
  description: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readTime: number;
  image?: string;
  featured?: boolean;
  author?: string;
}

export interface GithubRepo {
  id?: string;
  name: string;
  description: string;
  language: string;
  languageColor?: string;
  stars: number;
  forks: number;
  url: string;
  topics?: string[];
  updatedAt?: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
  whatsapp?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  username?: string;
}

export interface AnalyticsEvent {
  type: "page_view" | "resume_download" | "project_view" | "contact_submit" | "ai_chat";
  metadata?: Record<string, string | number>;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp?: Date;
}
