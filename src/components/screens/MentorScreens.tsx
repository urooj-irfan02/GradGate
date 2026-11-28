import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, ClipboardList, ExternalLink, Inbox } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DEMO_MENTOR_REVIEW_FORM, DEMO_MENTOR_SETUP_FORM } from '../../lib/demo-data';
import { formatShortDate } from '../../lib/storage';
import { RubricScores } from '../../types';
import { DashboardLayout } from '../layout/DashboardLayout';
import { StatCard } from '../layout/Cards';
import {
  Avatar,
  Button,
  Card,
  DemoFillButton,
  EmptyState,
  Input,
  ProgressBar,
  Select,
  StatusBadge,
  Textarea,
} from '../ui/Primitives';

const MENTOR_SPECIALTIES = [
  'Frontend Engineering',
  'Full-Stack',
  'Product & UI/UX Design',
  'Backend & APIs',
  'Design Systems',
  'Mobile',
];

/* -------------------------------------------------------------------------- */
/* Screen 9: Mentor Setup                                                     */
/* -------------------------------------------------------------------------- */
export function MentorSetupScreen() {
  const { currentMentor, saveMentorSetup, navigate } = useApp();

  const [name, setName] = useState(currentMentor?.name ?? '');
  const [title, setTitle] = useState(currentMentor?.title ?? '');
  const [company, setCompany] = useState(currentMentor?.company ?? '');
  const [yearsExperience, setYearsExperience] = useState(currentMentor?.yearsExperience ?? 5);
  const [hoursPerWeek, setHoursPerWeek] = useState(currentMentor?.hoursPerWeek ?? 4);
  const [verificationMethod, setVerificationMethod] = useState<'LinkedIn' | 'Company Email'>(
    currentMentor?.verificationMethod ?? 'Company Email'
  );
  const [linkedinUrl, setLinkedinUrl] = useState(currentMentor?.linkedinUrl ?? '');
  const [specialties, setSpecialties] = useState<string[]>(currentMentor?.specialties ?? []);
  const [bio, setBio] = useState(currentMentor?.bio ?? '');

  useEffect(() => {
    if (!currentMentor) return;
    setName(currentMentor.name);
    setTitle(currentMentor.title);
    setCompany(currentMentor.company);
    setYearsExperience(currentMentor.yearsExperience);
    setHoursPerWeek(currentMentor.hoursPerWeek);
    setVerificationMethod(currentMentor.verificationMethod);
    setLinkedinUrl(currentMentor.linkedinUrl);
    setSpecialties(currentMentor.specialties);
    setBio(currentMentor.bio);
  }, [currentMentor]);

  const handleFillDemo = () => {
    setName(DEMO_MENTOR_SETUP_FORM.name);
    setTitle(DEMO_MENTOR_SETUP_FORM.title);
    setCompany(DEMO_MENTOR_SETUP_FORM.company);
    setYearsExperience(DEMO_MENTOR_SETUP_FORM.yearsExperience);
    setHoursPerWeek(DEMO_MENTOR_SETUP_FORM.hoursPerWeek);
    setVerificationMethod(DEMO_MENTOR_SETUP_FORM.verificationMethod);
    setLinkedinUrl(DEMO_MENTOR_SETUP_FORM.linkedinUrl);
    setSpecialties(DEMO_MENTOR_SETUP_FORM.specialties);
    setBio(DEMO_MENTOR_SETUP_FORM.bio);
  };

  const toggleSpecialty = (spec: string) => {
    setSpecialties((prev) =>
      prev.includes(spec) ? prev.filter((s) => s !== spec) : [...prev, spec]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMentorSetup({
      name,
      title,
      company,
      yearsExperience: Number(yearsExperience) || 5,
      hoursPerWeek: Number(hoursPerWeek) || 4,
      verificationMethod,
      linkedinUrl,
      specialties,
      bio,
    });
    navigate('mentor-dashboard');
  };

  return (
    <DashboardLayout
      title="Mentor Setup"
      subtitle="Verify your industry experience and choose how many hours per week you can give."
      headerAction={<DemoFillButton onClick={handleFillDemo} />}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="p-6 space-y-5">
          <div className="flex items-center justify-between gap-4 flex-wrap border-b border-[#D6D3D1] dark:border-[#44403C] pb-4">
            <div>
              <h2 className="font-display text-xl font-bold">Verify my experience</h2>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
                Reviews are capped at 15–20 minutes each—no ongoing coaching commitments.
              </p>
            </div>
            <DemoFillButton onClick={handleFillDemo} />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Saif Mansoor"
              required
            />
            <Input
              label="Current role title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Staff Design Engineer"
              required
            />
            <Input
              label="Company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Careem"
              required
            />
            <Input
              label="Years in industry"
              type="number"
              min={2}
              max={40}
              value={yearsExperience}
              onChange={(e) => setYearsExperience(Number(e.target.value))}
              required
            />
            <Select
              label="Verification method"
              value={verificationMethod}
              onChange={(e) =>
                setVerificationMethod(e.target.value as 'LinkedIn' | 'Company Email')
              }
            >
              <option value="Company Email">Company Email</option>
              <option value="LinkedIn">LinkedIn</option>
            </Select>
            <Input
              label="LinkedIn profile URL"
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://linkedin.com/in/..."
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold">Domains you can review</label>
            <div className="flex flex-wrap gap-2">
              {MENTOR_SPECIALTIES.map((spec) => {
                const selected = specialties.includes(spec);
                return (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => toggleSpecialty(spec)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#C2410C] text-white'
                        : 'bg-[#E7E5E4] dark:bg-[#292524] text-[#57534E] dark:text-[#D6D3D1]'
                    }`}
                  >
                    {spec}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 items-start">
            <Select
              label="Hours per week"
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
            >
              <option value={2}>2 hours / week (~6 reviews/mo)</option>
              <option value={4}>4 hours / week (~12 reviews/mo)</option>
              <option value={6}>6 hours / week (~18 reviews/mo)</option>
              <option value={8}>8 hours / week (~24 reviews/mo)</option>
            </Select>
            <Textarea
              label="Short reviewer bio"
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="What kind of craft or architecture do you focus on?"
            />
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="submit" size="lg">
            Save availability & verify
          </Button>
        </div>
      </form>
    </DashboardLayout>
  );
}

/* -------------------------------------------------------------------------- */
/* Screen 10: Mentor Dashboard & Side-by-Side Review Form                     */
/* -------------------------------------------------------------------------- */
export function MentorDashboardScreen() {
  const { state, currentMentor, claimProjectForReview, submitMentorReview } = useApp();

  const [filter, setFilter] = useState<'queue' | 'reviewed' | 'all'>('queue');
  const queueProjects = state.projects.filter((p) => {
    if (p.status === 'Draft') return false;
    if (filter === 'queue') return p.status === 'Submitted' || p.status === 'Under review';
    if (filter === 'reviewed') return p.status === 'Reviewed';
    return true;
  });

  const [activeProjectId, setActiveProjectId] = useState<string | null>(
    () => queueProjects[0]?.id ?? null
  );

  const selectedProject =
    state.projects.find((p) => p.id === activeProjectId) ?? queueProjects[0] ?? null;
  const selectedGraduate = selectedProject
    ? state.graduates.find((g) => g.id === selectedProject.graduateId)
    : null;
  const existingReview = selectedProject?.reviewId
    ? state.reviews.find((r) => r.id === selectedProject.reviewId)
    : null;

  const [rubric, setRubric] = useState<RubricScores>({
    craftAndExecution: 84,
    problemSolving: 82,
    productionReadiness: 78,
    communication: 86,
  });
  const [strengths, setStrengths] = useState('');
  const [improvements, setImprovements] = useState('');
  const [nextStep, setNextStep] = useState('');
  const [recommendToEmployers, setRecommendToEmployers] = useState(true);
  const [endorsementQuote, setEndorsementQuote] = useState('');

  // Load existing review if switching to an already-reviewed project
  useEffect(() => {
    if (existingReview) {
      setRubric(existingReview.rubric);
      setStrengths(existingReview.strengths);
      setImprovements(existingReview.improvements);
      setNextStep(existingReview.nextStep);
      setRecommendToEmployers(existingReview.recommendToEmployers);
      setEndorsementQuote(existingReview.endorsementQuote);
    } else {
      setRubric({
        craftAndExecution: 84,
        problemSolving: 82,
        productionReadiness: 78,
        communication: 86,
      });
      setStrengths('');
      setImprovements('');
      setNextStep('');
      setRecommendToEmployers(true);
      setEndorsementQuote('');
    }
  }, [selectedProject?.id, existingReview]);

  const computedScore = Math.round(
    (rubric.craftAndExecution +
      rubric.problemSolving +
      rubric.productionReadiness +
      rubric.communication) /
      4
  );

  const handleFillDemoReview = () => {
    setRubric(DEMO_MENTOR_REVIEW_FORM.rubric);
    setStrengths(DEMO_MENTOR_REVIEW_FORM.strengths);
    setImprovements(DEMO_MENTOR_REVIEW_FORM.improvements);
    setNextStep(DEMO_MENTOR_REVIEW_FORM.nextStep);
    setRecommendToEmployers(DEMO_MENTOR_REVIEW_FORM.recommendToEmployers);
    setEndorsementQuote(DEMO_MENTOR_REVIEW_FORM.endorsementQuote);
  };

  const handleSendReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;
    submitMentorReview({
      projectId: selectedProject.id,
      rubric,
      strengths,
      improvements,
      nextStep,
      recommendToEmployers,
      endorsementQuote,
    });
  };

  const pendingCount = state.projects.filter(
    (p) => p.status === 'Submitted' || p.status === 'Under review'
  ).length;

  return (
    <DashboardLayout
      title="Mentor Review Queue"
      subtitle="Inspect graduate work and complete a structured 4-part rubric in 15–20 minutes."
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Awaiting Review" value={pendingCount} meta="48h SLA queue" />
          <StatCard
            label="Reviews Completed"
            value={currentMentor?.reviewsCompleted ?? 0}
            meta="Verified submissions"
          />
          <StatCard
            label="Credits Earned"
            value={currentMentor?.creditsEarned ?? 0}
            meta="1 credit per review"
          />
          <StatCard
            label="Avg Turnaround"
            value={`${currentMentor?.avgTurnaroundHours ?? 22}h`}
            meta={`${currentMentor?.hoursPerWeek ?? 6} hrs/wk committed`}
          />
        </div>

        {/* Queue Filter & Horizontal Project Picker */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#E7E5E4] dark:bg-[#292524] w-fit">
            {(
              [
                { id: 'queue', label: 'Needs Review' },
                { id: 'reviewed', label: 'Completed' },
                { id: 'all', label: 'All Submissions' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#FAFAF9] dark:bg-[#1C1917] text-[#1C1917] dark:text-[#FAFAF9]'
                    : 'text-[#57534E] dark:text-[#A8A29E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="text-xs text-[#57534E] dark:text-[#A8A29E]">
            Showing {queueProjects.length} submission{queueProjects.length === 1 ? '' : 's'}
          </span>
        </div>

        {queueProjects.length === 0 ? (
          <EmptyState
            icon={<Inbox className="w-6 h-6" />}
            title="No submissions right now"
            description="We'll notify you as soon as a graduate project matching your specialty enters the queue."
            action={
              filter !== 'all' ? (
                <Button variant="secondary" onClick={() => setFilter('all')}>
                  View completed reviews
                </Button>
              ) : undefined
            }
          />
        ) : (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Queue List + Project Context (Left 5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-2">
                {queueProjects.map((proj) => {
                  const grad = state.graduates.find((g) => g.id === proj.graduateId);
                  const active = selectedProject?.id === proj.id;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveProjectId(proj.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FAFAF9] dark:bg-[#1C1917] border-[#C2410C]'
                          : 'bg-[#F5F5F4] dark:bg-[#1C1917]/60 border-[#D6D3D1] dark:border-[#44403C] hover:border-[#78716C]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <StatusBadge status={proj.status} />
                        <span className="text-xs text-[#78716C]">{formatShortDate(proj.submittedAt)}</span>
                      </div>
                      <p className="font-display text-base font-bold">{proj.title}</p>
                      <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
                        {grad?.name ?? 'Graduate'} · {proj.category}
                      </p>
                    </button>
                  );
                })}
              </div>

              {selectedProject && (
                <Card className="p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={selectedGraduate?.name ?? 'G'} size="sm" />
                    <div>
                      <p className="text-sm font-semibold">{selectedGraduate?.name}</p>
                      <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                        {selectedGraduate?.university} · {selectedGraduate?.headline}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <p className="font-semibold text-xs uppercase tracking-wide text-[#78716C]">Summary</p>
                    <p className="text-[#57534E] dark:text-[#D6D3D1]">{selectedProject.summary}</p>
                    <p className="font-semibold text-xs uppercase tracking-wide text-[#78716C] pt-2">
                      Problem & Execution
                    </p>
                    <p className="text-[#57534E] dark:text-[#D6D3D1]">{selectedProject.problemStatement}</p>
                    <p className="text-[#57534E] dark:text-[#D6D3D1]">{selectedProject.technicalHighlights}</p>
                  </div>

                  <p className="text-xs text-[#78716C]">
                    Stack: {selectedProject.techStack.join(' · ')}
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2 border-t border-[#D6D3D1] dark:border-[#44403C]">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2410C] hover:underline"
                      >
                        Open live demo <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {selectedProject.repoUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2410C] hover:underline"
                      >
                        Inspect repository <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  {selectedProject.status === 'Submitted' && (
                    <Button
                      size="sm"
                      variant="secondary"
                      className="w-full"
                      onClick={() => claimProjectForReview(selectedProject.id)}
                    >
                      <ClipboardList className="w-3.5 h-3.5" />
                      <span>Start review (mark Under review)</span>
                    </Button>
                  )}
                </Card>
              )}
            </div>

            {/* Structured Review Form (Right 7 cols) */}
            {selectedProject && (
              <Card className="lg:col-span-7 p-6">
                <form onSubmit={handleSendReview} className="space-y-5">
                  <div className="flex items-start justify-between gap-4 flex-wrap border-b border-[#D6D3D1] dark:border-[#44403C] pb-4">
                    <div>
                      <h2 className="font-display text-2xl font-bold">Structured Review</h2>
                      <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
                        Reviewing <strong className="text-[#1C1917] dark:text-[#FAFAF9]">{selectedProject.title}</strong>
                      </p>
                    </div>
                    <DemoFillButton onClick={handleFillDemoReview} />
                  </div>

                  {/* Rubric Sliders */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {(
                      [
                        { key: 'craftAndExecution', label: 'Craft & Execution' },
                        { key: 'problemSolving', label: 'Problem Solving' },
                        { key: 'productionReadiness', label: 'Production Readiness' },
                        { key: 'communication', label: 'Communication & Docs' },
                      ] as const
                    ).map((item) => (
                      <div key={item.key} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span>{item.label}</span>
                          <span className="font-mono tabular-nums text-[#C2410C]">
                            {rubric[item.key]} / 100
                          </span>
                        </div>
                        <input
                          type="range"
                          min={40}
                          max={100}
                          value={rubric[item.key]}
                          onChange={(e) =>
                            setRubric((prev) => ({
                              ...prev,
                              [item.key]: Number(e.target.value),
                            }))
                          }
                          className="w-full accent-[#C2410C] cursor-pointer"
                        />
                        <ProgressBar value={rubric[item.key]} />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between rounded-lg bg-[#FAFAF9] dark:bg-[#141210] border border-[#D6D3D1] dark:border-[#44403C] px-4 py-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#57534E] dark:text-[#A8A29E]">
                        Computed Readiness Score
                      </p>
                      <p className="text-xs text-[#78716C]">Average across all four rubric criteria</p>
                    </div>
                    <span className="font-mono text-3xl font-bold text-[#C2410C] dark:text-[#FB923C] tabular-nums">
                      {computedScore}/100
                    </span>
                  </div>

                  <Textarea
                    label="Strengths"
                    rows={3}
                    placeholder="What works well in the code, UX, or architecture?"
                    value={strengths}
                    onChange={(e) => setStrengths(e.target.value)}
                    required
                  />

                  <Textarea
                    label="What to improve"
                    rows={3}
                    placeholder="Honest, actionable changes that would elevate this project."
                    value={improvements}
                    onChange={(e) => setImprovements(e.target.value)}
                    required
                  />

                  <Input
                    label="Next step"
                    placeholder="e.g. Publish your verified profile now or fix retry states first."
                    value={nextStep}
                    onChange={(e) => setNextStep(e.target.value)}
                    required
                  />

                  <Input
                    label="Short endorsement quote for employers"
                    placeholder="One sentence employers will see on their verified profile."
                    value={endorsementQuote}
                    onChange={(e) => setEndorsementQuote(e.target.value)}
                  />

                  <label className="flex items-center gap-2.5 text-sm font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={recommendToEmployers}
                      onChange={(e) => setRecommendToEmployers(e.target.checked)}
                      className="w-4 h-4 accent-[#C2410C] rounded"
                    />
                    <span>Recommend to employers for entry-level roles & paid tasks</span>
                  </label>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#D6D3D1] dark:border-[#44403C]">
                    <span className="text-xs text-[#57534E] dark:text-[#A8A29E] inline-flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-[#F59E0B]" />
                      +1 mentor credit upon submission
                    </span>
                    <Button type="submit">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {selectedProject.status === 'Reviewed' ? 'Update review' : 'Send review'}
                      </span>
                    </Button>
                  </div>
                </form>
              </Card>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
