export type ProjectCategory =
  | "All"
  | "Full Stack"
  | "Backend"
  | "Enterprise Software"
  | "AI/ML"
  | "Research"
  | "Cloud Computing";

export interface HighlightStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ProfileData {
  fullName: string;
  brandMark: string;
  title: string;
  secondaryTitles: string[];
  headline: string;
  supportingText: string;
  availability: string;
  location: string;
  relocationNote: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumePath: string;
  profileImagePath: string;
  summaryParagraphs: string[];
  highlights: HighlightStat[];
  seo: {
    siteTitle: string;
    description: string;
    siteUrl: string;
  };
}

export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  duration: string;
  location: string;
  contextNote?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  cgpa: string;
  coursework: string[];
  schoolScores: {
    label: string;
    score: string;
  }[];
}

export interface ProjectItem {
  slug: string;
  name: string;
  fullName: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectCategory, "All">[];
  duration: string;
  status: string;
  shortDescription: string;
  detailedDescription: string;
  problemStatement: string;
  technicalSolution: string;
  keyFeatures: string[];
  myContribution: string[];
  techStack: string[];
  architectureNodes: string[];
  apiEndpoints?: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  researchPaperUrl?: string;
  note?: string;
  screenshots?: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export interface ResearchItem {
  id: string;
  title: string;
  journal: string;
  year: string;
  researchPeriod?: string;
  status: "Published" | "Accepted / Submitted";
  statusDetail: string;
  domain: string;
  summary: string;
  paperUrl?: string;
  citation?: string;
  projectSlug: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  imagePath?: string;
}

export interface EventParticipationItem {
  id: string;
  title: string;
  organizer: string;
  year: string;
  status: "Participant";
  category: string;
  description: string;
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  duration?: string;
  description: string;
  contributions?: string[];
}

export interface SportsAchievementItem {
  id: string;
  sport: string;
  achievement: string;
}
