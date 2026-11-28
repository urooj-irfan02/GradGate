import { Project, RubricScores, UserRole } from '../types';

export const DEMO_CREDENTIALS: Record<UserRole, { email: string; password: string; name: string }> = {
  graduate: {
    email: import.meta.env.VITE_DEMO_GRADUATE_EMAIL || 'yusra@gradgate.demo',
    password: import.meta.env.VITE_DEMO_GRADUATE_PASSWORD || 'demo-grad-password',
    name: 'Yusra Tariq',
  },
  mentor: {
    email: import.meta.env.VITE_DEMO_MENTOR_EMAIL || 'saif@gradgate.demo',
    password: import.meta.env.VITE_DEMO_MENTOR_PASSWORD || 'demo-mentor-password',
    name: 'Saif Mansoor',
  },
  employer: {
    email: import.meta.env.VITE_DEMO_EMPLOYER_EMAIL || 'ali@gradgate.demo',
    password: import.meta.env.VITE_DEMO_EMPLOYER_PASSWORD || 'demo-employer-password',
    name: 'Ali Raza',
  },
};

export const SKILL_CATALOG = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Figma',
  'Node.js',
  'PostgreSQL',
  'Accessibility (WCAG)',
  'Design Systems',
  'REST APIs',
  'Prototyping',
  'User Research',
  'Testing',
  'Go',
  'Docker',
  'JavaScript',
  'Git',
];

export const DEMO_GRADUATE_PROFILE_FORM = {
  name: 'Yusra Tariq',
  headline: 'Frontend & Product Design Graduate',
  university: 'FAST-NUCES Lahore',
  graduationYear: '2026',
  location: 'Lahore, Pakistan (Open to Remote)',
  bio: 'Built accessible design systems and React checkout flows across four capstone projects. Focused on clean component architecture, keyboard navigation, and clear product copy.',
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Figma', 'Accessibility (WCAG)', 'Design Systems'],
  portfolioUrl: 'https://yusratariq.design',
  githubUrl: 'https://github.com/yusratariq-dev',
  linkedinUrl: 'https://linkedin.com/in/yusra-tariq-ui',
};

export const DEMO_PROJECT_SUBMISSION: {
  title: string;
  category: Project['category'];
  summary: string;
  problemStatement: string;
  technicalHighlights: string;
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
} = {
  title: 'PulseBoard Clinic Queue & Intake System',
  category: 'Full-Stack',
  summary:
    'A responsive patient check-in and triage queue web app built for outpatient clinics with keyboard-first receptionist controls and live wait-time estimates.',
  problemStatement:
    'Outpatient reception desks rely on paper slips, causing 25-minute check-in bottlenecks and lost patient order updates.',
  technicalHighlights:
    'Implemented optimistic queue reordering, offline draft persistence in IndexedDB, accessible ARIA live announcements, and strict TypeScript form validation.',
  techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Accessibility (WCAG)'],
  liveUrl: 'https://pulseboard-intake.vercel.app',
  repoUrl: 'https://github.com/yusratariq-dev/pulseboard-clinic-queue',
};

export const DEMO_MENTOR_SETUP_FORM = {
  name: 'Saif Mansoor',
  title: 'Staff Design Engineer',
  company: 'Careem',
  yearsExperience: 9,
  specialties: ['Frontend Engineering', 'Product & UI/UX Design', 'Full-Stack'],
  hoursPerWeek: 6,
  linkedinUrl: 'https://linkedin.com/in/saif-mansoor-eng',
  verificationMethod: 'Company Email' as const,
  bio: '9 years building consumer fintech and mobility interfaces. Focused on reviewing junior frontend architecture, state clarity, and UI accessibility in concise 20-minute sessions.',
};

export const DEMO_MENTOR_REVIEW_FORM: {
  rubric: RubricScores;
  strengths: string;
  improvements: string;
  nextStep: string;
  recommendToEmployers: boolean;
  endorsementQuote: string;
} = {
  rubric: {
    craftAndExecution: 90,
    problemSolving: 88,
    productionReadiness: 85,
    communication: 92,
  },
  strengths:
    'Very clean component boundaries and predictable state transitions. Keyboard navigation works smoothly across interactive controls, and the README clearly explains architectural trade-offs.',
  improvements:
    'Extract repeated form validation logic into a shared helper hook and add explicit error recovery states when network requests time out.',
  nextStep:
    'Publish your verified profile now—your component craft and clarity are ready for entry-level frontend and design-engineering interviews.',
  recommendToEmployers: true,
  endorsementQuote:
    'Demonstrates strong frontend discipline, clean TypeScript ergonomics, and genuine attention to accessibility.',
};

export const DEMO_EMPLOYER_SETUP_FORM = {
  contactName: 'Ali Raza',
  companyName: 'Kestrel Labs',
  industry: 'Fintech & Developer Tools',
  companySize: '25-60 employees',
  location: 'Lahore / Remote',
  website: 'https://kestrellabs.io',
  hiringNeeds:
    'Looking for mentor-verified frontend engineers and product designers ready to ship customer-facing billing flows and internal dashboards.',
  mentorshipCommitment:
    'Every junior hire pairs with a staff engineer for weekly code reviews and a structured 90-day onboarding roadmap.',
};

export const DEMO_JOB_POSTING_FORM = {
  title: 'Junior Product Engineer (React & Design Systems)',
  type: 'Entry-level role' as const,
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Accessibility (WCAG)'],
  pay: 'PKR 170,000 / month',
  location: 'Lahore / Remote',
  workMode: 'Hybrid' as const,
  deadline: '2026-12-24',
  description:
    'Work directly with our product engineering lead to build accessible merchant analytics views, invoice filters, and reusable UI primitives. No prior full-time experience required—your mentor-verified projects speak for you.',
  deliverables:
    'Ship two merchant workflow features per sprint with paired code review and accessibility checks.',
};
