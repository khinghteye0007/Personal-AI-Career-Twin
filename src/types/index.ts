export type NavigationTab = 
  | 'dashboard'
  | 'twin'
  | 'chat'
  | 'profile'
  | 'skills'
  | 'projects'
  | 'resume'
  | 'skill-gap'
  | 'roadmap'
  | 'dsa'
  | 'interview'
  | 'jobs'
  | 'analytics'
  | 'settings'
  | 'experience';

export type TwinPersonaMode = 
  | 'technical'
  | 'recruiter'
  | 'interviewer'
  | 'mentor';

export interface CareerProfile {
  name: string;
  avatarUrl: string;
  degree: string;
  careerGoal: string;
  headline: string;
  role: string;
  seniority: string;
  location: string;
  status: 'Open to Opportunities' | 'Actively Preparing' | 'Available for Placements' | 'Placed';
  statusColor: string;
  summary: string;
  missionStatement: string;
  twinVersion: string;
  alignmentScore: number;
  dsaSolvedCount: number;
  projectsCompleted: number;
  inquiriesHandled: number;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  email: string;
  phone?: string;
  resumeDownloadUrl: string;
  careerInterests?: string[];
  technicalSkillsList?: string[];
  compensationExpectations: {
    baseSalary: string;
    preferredRoles: string[];
    workPreference: 'Remote' | 'Hybrid' | 'On-site';
    noticePeriod: string;
    visaStatus: string;
  };
  education: {
    degree: string;
    institution: string;
    location: string;
    period: string;
    grade: string;
    coursework: string[];
  };
}

export interface SkillItem {
  id: string;
  name: string;
  level: number; // 0-100
  years?: number;
  highlight?: boolean;
  category: 'programming' | 'backend' | 'database' | 'frontend' | 'dsa' | 'core_java' | 'frameworks' | 'web_frontend' | 'dsa_cs' | 'devops_tools' | string;
  tags: string[];
  description: string;
  recommendation?: string;
  roadmapStageNumber?: number;
  roadmapStageId?: string;
  projectIds?: string[];
  isCustom?: boolean;
}

export interface SkillCategory {
  id: 'programming' | 'backend' | 'database' | 'frontend' | 'dsa' | 'core_java' | 'frameworks' | 'web_frontend' | 'dsa_cs' | 'devops_tools' | string;
  name: string;
  description: string;
  iconName: string;
  skills: SkillItem[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Java Backend' | 'Full Stack' | 'Spring Boot' | 'DSA Engine';
  featured: boolean;
  description: string;
  longDescription: string;
  architectureDiagram?: string;
  keyInnovations: string[];
  metrics: { label: string; value: string }[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  twinTalkingPoints: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyLogo?: string;
  location: string;
  period: string;
  type: 'Internship' | 'Project Leadership' | 'Academic' | 'Full-time';
  summary: string;
  achievements: string[];
  technologies: string[];
  endorsement?: {
    author: string;
    role: string;
    text: string;
  };
}

export interface DSAProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  platform: 'LeetCode' | 'GeeksforGeeks' | 'HackerRank';
  status: 'Solved' | 'In Progress' | 'To Review';
  timeComplexity: string;
  spaceComplexity: string;
  keyConcepts: string[];
}

export interface RoadmapMilestone {
  id: string;
  stageNumber: number;
  title: string;
  category: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  progress: number;
  description: string;
  learningTopics: string[];
  recommendedPractice: string;
  skillsCovered: string[];
  resources: { name: string; url?: string }[];
  estimatedHours?: string;
  targetSkillId?: string;
}

export interface SkillGapItem {
  id: string;
  skill: string;
  category: 'Core Java' | 'Frameworks' | 'Database' | 'Tools & Version Control' | 'Software Engineering' | 'Interview Prep';
  requiredLevel: number;
  currentLevel: number;
  priority: 'High' | 'Medium' | 'Low';
  importance?: 'High' | 'Medium' | 'Low' | 'Critical';
  recommendation: string;
  status: 'Mastered' | 'On Track' | 'Needs Practice' | 'Missing';
  isCurrentSkill: boolean;
  missingSkills: string[];
  recommendedTopics: string[];
  roadmapStageId?: string;
  roadmapStageNumber?: number;
}

export interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Campus Drive';
  matchScore: number;
  salaryRange: string;
  skillsRequired: string[];
  status: 'Applied' | 'Bookmarked' | 'Interview Scheduled' | 'Offer Received';
  deadline: string;
}

export interface ChatCitation {
  type: 'project' | 'skill' | 'experience' | 'compensation' | 'dsa' | 'roadmap';
  title: string;
  id?: string;
  tabTarget?: NavigationTab;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'twin' | 'system';
  timestamp: string;
  text: string;
  personaMode?: TwinPersonaMode;
  citations?: ChatCitation[];
  codeSnippet?: {
    language: string;
    code: string;
  };
}

export type InterviewCategory =
  | 'Core Java'
  | 'OOP'
  | 'Collections'
  | 'Exception Handling'
  | 'DSA'
  | 'SQL/MySQL'
  | 'Spring Boot'
  | 'REST APIs'
  | 'HR Interview';

export type InterviewDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface InterviewQuestion {
  id: string;
  category: InterviewCategory;
  difficulty: InterviewDifficulty;
  question: string;
  shortAnswer: string;
  detailedAnswer: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
  keyConcepts: string[];
  sampleFollowUps?: string[];
  commonMistakes?: string[];
}

export interface InterviewScenario {
  id: string;
  title: string;
  category: 'Core Java & OOPs' | 'Spring Boot & Microservices' | 'MySQL & DBMS' | 'DSA & Problem Solving' | 'HR & Placement Prep';
  difficulty: 'Placement / Entry' | 'Associate' | 'Mid';
  description: string;
  question: string;
  keyEvaluationCriteria: string[];
  suggestedTwinAnswer: string;
  sampleFollowUps: string[];
}

export interface TwinSettings {
  personaMode: TwinPersonaMode;
  creativityLevel: number; // 0 to 1
  autoSpeak: boolean;
  recruiterModeEnabled: boolean;
  publicKnowledgeOnly: boolean;
  customSystemPrompt: string;
  customFaqs: { question: string; answer: string }[];
}

export interface ResumeProjectItem {
  id: string;
  title: string;
  technologies: string;
  bullets: string[];
  link?: string;
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  coursework: string;
}

export interface ResumeTechnicalSkills {
  programming: string;
  backend: string;
  database: string;
  apiArchitecture: string;
  dsaCsCore: string;
  webFrontend: string;
  toolsDevOps: string;
}

export interface ResumeData {
  name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  summary: string;
  careerGoal: string;
  skills: ResumeTechnicalSkills;
  projects: ResumeProjectItem[];
  education: ResumeEducation;
  achievements: string[];
}

