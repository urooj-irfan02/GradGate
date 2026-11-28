import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Mail,
  PlusCircle,
  Search,
  Send,
  ShieldCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  DEMO_EMPLOYER_SETUP_FORM,
  DEMO_JOB_POSTING_FORM,
  SKILL_CATALOG,
} from '../../lib/demo-data';
import { formatShortDate } from '../../lib/storage';
import { OpportunityType } from '../../types';
import { DashboardLayout } from '../layout/DashboardLayout';
import { DataTable, OpportunityCard, ProfileCard, StatCard } from '../layout/Cards';
import {
  Avatar,
  Button,
  Card,
  DemoFillButton,
  EmptyState,
  Input,
  Modal,
  ProgressBar,
  Select,
  StatusBadge,
  Textarea,
} from '../ui/Primitives';

/* -------------------------------------------------------------------------- */
/* Screen 11: Employer Setup                                                  */
/* -------------------------------------------------------------------------- */
export function EmployerSetupScreen() {
  const { currentEmployer, saveEmployerSetup, navigate } = useApp();

  const [contactName, setContactName] = useState(currentEmployer?.contactName ?? '');
  const [companyName, setCompanyName] = useState(currentEmployer?.companyName ?? '');
  const [industry, setIndustry] = useState(currentEmployer?.industry ?? '');
  const [companySize, setCompanySize] = useState(currentEmployer?.companySize ?? '10-25 employees');
  const [location, setLocation] = useState(currentEmployer?.location ?? '');
  const [website, setWebsite] = useState(currentEmployer?.website ?? '');
  const [hiringNeeds, setHiringNeeds] = useState(currentEmployer?.hiringNeeds ?? '');
  const [mentorshipCommitment, setMentorshipCommitment] = useState(
    currentEmployer?.mentorshipCommitment ?? ''
  );

  useEffect(() => {
    if (!currentEmployer) return;
    setContactName(currentEmployer.contactName);
    setCompanyName(currentEmployer.companyName);
    setIndustry(currentEmployer.industry);
    setCompanySize(currentEmployer.companySize);
    setLocation(currentEmployer.location);
    setWebsite(currentEmployer.website);
    setHiringNeeds(currentEmployer.hiringNeeds);
    setMentorshipCommitment(currentEmployer.mentorshipCommitment);
  }, [currentEmployer]);

  const handleFillDemo = () => {
    setContactName(DEMO_EMPLOYER_SETUP_FORM.contactName);
    setCompanyName(DEMO_EMPLOYER_SETUP_FORM.companyName);
    setIndustry(DEMO_EMPLOYER_SETUP_FORM.industry);
    setCompanySize(DEMO_EMPLOYER_SETUP_FORM.companySize);
    setLocation(DEMO_EMPLOYER_SETUP_FORM.location);
    setWebsite(DEMO_EMPLOYER_SETUP_FORM.website);
    setHiringNeeds(DEMO_EMPLOYER_SETUP_FORM.hiringNeeds);
    setMentorshipCommitment(DEMO_EMPLOYER_SETUP_FORM.mentorshipCommitment);
  };

  const handleSubmit = (e: React.FormEvent, goPost = true) => {
    e.preventDefault();
    saveEmployerSetup({
      contactName,
      companyName,
      industry,
      companySize,
      location,
      website,
      hiringNeeds,
      mentorshipCommitment,
    });
    navigate(goPost ? 'employer-post-role' : 'employer-dashboard');
  };

  return (
    <DashboardLayout
      title="Employer Setup"
      subtitle="Register your company and describe the junior roles or paid tasks you need."
      headerAction={<DemoFillButton onClick={handleFillDemo} />}
    >
      <form onSubmit={(e) => handleSubmit(e, true)} className="space-y-6">
        <Card className="p-6 space-y-5">
          <div className="flex items-center justify-between gap-4 flex-wrap border-b border-[#D6D3D1] dark:border-[#44403C] pb-4">
            <div>
              <h2 className="font-display text-xl font-bold">Company Details</h2>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
                Shown on your paid role cards to mentor-verified graduates.
              </p>
            </div>
            <DemoFillButton onClick={handleFillDemo} />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Company name"
              placeholder="e.g. Kestrel Labs"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
            />
            <Input
              label="Your name"
              placeholder="e.g. Ali Raza"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              required
            />
            <Input
              label="Industry"
              placeholder="e.g. Fintech & Developer Tools"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              required
            />
            <Select
              label="Team size"
              value={companySize}
              onChange={(e) => setCompanySize(e.target.value)}
            >
              <option value="1-10 employees">1–10 employees</option>
              <option value="10-25 employees">10–25 employees</option>
              <option value="25-60 employees">25–60 employees</option>
              <option value="60-150 employees">60–150 employees</option>
              <option value="150+ employees">150+ employees</option>
            </Select>
            <Input
              label="Primary location"
              placeholder="e.g. Lahore / Remote"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
            <Input
              label="Company website"
              type="url"
              placeholder="https://company.io"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <Textarea
            label="What do you need?"
            rows={3}
            placeholder="Describe the kind of junior engineer or designer your team is ready to support."
            value={hiringNeeds}
            onChange={(e) => setHiringNeeds(e.target.value)}
            required
          />

          <Textarea
            label="Onboarding & mentorship support"
            rows={2}
            placeholder="How will senior teammates review their early work?"
            value={mentorshipCommitment}
            onChange={(e) => setMentorshipCommitment(e.target.value)}
          />
        </Card>

        <div className="flex flex-wrap justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={(e) => handleSubmit(e, false)}
          >
            Save & go to dashboard
          </Button>
          <Button type="submit">Save and continue to post a role</Button>
        </div>
      </form>
    </DashboardLayout>
  );
}

/* -------------------------------------------------------------------------- */
/* Screen 12: Post a Role / Paid Task                                         */
/* -------------------------------------------------------------------------- */
export function EmployerPostRoleScreen() {
  const { currentEmployer, createOpportunity, navigate } = useApp();

  const [title, setTitle] = useState('');
  const [type, setType] = useState<OpportunityType>('Entry-level role');
  const [skills, setSkills] = useState<string[]>([]);
  const [pay, setPay] = useState('');
  const [location, setLocation] = useState('');
  const [workMode, setWorkMode] = useState<'Remote' | 'Hybrid' | 'On-site'>('Remote');
  const [deadline, setDeadline] = useState('2026-12-24');
  const [description, setDescription] = useState('');
  const [deliverables, setDeliverables] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [error, setError] = useState('');

  const handleFillDemo = () => {
    setTitle(DEMO_JOB_POSTING_FORM.title);
    setType(DEMO_JOB_POSTING_FORM.type);
    setSkills(DEMO_JOB_POSTING_FORM.skills);
    setPay(DEMO_JOB_POSTING_FORM.pay);
    setLocation(DEMO_JOB_POSTING_FORM.location);
    setWorkMode(DEMO_JOB_POSTING_FORM.workMode);
    setDeadline(DEMO_JOB_POSTING_FORM.deadline);
    setDescription(DEMO_JOB_POSTING_FORM.description);
    setDeliverables(DEMO_JOB_POSTING_FORM.deliverables);
    setError('');
  };

  const toggleSkill = (skill: string) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = createOpportunity({
      title,
      type,
      skills,
      pay,
      location: location || workMode,
      workMode,
      deadline,
      description,
      deliverables,
    });
    if (!res.ok) {
      setError(res.error || 'Could not post role.');
      return;
    }
    navigate('employer-dashboard');
  };

  return (
    <DashboardLayout
      title="Post a Role or Paid Task"
      subtitle="Paid entry-level roles and scoped paid tasks—shown exclusively to mentor-verified graduates."
      headerAction={
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setPreviewMode((p) => !p)}
          >
            {previewMode ? 'Back to editor' : 'Preview card'}
          </Button>
          <DemoFillButton onClick={handleFillDemo} />
        </div>
      }
    >
      {previewMode ? (
        <div className="max-w-xl mx-auto space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#57534E] dark:text-[#A8A29E]">
            Live Graduate Card Preview
          </p>
          <OpportunityCard
            opportunity={{
              id: 'preview',
              employerId: currentEmployer?.id ?? 'emp-1',
              companyName: currentEmployer?.companyName || 'Your Company',
              title: title || 'Untitled Entry-Level Role',
              type,
              skills: skills.length ? skills : ['React', 'TypeScript'],
              pay: pay || 'Pay required before publishing',
              location: location || workMode,
              workMode,
              deadline,
              description: description || 'Role summary will appear here.',
              deliverables,
              status: 'Active',
              createdAt: new Date().toISOString(),
            }}
            skillMatch={92}
            onApply={() => {}}
          />
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between gap-4 flex-wrap border-b border-[#D6D3D1] dark:border-[#44403C] pb-4">
              <div>
                <h2 className="font-display text-xl font-bold">Role & Compensation Details</h2>
                <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
                  Platform rule: Pay is mandatory. There is intentionally no “years of experience” field.
                </p>
              </div>
              <DemoFillButton onClick={handleFillDemo} />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Title"
                placeholder="e.g. Junior Frontend Engineer (Design Systems)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <Select
                label="Type"
                value={type}
                onChange={(e) => setType(e.target.value as OpportunityType)}
              >
                <option value="Entry-level role">Entry-level role</option>
                <option value="Paid task">Paid task</option>
              </Select>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <Input
                label="Pay (mandatory)"
                placeholder="e.g. PKR 165,000 / month or PKR 45,000 fixed"
                value={pay}
                onChange={(e) => {
                  setPay(e.target.value);
                  if (error) setError('');
                }}
                hint="Unpaid postings are blocked by Grad Gate rules."
              />
              <Input
                label="Location"
                placeholder="e.g. Lahore / Remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <Select
                  label="Work mode"
                  value={workMode}
                  onChange={(e) => setWorkMode(e.target.value as 'Remote' | 'Hybrid' | 'On-site')}
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </Select>
                <Input
                  label="Deadline"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold">Skills needed</label>
              <div className="flex flex-wrap gap-2">
                {SKILL_CATALOG.slice(0, 12).map((skill) => {
                  const selected = skills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#C2410C] text-white'
                          : 'bg-[#E7E5E4] dark:bg-[#292524] text-[#57534E] dark:text-[#D6D3D1]'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>

            <Textarea
              label="Role or task description"
              rows={3}
              placeholder="Describe the product area, team mentorship, and what a verified graduate will work on."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

            <Textarea
              label="Expected deliverables (first 30 days or task scope)"
              rows={2}
              placeholder="Clear milestones help verified juniors deliver with confidence."
              value={deliverables}
              onChange={(e) => setDeliverables(e.target.value)}
            />

            {error && (
              <div className="rounded-lg border border-[#DC2626]/40 bg-[#DC2626]/10 px-4 py-3 text-sm font-semibold text-[#DC2626]">
                {error}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#D6D3D1] dark:border-[#44403C]">
              <span className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                Visible only to published, mentor-verified graduates
              </span>
              <Button type="submit" size="lg">
                Post role
              </Button>
            </div>
          </Card>
        </form>
      )}
    </DashboardLayout>
  );
}

/* -------------------------------------------------------------------------- */
/* Screen 13: Employer Dashboard                                              */
/* -------------------------------------------------------------------------- */
export function EmployerDashboardScreen() {
  const {
    state,
    currentEmployer,
    updateApplicationStatus,
    navigate,
  } = useApp();

  const myPostings = currentEmployer
    ? state.opportunities.filter((o) => o.employerId === currentEmployer.id)
    : state.opportunities;

  const [selectedOppId, setSelectedOppId] = useState<string>('all');
  const [hireModalAppId, setHireModalAppId] = useState<string | null>(null);

  const myOppIds = new Set(myPostings.map((o) => o.id));
  const allRelevantApps = state.applications.filter((a) => myOppIds.has(a.opportunityId));

  const filteredApps = allRelevantApps
    .filter((a) => selectedOppId === 'all' || a.opportunityId === selectedOppId)
    .sort((a, b) => {
      const gradA = state.graduates.find((g) => g.id === a.graduateId);
      const gradB = state.graduates.find((g) => g.id === b.graduateId);
      return (gradB?.readinessScore ?? 0) - (gradA?.readinessScore ?? 0);
    });

  const hireTargetApp = hireModalAppId
    ? state.applications.find((a) => a.id === hireModalAppId)
    : null;
  const hireTargetGrad = hireTargetApp
    ? state.graduates.find((g) => g.id === hireTargetApp.graduateId)
    : null;
  const hireTargetOpp = hireTargetApp
    ? state.opportunities.find((o) => o.id === hireTargetApp.opportunityId)
    : null;

  const shortlistedCount = allRelevantApps.filter((a) => a.status === 'Shortlisted').length;
  const hiredCount = allRelevantApps.filter((a) => a.status === 'Hired').length;

  return (
    <DashboardLayout
      title={currentEmployer?.companyName ? `${currentEmployer.companyName} · Hiring` : 'Employer Dashboard'}
      subtitle="Review verified applicants sorted by mentor readiness score."
      headerAction={
        <div className="flex items-center gap-2">
          <Button size="sm" variant="secondary" onClick={() => navigate('employer-browse')}>
            <Users className="w-3.5 h-3.5" />
            <span>Browse graduates</span>
          </Button>
          <Button size="sm" onClick={() => navigate('employer-post-role')}>
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Post role</span>
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Active Postings" value={myPostings.length} meta="Paid roles & tasks" />
          <StatCard label="Verified Applicants" value={allRelevantApps.length} meta="Sorted by readiness" />
          <StatCard label="Shortlisted" value={shortlistedCount} meta="Ready for interview" />
          <StatCard label="Hired" value={hiredCount} meta="Confirmed offers" />
        </div>

        {/* Postings + Score Distribution Analytics */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Your Postings</h2>
              {selectedOppId !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedOppId('all')}
                  className="text-xs font-semibold text-[#C2410C] hover:underline cursor-pointer"
                >
                  Show all applicants
                </button>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {myPostings.map((opp) => {
                const count = allRelevantApps.filter((a) => a.opportunityId === opp.id).length;
                const active = selectedOppId === opp.id;
                return (
                  <button
                    key={opp.id}
                    type="button"
                    onClick={() => setSelectedOppId(active ? 'all' : opp.id)}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FAFAF9] dark:bg-[#1C1917] border-[#C2410C]'
                        : 'bg-[#F5F5F4] dark:bg-[#1C1917] border-[#D6D3D1] dark:border-[#44403C] hover:border-[#78716C]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <StatusBadge status={opp.type} />
                      <span className="font-mono text-xs font-bold tabular-nums text-[#C2410C]">
                        {count} applicant{count === 1 ? '' : 's'}
                      </span>
                    </div>
                    <p className="font-display text-base font-bold">{opp.title}</p>
                    <p className="font-mono text-xs text-[#57534E] dark:text-[#A8A29E] mt-1">
                      {opp.pay}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <Card className="lg:col-span-5 p-5 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold">Verified Pool Readiness</h3>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                Platform-wide distribution of mentor-scored graduates
              </p>
            </div>
            <div className="space-y-3">
              {state.stats.scoreDistribution.map((band) => {
                const pct = Math.round((band.count / 148) * 100);
                return (
                  <div key={band.band} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold">Score {band.band}</span>
                      <span className="font-mono tabular-nums text-[#57534E] dark:text-[#A8A29E]">
                        {band.count} grads ({pct}%)
                      </span>
                    </div>
                    <ProgressBar value={pct} />
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Applicants Sorted by Readiness Score */}
        <div className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="font-display text-2xl font-bold">Applicants (Sorted by Readiness Score)</h2>
            <span className="text-xs text-[#57534E] dark:text-[#A8A29E]">
              {filteredApps.length} candidate{filteredApps.length === 1 ? '' : 's'}
            </span>
          </div>

          <DataTable
            rows={filteredApps}
            keyExtractor={(a) => a.id}
            emptyMessage="No applicants yet for this posting. Your role is being shown to matching verified graduates."
            columns={[
              {
                key: 'candidate',
                header: 'Candidate',
                render: (a) => {
                  const grad = state.graduates.find((g) => g.id === a.graduateId);
                  const mentor = grad?.verifiedByMentorId
                    ? state.mentors.find((m) => m.id === grad.verifiedByMentorId)
                    : null;
                  return (
                    <div className="flex items-center gap-3">
                      <Avatar name={grad?.name ?? 'G'} size="sm" />
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            grad && navigate('employer-candidate', { candidateId: grad.id })
                          }
                          className="font-semibold text-[#1C1917] dark:text-[#FAFAF9] hover:text-[#C2410C] text-left cursor-pointer"
                        >
                          {grad?.name}
                        </button>
                        <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                          {grad?.headline} {mentor ? `· Vouched by ${mentor.name}` : ''}
                        </p>
                      </div>
                    </div>
                  );
                },
              },
              {
                key: 'posting',
                header: 'Applied Role',
                render: (a) => {
                  const opp = state.opportunities.find((o) => o.id === a.opportunityId);
                  return <span className="text-xs font-semibold">{opp?.title ?? '—'}</span>;
                },
              },
              {
                key: 'score',
                header: 'Readiness',
                align: 'right',
                render: (a) => {
                  const grad = state.graduates.find((g) => g.id === a.graduateId);
                  return (
                    <span className="font-mono font-bold text-[#C2410C] dark:text-[#FB923C] tabular-nums">
                      {grad?.readinessScore ?? '—'}/100
                    </span>
                  );
                },
              },
              {
                key: 'status',
                header: 'Status',
                render: (a) => <StatusBadge status={a.status} />,
              },
              {
                key: 'actions',
                header: 'Actions',
                align: 'right',
                render: (a) => {
                  const grad = state.graduates.find((g) => g.id === a.graduateId);
                  return (
                    <div className="inline-flex items-center gap-2 justify-end">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          grad && navigate('employer-candidate', { candidateId: grad.id })
                        }
                      >
                        Proof
                      </Button>
                      {a.status === 'Applied' && (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => updateApplicationStatus(a.id, 'Shortlisted')}
                        >
                          Shortlist
                        </Button>
                      )}
                      {a.status !== 'Hired' && (
                        <Button size="sm" onClick={() => setHireModalAppId(a.id)}>
                          Hire
                        </Button>
                      )}
                    </div>
                  );
                },
              },
            ]}
          />
        </div>
      </div>

      <Modal
        open={Boolean(hireModalAppId)}
        onClose={() => setHireModalAppId(null)}
        title="Confirm hire"
        description={
          hireTargetGrad
            ? `Mark ${hireTargetGrad.name} as Hired for ${hireTargetOpp?.title ?? 'this role'} and send an immediate notification.`
            : undefined
        }
      >
        <div className="space-y-4">
          <div className="rounded-lg border border-[#D6D3D1] dark:border-[#44403C] bg-[#F5F5F4] dark:bg-[#141210] p-4 text-sm space-y-1">
            <p className="font-semibold">{hireTargetGrad?.name}</p>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
              Readiness Score: {hireTargetGrad?.readinessScore}/100 · Pay: {hireTargetOpp?.pay}
            </p>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setHireModalAppId(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (hireModalAppId) updateApplicationStatus(hireModalAppId, 'Hired');
                setHireModalAppId(null);
              }}
            >
              Confirm hire
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}

/* -------------------------------------------------------------------------- */
/* Screen 14: Browse Graduates (Employer)                                     */
/* -------------------------------------------------------------------------- */
export function EmployerBrowseScreen() {
  const { state, currentEmployer, navigate, inviteCandidateToApply } = useApp();

  const [search, setSearch] = useState('');
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [minScore, setMinScore] = useState<number>(0);

  const [inviteGradId, setInviteGradId] = useState<string | null>(null);
  const employerOpps = currentEmployer
    ? state.opportunities.filter((o) => o.employerId === currentEmployer.id)
    : state.opportunities;
  const [inviteOppId, setInviteOppId] = useState<string>(employerOpps[0]?.id ?? '');
  const [inviteMessage, setInviteMessage] = useState(
    'We reviewed your mentor-verified project and would love to invite you to apply.'
  );

  // FR-26 & Acceptance Criterion 6: ONLY published AND mentor-verified graduates appear
  const verifiedPublishedGraduates = state.graduates
    .filter((g) => g.isVerified && g.isPublished)
    .filter((g) => {
      if (minScore > 0 && (g.readinessScore ?? 0) < minScore) return false;
      if (skillFilter !== 'All' && !g.skills.includes(skillFilter)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${g.name} ${g.headline} ${g.skills.join(' ')} ${g.university}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => (b.readinessScore ?? 0) - (a.readinessScore ?? 0));

  const inviteTargetGrad = inviteGradId
    ? state.graduates.find((g) => g.id === inviteGradId)
    : null;

  return (
    <DashboardLayout
      title="Browse Verified Graduates"
      subtitle="Only published, mentor-verified candidates appear here—find ready juniors without waiting for applications."
    >
      <div className="space-y-6">
        <Card className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by name, role headline, university, or skill..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#141210] focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <Select
              value={minScore}
              onChange={(e) => setMinScore(Number(e.target.value))}
              aria-label="Minimum readiness score"
              className="md:w-48"
            >
              <option value={0}>All readiness scores</option>
              <option value={80}>80+ Readiness</option>
              <option value={85}>85+ Readiness</option>
              <option value={90}>90+ Readiness</option>
            </Select>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'React', 'TypeScript', 'Figma', 'Tailwind CSS', 'Node.js', 'Accessibility (WCAG)'].map(
              (skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => setSkillFilter(skill)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                    skillFilter === skill
                      ? 'bg-[#C2410C] text-white'
                      : 'bg-[#E7E5E4] dark:bg-[#292524] text-[#57534E] dark:text-[#D6D3D1]'
                  }`}
                >
                  {skill}
                </button>
              )
            )}
          </div>
        </Card>

        {verifiedPublishedGraduates.length === 0 ? (
          <EmptyState
            icon={<Users className="w-6 h-6" />}
            title="No matches for these filters"
            description="Try fewer skill filters or lower the minimum readiness score to see verified graduates."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSearch('');
                  setSkillFilter('All');
                  setMinScore(0);
                }}
              >
                Reset filters
              </Button>
            }
          />
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {verifiedPublishedGraduates.map((grad) => {
              const mentor = grad.verifiedByMentorId
                ? state.mentors.find((m) => m.id === grad.verifiedByMentorId)
                : null;
              return (
                <ProfileCard
                  key={grad.id}
                  graduate={grad}
                  mentor={mentor}
                  onViewProfile={() =>
                    navigate('employer-candidate', { candidateId: grad.id })
                  }
                  onInvite={() => {
                    setInviteGradId(grad.id);
                    setInviteOppId(employerOpps[0]?.id ?? '');
                  }}
                />
              );
            })}
          </div>
        )}
      </div>

      <Modal
        open={Boolean(inviteGradId)}
        onClose={() => setInviteGradId(null)}
        title={`Invite ${inviteTargetGrad?.name ?? 'candidate'} to apply`}
        description="Send a direct invitation linked to one of your paid roles or tasks."
      >
        <div className="space-y-4">
          <Select
            label="Select posting"
            value={inviteOppId}
            onChange={(e) => setInviteOppId(e.target.value)}
          >
            {employerOpps.map((opp) => (
              <option key={opp.id} value={opp.id}>
                {opp.title} ({opp.pay})
              </option>
            ))}
          </Select>

          <Textarea
            label="Message"
            rows={3}
            value={inviteMessage}
            onChange={(e) => setInviteMessage(e.target.value)}
          />

          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setInviteGradId(null)}>
              Cancel
            </Button>
            <Button
              disabled={!inviteOppId}
              onClick={() => {
                if (inviteGradId && inviteOppId) {
                  inviteCandidateToApply(inviteGradId, inviteOppId, inviteMessage);
                }
                setInviteGradId(null);
              }}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send invite</span>
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}

/* -------------------------------------------------------------------------- */
/* Screen 15: Candidate View (Employer)                                       */
/* -------------------------------------------------------------------------- */
export function EmployerCandidateScreen() {
  const {
    state,
    currentEmployer,
    selectedCandidateId,
    navigate,
    updateApplicationStatus,
    hireCandidateDirect,
    inviteCandidateToApply,
    showToast,
  } = useApp();

  const candidate =
    (selectedCandidateId ? state.graduates.find((g) => g.id === selectedCandidateId) : null) ??
    state.graduates.find((g) => g.isVerified && g.isPublished) ??
    null;

  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactMsg, setContactMsg] = useState(
    'Hi! We reviewed your mentor-verified project on Grad Gate and would love to schedule a 20-minute intro chat this week.'
  );

  const employerOpps = currentEmployer
    ? state.opportunities.filter((o) => o.employerId === currentEmployer.id)
    : state.opportunities;
  const [selectedOppId, setSelectedOppId] = useState<string>(employerOpps[0]?.id ?? '');

  if (!candidate || !candidate.isPublished || !candidate.isVerified) {
    return (
      <DashboardLayout title="Candidate View">
        <EmptyState
          icon={<ShieldCheck className="w-6 h-6" />}
          title="This profile isn't published"
          description="Only published, mentor-verified graduate profiles can be viewed by employers."
          action={<Button onClick={() => navigate('employer-browse')}>Back to Browse</Button>}
        />
      </DashboardLayout>
    );
  }

  const reviewedProjects = state.projects.filter(
    (p) => p.graduateId === candidate.id && p.status === 'Reviewed'
  );
  const primaryMentor = candidate.verifiedByMentorId
    ? state.mentors.find((m) => m.id === candidate.verifiedByMentorId)
    : null;

  const employerOppIds = new Set(employerOpps.map((o) => o.id));
  const candidateApp = state.applications.find(
    (a) => a.graduateId === candidate.id && employerOppIds.has(a.opportunityId)
  );

  return (
    <DashboardLayout
      title={candidate.name}
      subtitle={`${candidate.headline} · Mentor readiness proof`}
      headerAction={
        <Button size="sm" variant="secondary" onClick={() => navigate('employer-browse')}>
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All graduates</span>
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Candidate Summary & Actions */}
        <Card className="p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <Avatar name={candidate.name} size="lg" />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status="Mentor verified" />
                  {candidateApp && <StatusBadge status={candidateApp.status} />}
                </div>
                <h2 className="font-display text-3xl font-bold">{candidate.name}</h2>
                <p className="text-sm font-semibold text-[#57534E] dark:text-[#D6D3D1]">
                  {candidate.headline} · {candidate.university} ({candidate.graduationYear}) · {candidate.location}
                </p>
                <p className="text-sm text-[#57534E] dark:text-[#A8A29E] max-w-2xl">{candidate.bio}</p>
              </div>
            </div>

            <div className="rounded-xl border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#141210] p-5 text-left lg:text-right shrink-0 min-w-[200px]">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#57534E] dark:text-[#A8A29E]">
                Readiness Score
              </p>
              <p className="font-mono text-4xl font-bold text-[#C2410C] dark:text-[#FB923C] tabular-nums mt-1">
                {candidate.readinessScore}/100
              </p>
              {primaryMentor && (
                <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-1">
                  Vouched by {primaryMentor.name} ({primaryMentor.company})
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#D6D3D1] dark:border-[#44403C] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
              Skills: {candidate.skills.join(' · ')}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {candidateApp && candidateApp.status === 'Applied' && (
                <Button
                  variant="secondary"
                  onClick={() => updateApplicationStatus(candidateApp.id, 'Shortlisted')}
                >
                  Shortlist
                </Button>
              )}
              {!candidateApp && employerOpps[0] && (
                <Button
                  variant="secondary"
                  onClick={() =>
                    inviteCandidateToApply(
                      candidate.id,
                      employerOpps[0].id,
                      `Invited by ${currentEmployer?.companyName ?? 'Employer'}`
                    )
                  }
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Invite to apply</span>
                </Button>
              )}
              <Button variant="secondary" onClick={() => setContactModalOpen(true)}>
                <Mail className="w-4 h-4" />
                <span>Contact</span>
              </Button>
              {candidateApp?.status !== 'Hired' ? (
                <Button onClick={() => setHireModalOpen(true)}>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Hire</span>
                </Button>
              ) : (
                <StatusBadge status="Hired" />
              )}
            </div>
          </div>
        </Card>

        {/* Reviewed Projects & Mentor Critiques */}
        <div className="space-y-4">
          <h3 className="font-display text-2xl font-bold">Work Proof & Mentor Evaluation</h3>
          {reviewedProjects.map((proj) => {
            const rev = state.reviews.find((r) => r.projectId === proj.id);
            const mentor = rev ? state.mentors.find((m) => m.id === rev.mentorId) : null;
            return (
              <Card key={proj.id} className="p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#D6D3D1] dark:border-[#44403C] pb-4">
                  <div>
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                      {proj.category} · Reviewed {formatShortDate(proj.reviewedAt || proj.submittedAt)}
                    </p>
                    <h4 className="font-display text-2xl font-bold mt-1">{proj.title}</h4>
                    <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] mt-1">{proj.summary}</p>
                    <div className="flex flex-wrap gap-4 pt-3 text-xs font-semibold">
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[#C2410C] hover:underline"
                        >
                          Live demo <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {proj.repoUrl && (
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[#C2410C] hover:underline"
                        >
                          GitHub / Case study <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {rev && (
                    <div className="shrink-0 sm:text-right">
                      <span className="font-mono text-3xl font-bold text-[#C2410C] dark:text-[#FB923C] tabular-nums">
                        {rev.readinessScore}/100
                      </span>
                      <span className="block text-xs text-[#78716C]">Mentor score</span>
                    </div>
                  )}
                </div>

                {rev && (
                  <>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <ProgressBar value={rev.rubric.craftAndExecution} label="Craft & Execution" />
                      <ProgressBar value={rev.rubric.problemSolving} label="Problem Solving" />
                      <ProgressBar value={rev.rubric.productionReadiness} label="Production Readiness" />
                      <ProgressBar value={rev.rubric.communication} label="Communication" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 pt-2">
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#15803D] dark:text-[#4ADE80]">
                          Mentor Strengths Note
                        </p>
                        <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] leading-relaxed">
                          {rev.strengths}
                        </p>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#B45309] dark:text-[#FBBF24]">
                          Mentor Growth Note
                        </p>
                        <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] leading-relaxed">
                          {rev.improvements}
                        </p>
                      </div>
                    </div>

                    {mentor && (
                      <p className="text-xs text-[#57534E] dark:text-[#A8A29E] pt-3 border-t border-[#D6D3D1] dark:border-[#44403C]">
                        Evaluated by <strong className="text-[#1C1917] dark:text-[#FAFAF9]">{mentor.name}</strong>, {mentor.title} at {mentor.company} ({mentor.yearsExperience} yrs experience)
                      </p>
                    )}
                  </>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      {/* Contact Modal */}
      <Modal
        open={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        title={`Contact ${candidate.name}`}
        description={`Send an interview or paid-task note directly to ${candidate.email}.`}
      >
        <div className="space-y-4">
          <Textarea
            label="Message"
            rows={4}
            value={contactMsg}
            onChange={(e) => setContactMsg(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setContactModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setContactModalOpen(false);
                showToast('Message sent', `${candidate.name} received your outreach note.`, 'success');
              }}
            >
              Send message
            </Button>
          </div>
        </div>
      </Modal>

      {/* Confirm Hire Modal (FR-18 & Acceptance Criterion 5) */}
      <Modal
        open={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
        title="Confirm hire"
        description={`Confirm hiring ${candidate.name}. Their status will become Hired and they will be notified immediately.`}
      >
        <div className="space-y-4">
          {!candidateApp && employerOpps.length > 0 && (
            <Select
              label="Role or paid task"
              value={selectedOppId}
              onChange={(e) => setSelectedOppId(e.target.value)}
            >
              {employerOpps.map((opp) => (
                <option key={opp.id} value={opp.id}>
                  {opp.title} ({opp.pay})
                </option>
              ))}
            </Select>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setHireModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                hireCandidateDirect(candidate.id, candidateApp?.opportunityId || selectedOppId);
                setHireModalOpen(false);
              }}
            >
              Confirm hire
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
