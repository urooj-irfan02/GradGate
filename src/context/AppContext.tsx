import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  Application,
  ApplicationStatus,
  AppNotification,
  EmployerProfile,
  GraduateProfile,
  Invite,
  MentorProfile,
  Opportunity,
  Project,
  Review,
  RubricScores,
  ScreenId,
  User,
  UserRole,
} from '../types';
import { DEMO_CREDENTIALS } from '../lib/demo-data';
import {
  loadPersistedState,
  loadThemePreference,
  PersistedDemoState,
  resetPersistedState,
  savePersistedState,
  saveThemePreference,
} from '../lib/storage';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'success' | 'error';
}

interface AppContextValue {
  state: PersistedDemoState;
  currentUser: User | null;
  currentGraduate: GraduateProfile | null;
  currentMentor: MentorProfile | null;
  currentEmployer: EmployerProfile | null;
  currentScreen: ScreenId;
  preselectedRole: UserRole;
  selectedProjectId: string | null;
  selectedCandidateId: string | null;
  selectedOpportunityId: string | null;
  theme: 'light' | 'dark';
  toasts: ToastMessage[];
  navigate: (screen: ScreenId, opts?: { projectId?: string; candidateId?: string; opportunityId?: string; role?: UserRole }) => void;
  setPreselectedRole: (role: UserRole) => void;
  toggleTheme: () => void;
  showToast: (title: string, description?: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;
  loginWithEmail: (email: string, password: string, roleHint?: UserRole) => { ok: boolean; error?: string };
  quickDemoLogin: (role: UserRole) => void;
  registerAccount: (payload: { name: string; email: string; password: string; role: UserRole }) => { ok: boolean; error?: string };
  logout: () => void;
  saveGraduateProfile: (updates: Partial<GraduateProfile>) => void;
  submitProject: (payload: {
    title: string;
    category: Project['category'];
    summary: string;
    problemStatement: string;
    technicalHighlights: string;
    techStack: string[];
    liveUrl: string;
    repoUrl: string;
    asDraft?: boolean;
  }) => Project | null;
  simulateMentorPickup: (projectId: string) => void;
  togglePublishProfile: (publish: boolean) => void;
  applyToOpportunity: (opportunityId: string) => void;
  saveMentorSetup: (updates: Partial<MentorProfile>) => void;
  claimProjectForReview: (projectId: string) => void;
  submitMentorReview: (payload: {
    projectId: string;
    rubric: RubricScores;
    strengths: string;
    improvements: string;
    nextStep: string;
    recommendToEmployers: boolean;
    endorsementQuote: string;
  }) => void;
  saveEmployerSetup: (updates: Partial<EmployerProfile>) => void;
  createOpportunity: (payload: Omit<Opportunity, 'id' | 'employerId' | 'companyName' | 'status' | 'createdAt'>) => {
    ok: boolean;
    error?: string;
    opportunity?: Opportunity;
  };
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus) => void;
  hireCandidateDirect: (graduateId: string, opportunityId?: string) => void;
  inviteCandidateToApply: (graduateId: string, opportunityId: string, message: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedDemoState>(() => loadPersistedState());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadThemePreference());
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('landing');
  const [preselectedRole, setPreselectedRole] = useState<UserRole>('graduate');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);
  const [selectedOpportunityId, setSelectedOpportunityId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    savePersistedState(state);
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveThemePreference(theme);
  }, [theme]);

  // Support shareable hash URLs such as #/verified/grad-1
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (!hash) return;
      const [route, param] = hash.split('/');
      if (route === 'verified' && param) {
        setSelectedCandidateId(param);
        setCurrentScreen('graduate-verified');
      } else if (route === 'candidate' && param) {
        setSelectedCandidateId(param);
        setCurrentScreen('employer-candidate');
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.sessionUserId) ?? null,
    [state.users, state.sessionUserId]
  );

  const currentGraduate = useMemo(
    () => (currentUser?.role === 'graduate' ? state.graduates.find((g) => g.userId === currentUser.id) ?? null : null),
    [currentUser, state.graduates]
  );

  const currentMentor = useMemo(
    () => (currentUser?.role === 'mentor' ? state.mentors.find((m) => m.userId === currentUser.id) ?? null : null),
    [currentUser, state.mentors]
  );

  const currentEmployer = useMemo(
    () => (currentUser?.role === 'employer' ? state.employers.find((e) => e.userId === currentUser.id) ?? null : null),
    [currentUser, state.employers]
  );

  // Restore user dashboard if session exists on initial load
  useEffect(() => {
    if (currentUser && currentScreen === 'landing') {
      if (currentUser.role === 'graduate') {
        setCurrentScreen(currentGraduate?.profileSetupComplete ? 'graduate-status' : 'graduate-profile');
      } else if (currentUser.role === 'mentor') {
        setCurrentScreen(currentMentor?.isVerified ? 'mentor-dashboard' : 'mentor-setup');
      } else if (currentUser.role === 'employer') {
        setCurrentScreen(currentEmployer?.isSetupComplete ? 'employer-dashboard' : 'employer-setup');
      }
    }
    // Only run on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showToast = useCallback((title: string, description?: string, variant: ToastMessage['variant'] = 'default') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const navigate = useCallback(
    (
      screen: ScreenId,
      opts?: { projectId?: string; candidateId?: string; opportunityId?: string; role?: UserRole }
    ) => {
      if (opts?.projectId !== undefined) setSelectedProjectId(opts.projectId);
      if (opts?.candidateId !== undefined) setSelectedCandidateId(opts.candidateId);
      if (opts?.opportunityId !== undefined) setSelectedOpportunityId(opts.opportunityId);
      if (opts?.role !== undefined) setPreselectedRole(opts.role);
      setCurrentScreen(screen);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const pushNotification = useCallback(
    (prev: PersistedDemoState, notif: Omit<AppNotification, 'id' | 'createdAt' | 'read'>): AppNotification[] => {
      const next: AppNotification = {
        ...notif,
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        read: false,
        createdAt: new Date().toISOString(),
      };
      return [next, ...prev.notifications];
    },
    []
  );

  const routeAfterLogin = useCallback(
    (user: User, snapshot: PersistedDemoState) => {
      if (user.role === 'graduate') {
        const grad = snapshot.graduates.find((g) => g.userId === user.id);
        navigate(grad?.profileSetupComplete ? 'graduate-status' : 'graduate-profile');
      } else if (user.role === 'mentor') {
        const mentor = snapshot.mentors.find((m) => m.userId === user.id);
        navigate(mentor?.isVerified ? 'mentor-dashboard' : 'mentor-setup');
      } else {
        const emp = snapshot.employers.find((e) => e.userId === user.id);
        navigate(emp?.isSetupComplete ? 'employer-dashboard' : 'employer-setup');
      }
    },
    [navigate]
  );

  const loginWithEmail = useCallback(
    (email: string, password: string, roleHint?: UserRole): { ok: boolean; error?: string } => {
      const normalizedEmail = email.trim().toLowerCase();
      if (!normalizedEmail || !password) {
        return { ok: false, error: 'Enter both your email address and password.' };
      }

      // Check against env demo credentials first or seeded users
      const matchedUser = state.users.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (!matchedUser) {
        // Also allow matching env credentials if customized in .env.local
        const envRole = (Object.keys(DEMO_CREDENTIALS) as UserRole[]).find(
          (r) => DEMO_CREDENTIALS[r].email.toLowerCase() === normalizedEmail && DEMO_CREDENTIALS[r].password === password
        );
        if (envRole) {
          const fallbackUser = state.users.find((u) => u.role === envRole);
          if (fallbackUser) {
            setState((prev) => ({ ...prev, sessionUserId: fallbackUser.id }));
            routeAfterLogin(fallbackUser, state);
            showToast(`Signed in as ${fallbackUser.name}`, `Welcome back to Grad Gate.`, 'success');
            return { ok: true };
          }
        }
        return { ok: false, error: 'No account matches that email. Try a Quick Demo Login below or create an account.' };
      }

      const expectedEnvPass = DEMO_CREDENTIALS[matchedUser.role]?.password;
      const validPassword =
        matchedUser.password === password ||
        (matchedUser.email.toLowerCase() === DEMO_CREDENTIALS[matchedUser.role]?.email.toLowerCase() &&
          password === expectedEnvPass);

      if (!validPassword) {
        return { ok: false, error: 'Incorrect password. Use the demo credentials or Fill with Demo Data.' };
      }

      if (roleHint && matchedUser.role !== roleHint) {
        // Allow login, route to the user's true role
      }

      setState((prev) => ({ ...prev, sessionUserId: matchedUser.id }));
      routeAfterLogin(matchedUser, state);
      showToast(`Signed in as ${matchedUser.name}`, `Active role: ${matchedUser.role}`, 'success');
      return { ok: true };
    },
    [state, routeAfterLogin, showToast]
  );

  const quickDemoLogin = useCallback(
    (role: UserRole) => {
      const cred = DEMO_CREDENTIALS[role];
      const user =
        state.users.find((u) => u.email.toLowerCase() === cred.email.toLowerCase()) ??
        state.users.find((u) => u.role === role);
      if (!user) return;
      setState((prev) => ({ ...prev, sessionUserId: user.id }));
      routeAfterLogin(user, state);
      showToast(`Signed in as ${user.name}`, `Demo ${role} workspace ready.`, 'success');
    },
    [state, routeAfterLogin, showToast]
  );

  const registerAccount = useCallback(
    (payload: { name: string; email: string; password: string; role: UserRole }): { ok: boolean; error?: string } => {
      const email = payload.email.trim().toLowerCase();
      if (!payload.name.trim() || !email || payload.password.length < 4) {
        return { ok: false, error: 'Provide your full name, a valid email, and a password (4+ characters).' };
      }
      if (state.users.some((u) => u.email.toLowerCase() === email)) {
        return { ok: false, error: 'This email is already used. Log in instead.' };
      }

      const initials = payload.name
        .trim()
        .split(/\s+/)
        .map((n) => n[0]?.toUpperCase() ?? '')
        .slice(0, 2)
        .join('');

      const userId = `user-${Date.now()}`;
      const newUser: User = {
        id: userId,
        name: payload.name.trim(),
        email,
        password: payload.password,
        role: payload.role,
        avatarInitials: initials || 'GG',
        createdAt: new Date().toISOString(),
      };

      setState((prev) => {
        const next: PersistedDemoState = {
          ...prev,
          users: [...prev.users, newUser],
          sessionUserId: userId,
        };
        if (payload.role === 'graduate') {
          const newGrad: GraduateProfile = {
            id: `grad-${Date.now()}`,
            userId,
            name: newUser.name,
            email: newUser.email,
            headline: '',
            university: '',
            graduationYear: '2026',
            location: '',
            bio: '',
            skills: [],
            portfolioUrl: '',
            githubUrl: '',
            linkedinUrl: '',
            isVerified: false,
            isPublished: false,
            readinessScore: null,
            verifiedByMentorId: null,
            verifiedAt: null,
            profileSetupComplete: false,
          };
          next.graduates = [...prev.graduates, newGrad];
        } else if (payload.role === 'mentor') {
          const newMentor: MentorProfile = {
            id: `mentor-${Date.now()}`,
            userId,
            name: newUser.name,
            email: newUser.email,
            title: '',
            company: '',
            yearsExperience: 5,
            specialties: [],
            hoursPerWeek: 4,
            linkedinUrl: '',
            verificationMethod: 'LinkedIn',
            isVerified: false,
            bio: '',
            reviewsCompleted: 0,
            creditsEarned: 0,
            avgTurnaroundHours: 24,
          };
          next.mentors = [...prev.mentors, newMentor];
        } else {
          const newEmployer: EmployerProfile = {
            id: `emp-${Date.now()}`,
            userId,
            contactName: newUser.name,
            email: newUser.email,
            companyName: '',
            industry: '',
            companySize: '10-25 employees',
            location: '',
            website: '',
            hiringNeeds: '',
            mentorshipCommitment: '',
            isSetupComplete: false,
          };
          next.employers = [...prev.employers, newEmployer];
        }
        return next;
      });

      if (payload.role === 'graduate') navigate('graduate-profile');
      else if (payload.role === 'mentor') navigate('mentor-setup');
      else navigate('employer-setup');

      showToast('Account created', `Welcome to Grad Gate, ${newUser.name}.`, 'success');
      return { ok: true };
    },
    [state.users, navigate, showToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, sessionUserId: null }));
    window.location.hash = '';
    navigate('landing');
    showToast('Signed out', 'You have returned to the Grad Gate home page.');
  }, [navigate, showToast]);

  const saveGraduateProfile = useCallback(
    (updates: Partial<GraduateProfile>) => {
      if (!currentGraduate) return;
      setState((prev) => ({
        ...prev,
        graduates: prev.graduates.map((g) =>
          g.id === currentGraduate.id ? { ...g, ...updates, profileSetupComplete: true } : g
        ),
        users: updates.name
          ? prev.users.map((u) => (u.id === currentGraduate.userId ? { ...u, name: updates.name! } : u))
          : prev.users,
      }));
      showToast('Profile saved', 'Your skills and portfolio links are ready.', 'success');
    },
    [currentGraduate, showToast]
  );

  const submitProject = useCallback(
    (payload: {
      title: string;
      category: Project['category'];
      summary: string;
      problemStatement: string;
      technicalHighlights: string;
      techStack: string[];
      liveUrl: string;
      repoUrl: string;
      asDraft?: boolean;
    }): Project | null => {
      if (!currentGraduate) return null;
      const now = new Date();
      const deadline = new Date(now.getTime() + 48 * 60 * 60 * 1000);
      // Match mentor by specialty, defaulting to Saif (mentor-1) so demo loop works smoothly
      const matchingMentor =
        state.mentors.find((m) => m.specialties.includes(payload.category)) ?? state.mentors[0] ?? null;

      const newProj: Project = {
        id: `proj-${Date.now()}`,
        graduateId: currentGraduate.id,
        title: payload.title.trim(),
        category: payload.category,
        summary: payload.summary.trim(),
        problemStatement: payload.problemStatement.trim(),
        technicalHighlights: payload.technicalHighlights.trim(),
        techStack: payload.techStack,
        liveUrl: payload.liveUrl.trim(),
        repoUrl: payload.repoUrl.trim(),
        status: payload.asDraft ? 'Draft' : 'Submitted',
        assignedMentorId: payload.asDraft ? null : matchingMentor?.id ?? null,
        submittedAt: now.toISOString(),
        expectedReviewBy: deadline.toISOString(),
        reviewedAt: null,
        reviewId: null,
      };

      setState((prev) => {
        const nextNotifications =
          !payload.asDraft && matchingMentor
            ? pushNotification(prev, {
                userId: matchingMentor.userId,
                title: 'New graduate project submitted',
                message: `${currentGraduate.name} submitted "${newProj.title}" for a 48-hour mentor review.`,
                type: 'info',
                targetScreen: 'mentor-dashboard',
              })
            : prev.notifications;

        return {
          ...prev,
          projects: [newProj, ...prev.projects],
          notifications: nextNotifications,
        };
      });

      if (payload.asDraft) {
        showToast('Draft saved', 'Your project draft is saved locally on this device.');
      } else {
        showToast(
          'Sent to a mentor',
          matchingMentor
            ? `${matchingMentor.name} (${matchingMentor.company}) is queued to review within 48 hours.`
            : 'In the queue. A verified mentor in your field will pick it up shortly.',
          'success'
        );
      }
      return newProj;
    },
    [currentGraduate, state.mentors, pushNotification, showToast]
  );

  const simulateMentorPickup = useCallback(
    (projectId: string) => {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => {
          if (p.id !== projectId) return p;
          const mentor = prev.mentors[0];
          return {
            ...p,
            status: 'Under review',
            assignedMentorId: p.assignedMentorId ?? mentor?.id ?? null,
          };
        }),
      }));
      showToast('Mentor picked up your work', 'Status moved to Under review.', 'success');
    },
    [showToast]
  );

  const togglePublishProfile = useCallback(
    (publish: boolean) => {
      if (!currentGraduate) return;
      if (publish && !currentGraduate.isVerified) {
        showToast('Mentor review required', 'Complete at least one mentor review before publishing.', 'error');
        return;
      }
      setState((prev) => ({
        ...prev,
        graduates: prev.graduates.map((g) => (g.id === currentGraduate.id ? { ...g, isPublished: publish } : g)),
      }));
      showToast(
        publish ? 'Verified profile published' : 'Profile set to private',
        publish
          ? 'Employers can now find you in Browse Graduates and you can apply to paid roles.'
          : 'Your profile is hidden from employer search until you publish again.',
        'success'
      );
    },
    [currentGraduate, showToast]
  );

  const applyToOpportunity = useCallback(
    (opportunityId: string) => {
      if (!currentGraduate) return;
      if (!currentGraduate.isVerified || !currentGraduate.isPublished) {
        showToast('Publish your verified profile first', 'Only published, mentor-verified profiles can apply.', 'error');
        return;
      }
      const already = state.applications.some(
        (a) => a.opportunityId === opportunityId && a.graduateId === currentGraduate.id
      );
      if (already) {
        showToast('Already applied', 'You have already applied to this posting with your verified profile.');
        return;
      }
      const opp = state.opportunities.find((o) => o.id === opportunityId);
      const employer = opp ? state.employers.find((e) => e.id === opp.employerId) : null;
      const now = new Date().toISOString();
      const newApp: Application = {
        id: `app-${Date.now()}`,
        opportunityId,
        graduateId: currentGraduate.id,
        status: 'Applied',
        appliedAt: now,
        updatedAt: now,
        note: `Applied with verified profile (Score ${currentGraduate.readinessScore ?? '—'}).`,
      };

      setState((prev) => ({
        ...prev,
        applications: [newApp, ...prev.applications],
        notifications: employer
          ? pushNotification(prev, {
              userId: employer.userId,
              title: 'New verified applicant',
              message: `${currentGraduate.name} (Readiness ${currentGraduate.readinessScore}/100) applied to ${opp?.title}.`,
              type: 'success',
              targetScreen: 'employer-dashboard',
            })
          : prev.notifications,
      }));
      showToast('Applied with verified profile', `${opp?.companyName ?? 'Employer'} received your verified work.`, 'success');
    },
    [currentGraduate, state.applications, state.opportunities, state.employers, pushNotification, showToast]
  );

  const saveMentorSetup = useCallback(
    (updates: Partial<MentorProfile>) => {
      if (!currentMentor) return;
      setState((prev) => ({
        ...prev,
        mentors: prev.mentors.map((m) =>
          m.id === currentMentor.id ? { ...m, ...updates, isVerified: true } : m
        ),
        users: updates.name
          ? prev.users.map((u) => (u.id === currentMentor.userId ? { ...u, name: updates.name! } : u))
          : prev.users,
      }));
      showToast('Mentor experience verified', 'Your availability is saved and review queue is open.', 'success');
    },
    [currentMentor, showToast]
  );

  const claimProjectForReview = useCallback(
    (projectId: string) => {
      if (!currentMentor) return;
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === projectId ? { ...p, status: 'Under review', assignedMentorId: currentMentor.id } : p
        ),
      }));
      showToast('Project opened for review', 'Status updated to Under review.');
    },
    [currentMentor, showToast]
  );

  const submitMentorReview = useCallback(
    (payload: {
      projectId: string;
      rubric: RubricScores;
      strengths: string;
      improvements: string;
      nextStep: string;
      recommendToEmployers: boolean;
      endorsementQuote: string;
    }) => {
      if (!currentMentor) return;
      const project = state.projects.find((p) => p.id === payload.projectId);
      if (!project) return;
      const graduate = state.graduates.find((g) => g.id === project.graduateId);

      const readinessScore = Math.round(
        (payload.rubric.craftAndExecution +
          payload.rubric.problemSolving +
          payload.rubric.productionReadiness +
          payload.rubric.communication) /
          4
      );
      const now = new Date().toISOString();
      const reviewId = `rev-${Date.now()}`;

      const newReview: Review = {
        id: reviewId,
        projectId: project.id,
        graduateId: project.graduateId,
        mentorId: currentMentor.id,
        readinessScore,
        rubric: payload.rubric,
        strengths: payload.strengths.trim(),
        improvements: payload.improvements.trim(),
        nextStep: payload.nextStep.trim(),
        recommendToEmployers: payload.recommendToEmployers,
        endorsementQuote: payload.endorsementQuote.trim(),
        createdAt: now,
      };

      setState((prev) => ({
        ...prev,
        reviews: [newReview, ...prev.reviews.filter((r) => r.projectId !== project.id)],
        projects: prev.projects.map((p) =>
          p.id === project.id
            ? {
                ...p,
                status: 'Reviewed',
                assignedMentorId: currentMentor.id,
                reviewedAt: now,
                reviewId,
              }
            : p
        ),
        graduates: prev.graduates.map((g) =>
          g.id === project.graduateId
            ? {
                ...g,
                isVerified: true,
                readinessScore: Math.max(g.readinessScore ?? 0, readinessScore),
                verifiedByMentorId: currentMentor.id,
                verifiedAt: now,
              }
            : g
        ),
        mentors: prev.mentors.map((m) =>
          m.id === currentMentor.id
            ? {
                ...m,
                reviewsCompleted: m.reviewsCompleted + 1,
                creditsEarned: m.creditsEarned + 1,
              }
            : m
        ),
        notifications: graduate
          ? pushNotification(prev, {
              userId: graduate.userId,
              title: 'Your project review is ready',
              message: `${currentMentor.name} scored "${project.title}" at ${readinessScore}/100. Review feedback and publish your profile.`,
              type: 'success',
              targetScreen: 'graduate-feedback',
            })
          : prev.notifications,
      }));

      showToast(
        `Review sent to ${graduate?.name ?? 'graduate'}`,
        `Readiness Score ${readinessScore}/100 recorded. +1 mentor credit earned.`,
        'success'
      );
    },
    [currentMentor, state.projects, state.graduates, pushNotification, showToast]
  );

  const saveEmployerSetup = useCallback(
    (updates: Partial<EmployerProfile>) => {
      if (!currentEmployer) return;
      setState((prev) => ({
        ...prev,
        employers: prev.employers.map((e) =>
          e.id === currentEmployer.id ? { ...e, ...updates, isSetupComplete: true } : e
        ),
      }));
      showToast('Company ready', 'You can now post paid entry-level roles or browse verified graduates.', 'success');
    },
    [currentEmployer, showToast]
  );

  const createOpportunity = useCallback(
    (
      payload: Omit<Opportunity, 'id' | 'employerId' | 'companyName' | 'status' | 'createdAt'>
    ): { ok: boolean; error?: string; opportunity?: Opportunity } => {
      if (!currentEmployer) return { ok: false, error: 'Sign in as an employer first.' };
      if (!payload.pay || !payload.pay.trim()) {
        return {
          ok: false,
          error: 'Pay is mandatory on Grad Gate. Unpaid roles and tasks are blocked to protect graduates.',
        };
      }
      if (!payload.title.trim()) {
        return { ok: false, error: 'Enter a role or paid task title.' };
      }

      const newOpp: Opportunity = {
        ...payload,
        id: `opp-${Date.now()}`,
        employerId: currentEmployer.id,
        companyName: currentEmployer.companyName || 'Verified Employer',
        status: 'Active',
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        opportunities: [newOpp, ...prev.opportunities],
      }));

      showToast('Role posted', 'Mentor-verified graduates can now see and apply to this posting.', 'success');
      return { ok: true, opportunity: newOpp };
    },
    [currentEmployer, showToast]
  );

  const updateApplicationStatus = useCallback(
    (applicationId: string, status: ApplicationStatus) => {
      const app = state.applications.find((a) => a.id === applicationId);
      const grad = app ? state.graduates.find((g) => g.id === app.graduateId) : null;
      const opp = app ? state.opportunities.find((o) => o.id === app.opportunityId) : null;

      setState((prev) => ({
        ...prev,
        applications: prev.applications.map((a) =>
          a.id === applicationId ? { ...a, status, updatedAt: new Date().toISOString() } : a
        ),
        notifications: grad
          ? pushNotification(prev, {
              userId: grad.userId,
              title: status === 'Hired' ? `Offer confirmed: ${opp?.companyName ?? 'Employer'}` : `Application ${status.toLowerCase()}`,
              message:
                status === 'Hired'
                  ? `${opp?.companyName ?? 'An employer'} marked you as Hired for ${opp?.title ?? 'their role'}!`
                  : `${opp?.companyName ?? 'An employer'} updated your application status to ${status}.`,
              type: status === 'Hired' ? 'success' : 'info',
              targetScreen: 'graduate-opportunities',
            })
          : prev.notifications,
      }));

      showToast(`Candidate marked ${status}`, `${grad?.name ?? 'Graduate'} has been notified.`, 'success');
    },
    [state.applications, state.graduates, state.opportunities, pushNotification, showToast]
  );

  const hireCandidateDirect = useCallback(
    (graduateId: string, opportunityId?: string) => {
      const grad = state.graduates.find((g) => g.id === graduateId);
      if (!grad) return;
      const targetOppId =
        opportunityId ??
        state.opportunities.find((o) => o.employerId === currentEmployer?.id)?.id ??
        state.opportunities[0]?.id;
      if (!targetOppId) return;

      const existing = state.applications.find(
        (a) => a.graduateId === graduateId && a.opportunityId === targetOppId
      );

      if (existing) {
        updateApplicationStatus(existing.id, 'Hired');
        return;
      }

      const now = new Date().toISOString();
      const newApp: Application = {
        id: `app-${Date.now()}`,
        opportunityId: targetOppId,
        graduateId,
        status: 'Hired',
        appliedAt: now,
        updatedAt: now,
        note: `Direct hire by ${currentEmployer?.companyName ?? 'Employer'} from verified profile.`,
      };

      const opp = state.opportunities.find((o) => o.id === targetOppId);

      setState((prev) => ({
        ...prev,
        applications: [newApp, ...prev.applications],
        notifications: pushNotification(prev, {
          userId: grad.userId,
          title: `Direct hire confirmed by ${currentEmployer?.companyName ?? 'Employer'}`,
          message: `${currentEmployer?.companyName ?? 'An employer'} confirmed your hire for ${opp?.title ?? 'an entry-level role'}.`,
          type: 'success',
          targetScreen: 'graduate-opportunities',
        }),
      }));

      showToast('Hire confirmed', `${grad.name} has been notified and marked as Hired.`, 'success');
    },
    [state.graduates, state.opportunities, state.applications, currentEmployer, updateApplicationStatus, pushNotification, showToast]
  );

  const inviteCandidateToApply = useCallback(
    (graduateId: string, opportunityId: string, message: string) => {
      if (!currentEmployer) return;
      const grad = state.graduates.find((g) => g.id === graduateId);
      const opp = state.opportunities.find((o) => o.id === opportunityId);
      const invite: Invite = {
        id: `inv-${Date.now()}`,
        opportunityId,
        graduateId,
        employerId: currentEmployer.id,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        invites: [invite, ...prev.invites],
        notifications: grad
          ? pushNotification(prev, {
              userId: grad.userId,
              title: `Invitation from ${currentEmployer.companyName}`,
              message: `${currentEmployer.companyName} invited you to apply to ${opp?.title ?? 'a paid role'}.`,
              type: 'success',
              targetScreen: 'graduate-opportunities',
            })
          : prev.notifications,
      }));

      showToast('Invitation sent', `${grad?.name ?? 'Graduate'} can apply in one tap from Opportunities.`, 'success');
    },
    [currentEmployer, state.graduates, state.opportunities, pushNotification, showToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.userId === currentUser.id ? { ...n, read: true } : n)),
    }));
  }, [currentUser]);

  const resetDemoData = useCallback(() => {
    const fresh = resetPersistedState();
    setState(fresh);
    setCurrentScreen('landing');
    window.location.hash = '';
    showToast('Demo data reset', 'All local changes cleared back to initial demo seed.');
  }, [showToast]);

  const value: AppContextValue = {
    state,
    currentUser,
    currentGraduate,
    currentMentor,
    currentEmployer,
    currentScreen,
    preselectedRole,
    selectedProjectId,
    selectedCandidateId,
    selectedOpportunityId,
    theme,
    toasts,
    navigate,
    setPreselectedRole,
    toggleTheme,
    showToast,
    dismissToast,
    loginWithEmail,
    quickDemoLogin,
    registerAccount,
    logout,
    saveGraduateProfile,
    submitProject,
    simulateMentorPickup,
    togglePublishProfile,
    applyToOpportunity,
    saveMentorSetup,
    claimProjectForReview,
    submitMentorReview,
    saveEmployerSetup,
    createOpportunity,
    updateApplicationStatus,
    hireCandidateDirect,
    inviteCandidateToApply,
    markNotificationRead,
    markAllNotificationsRead,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
