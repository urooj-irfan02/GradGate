import usersSeed from '../data/users.json';
import graduatesSeed from '../data/graduates.json';
import mentorsSeed from '../data/mentors.json';
import employersSeed from '../data/employers.json';
import projectsSeed from '../data/projects.json';
import reviewsSeed from '../data/reviews.json';
import opportunitiesSeed from '../data/opportunities.json';
import applicationsSeed from '../data/applications.json';
import notificationsSeed from '../data/notifications.json';
import statsSeed from '../data/dashboard-stats.json';
import {
  Application,
  AppNotification,
  DashboardStats,
  EmployerProfile,
  GraduateProfile,
  Invite,
  MentorProfile,
  Opportunity,
  Project,
  Review,
  User,
} from '../types';

const STORAGE_KEY = 'grad_gate_demo_state_v1';
const THEME_KEY = 'grad_gate_theme_v1';

export interface PersistedDemoState {
  users: User[];
  graduates: GraduateProfile[];
  mentors: MentorProfile[];
  employers: EmployerProfile[];
  projects: Project[];
  reviews: Review[];
  opportunities: Opportunity[];
  applications: Application[];
  invites: Invite[];
  notifications: AppNotification[];
  stats: DashboardStats;
  sessionUserId: string | null;
}

export function createInitialState(): PersistedDemoState {
  return {
    users: usersSeed as User[],
    graduates: graduatesSeed as GraduateProfile[],
    mentors: mentorsSeed as MentorProfile[],
    employers: employersSeed as EmployerProfile[],
    projects: projectsSeed as Project[],
    reviews: reviewsSeed as Review[],
    opportunities: opportunitiesSeed as Opportunity[],
    applications: applicationsSeed as Application[],
    invites: [],
    notifications: notificationsSeed as AppNotification[],
    stats: statsSeed as DashboardStats,
    sessionUserId: null,
  };
}

export function loadPersistedState(): PersistedDemoState {
  if (typeof window === 'undefined') return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<PersistedDemoState>;
    const initial = createInitialState();
    return {
      ...initial,
      ...parsed,
      users: parsed.users?.length ? parsed.users : initial.users,
      graduates: parsed.graduates?.length ? parsed.graduates : initial.graduates,
      mentors: parsed.mentors?.length ? parsed.mentors : initial.mentors,
      employers: parsed.employers?.length ? parsed.employers : initial.employers,
      projects: parsed.projects?.length ? parsed.projects : initial.projects,
      reviews: parsed.reviews?.length ? parsed.reviews : initial.reviews,
      opportunities: parsed.opportunities?.length ? parsed.opportunities : initial.opportunities,
      applications: parsed.applications ?? initial.applications,
      invites: parsed.invites ?? initial.invites,
      notifications: parsed.notifications ?? initial.notifications,
      stats: parsed.stats ?? initial.stats,
      sessionUserId: parsed.sessionUserId ?? null,
    };
  } catch {
    return createInitialState();
  }
}

export function savePersistedState(state: PersistedDemoState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function resetPersistedState(): PersistedDemoState {
  const fresh = createInitialState();
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return fresh;
}

export function loadThemePreference(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(THEME_KEY);
  return stored === 'dark' ? 'dark' : 'light';
}

export function saveThemePreference(theme: 'light' | 'dark'): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(THEME_KEY, theme);
}

export function computeSkillMatchPercent(candidateSkills: string[], requiredSkills: string[]): number {
  if (!requiredSkills.length) return 100;
  const candidateLower = new Set(candidateSkills.map((s) => s.toLowerCase()));
  const matched = requiredSkills.filter((s) => candidateLower.has(s.toLowerCase())).length;
  return Math.round((matched / requiredSkills.length) * 100);
}

export function formatShortDate(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  const diffMs = Date.now() - date.getTime();
  const diffHours = Math.round(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.round(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return formatShortDate(iso);
}
