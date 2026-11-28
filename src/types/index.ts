export type UserRole = 'graduate' | 'mentor' | 'employer';

export type ScreenId =
  | 'landing'
  | 'auth'
  | 'graduate-profile'
  | 'graduate-submit'
  | 'graduate-status'
  | 'graduate-feedback'
  | 'graduate-verified'
  | 'graduate-opportunities'
  | 'mentor-setup'
  | 'mentor-dashboard'
  | 'employer-setup'
  | 'employer-post-role'
  | 'employer-dashboard'
  | 'employer-browse'
  | 'employer-candidate';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatarInitials: string;
  createdAt: string;
}

export interface GraduateProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  headline: string;
  university: string;
  graduationYear: string;
  location: string;
  bio: string;
  skills: string[];
  portfolioUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  isVerified: boolean;
  isPublished: boolean;
  readinessScore: number | null;
  verifiedByMentorId: string | null;
  verifiedAt: string | null;
  profileSetupComplete: boolean;
}

export interface MentorProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  title: string;
  company: string;
  yearsExperience: number;
  specialties: string[];
  hoursPerWeek: number;
  linkedinUrl: string;
  verificationMethod: 'LinkedIn' | 'Company Email';
  isVerified: boolean;
  bio: string;
  reviewsCompleted: number;
  creditsEarned: number;
  avgTurnaroundHours: number;
}

export interface EmployerProfile {
  id: string;
  userId: string;
  contactName: string;
  email: string;
  companyName: string;
  industry: string;
  companySize: string;
  location: string;
  website: string;
  hiringNeeds: string;
  mentorshipCommitment: string;
  isSetupComplete: boolean;
}

export type ProjectStatus = 'Draft' | 'Submitted' | 'Under review' | 'Reviewed';

export interface Project {
  id: string;
  graduateId: string;
  title: string;
  category: 'Frontend Engineering' | 'Full-Stack' | 'Product & UI/UX Design' | 'Backend & APIs' | 'Mobile';
  summary: string;
  problemStatement: string;
  technicalHighlights: string;
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
  status: ProjectStatus;
  assignedMentorId: string | null;
  submittedAt: string;
  expectedReviewBy: string;
  reviewedAt: string | null;
  reviewId: string | null;
}

export interface RubricScores {
  craftAndExecution: number;
  problemSolving: number;
  productionReadiness: number;
  communication: number;
}

export interface Review {
  id: string;
  projectId: string;
  graduateId: string;
  mentorId: string;
  readinessScore: number;
  rubric: RubricScores;
  strengths: string;
  improvements: string;
  nextStep: string;
  recommendToEmployers: boolean;
  endorsementQuote: string;
  createdAt: string;
}

export type OpportunityType = 'Entry-level role' | 'Paid task';

export interface Opportunity {
  id: string;
  employerId: string;
  companyName: string;
  title: string;
  type: OpportunityType;
  skills: string[];
  pay: string;
  payMin?: number;
  location: string;
  workMode: 'Remote' | 'Hybrid' | 'On-site';
  deadline: string;
  description: string;
  deliverables: string;
  status: 'Active' | 'Closed';
  createdAt: string;
}

export type ApplicationStatus = 'Applied' | 'Shortlisted' | 'Hired';

export interface Application {
  id: string;
  opportunityId: string;
  graduateId: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
  note?: string;
}

export interface Invite {
  id: string;
  opportunityId: string;
  graduateId: string;
  employerId: string;
  message: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  read: boolean;
  createdAt: string;
  targetScreen?: ScreenId;
}

export interface DashboardStats {
  platformMetrics: {
    verifiedGraduates: number;
    activeMentors: number;
    paidOpportunities: number;
    avgReviewTurnaroundHours: number;
    medianTimeToFirstInterviewDays: number;
  };
  monthlyVerifications: Array<{
    month: string;
    submissions: number;
    verified: number;
    hires: number;
  }>;
  scoreDistribution: Array<{
    band: string;
    count: number;
  }>;
}
