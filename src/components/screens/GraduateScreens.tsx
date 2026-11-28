import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Copy,
  ExternalLink,
  FilePlus2,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  DEMO_GRADUATE_PROFILE_FORM,
  DEMO_PROJECT_SUBMISSION,
  SKILL_CATALOG,
} from '../../lib/demo-data';
import { computeSkillMatchPercent, formatShortDate } from '../../lib/storage';
import { Project } from '../../types';
import { DashboardLayout } from '../layout/DashboardLayout';
import { DataTable, OpportunityCard, StatCard } from '../layout/Cards';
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

/* -------------------------------------------------------------------------- */
/* Screen 3: Graduate Profile Builder                                         */
/* -------------------------------------------------------------------------- */
export function GraduateProfileScreen() {
  const { currentGraduate, saveGraduateProfile, navigate } = useApp();

  const [name, setName] = useState(currentGraduate?.name ?? '');
  const [headline, setHeadline] = useState(currentGraduate?.headline ?? '');
  const [university, setUniversity] = useState(currentGraduate?.university ?? '');
  const [graduationYear, setGraduationYear] = useState(currentGraduate?.graduationYear ?? '2026');
  const [location, setLocation] = useState(currentGraduate?.location ?? '');
  const [bio, setBio] = useState(currentGraduate?.bio ?? '');
  const [skills, setSkills] = useState<string[]>(currentGraduate?.skills ?? []);
  const [customSkill, setCustomSkill] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState(currentGraduate?.portfolioUrl ?? '');
  const [githubUrl, setGithubUrl] = useState(currentGraduate?.githubUrl ?? '');
  const [linkedinUrl, setLinkedinUrl] = useState(currentGraduate?.linkedinUrl ?? '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!currentGraduate) return;
    setName(currentGraduate.name);
    setHeadline(currentGraduate.headline);
    setUniversity(currentGraduate.university);
    setGraduationYear(currentGraduate.graduationYear);
    setLocation(currentGraduate.location);
    setBio(currentGraduate.bio);
    setSkills(currentGraduate.skills);
    setPortfolioUrl(currentGraduate.portfolioUrl);
    setGithubUrl(currentGraduate.githubUrl);
    setLinkedinUrl(currentGraduate.linkedinUrl);
  }, [currentGraduate]);

  const toggleSkill = (skill: string) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleAddSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!skills.includes(trimmed)) {
      setSkills((prev) => [...prev, trimmed]);
    }
    setCustomSkill('');
  };

  const handleFillDemo = () => {
    setName(DEMO_GRADUATE_PROFILE_FORM.name);
    setHeadline(DEMO_GRADUATE_PROFILE_FORM.headline);
    setUniversity(DEMO_GRADUATE_PROFILE_FORM.university);
    setGraduationYear(DEMO_GRADUATE_PROFILE_FORM.graduationYear);
    setLocation(DEMO_GRADUATE_PROFILE_FORM.location);
    setBio(DEMO_GRADUATE_PROFILE_FORM.bio);
    setSkills(DEMO_GRADUATE_PROFILE_FORM.skills);
    setPortfolioUrl(DEMO_GRADUATE_PROFILE_FORM.portfolioUrl);
    setGithubUrl(DEMO_GRADUATE_PROFILE_FORM.githubUrl);
    setLinkedinUrl(DEMO_GRADUATE_PROFILE_FORM.linkedinUrl);
  };

  const handleSave = (e: React.FormEvent, goNext = false) => {
    e.preventDefault();
    setSaving(true);
    window.setTimeout(() => {
      saveGraduateProfile({
        name,
        headline,
        university,
        graduationYear,
        location,
        bio,
        skills,
        portfolioUrl,
        githubUrl,
        linkedinUrl,
      });
      setSaving(false);
      if (goNext) navigate('graduate-submit');
    }, 200);
  };

  return (
    <DashboardLayout
      title="Graduate Profile Builder"
      subtitle="Capture your education, skills, and portfolio links—no CV PDF required."
      headerAction={<DemoFillButton onClick={handleFillDemo} />}
    >
      <form onSubmit={(e) => handleSave(e, false)} className="space-y-6">
        <Card className="p-6 space-y-5">
          <div className="flex items-center justify-between gap-4 flex-wrap border-b border-[#D6D3D1] dark:border-[#44403C] pb-4">
            <div>
              <h2 className="font-display text-xl font-bold">Core Identity & Education</h2>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
                Shown to mentors during review and to employers once you publish.
              </p>
            </div>
            <DemoFillButton onClick={handleFillDemo} />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Full name"
              placeholder="e.g. Yusra Tariq"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Target role headline"
              placeholder="e.g. Frontend & Product Design Graduate"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              required
            />
            <Input
              label="University or program"
              placeholder="e.g. FAST-NUCES Lahore"
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              required
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Graduation year"
                placeholder="2026"
                value={graduationYear}
                onChange={(e) => setGraduationYear(e.target.value)}
                required
              />
              <Input
                label="Location"
                placeholder="City / Remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>

          <Textarea
            label="Short bio"
            rows={3}
            placeholder="Summarize what you have built in class capstones, hackathons, or independent projects."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </Card>

        <Card className="p-6 space-y-4">
          <div>
            <h2 className="font-display text-xl font-bold">Skills</h2>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
              {skills.length === 0
                ? 'Add your skills to start matching with mentors and paid roles.'
                : `${skills.length} skills selected.`}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILL_CATALOG.map((skill) => {
              const selected = skills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#C2410C] text-white'
                      : 'bg-[#E7E5E4] dark:bg-[#292524] text-[#57534E] dark:text-[#D6D3D1] hover:text-[#1C1917] dark:hover:text-[#FAFAF9]'
                  }`}
                >
                  {skill}
                </button>
              );
            })}
            {skills
              .filter((s) => !SKILL_CATALOG.includes(s))
              .map((custom) => (
                <button
                  key={custom}
                  type="button"
                  onClick={() => toggleSkill(custom)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#C2410C] text-white cursor-pointer"
                >
                  {custom} ×
                </button>
              ))}
          </div>

          <div className="flex gap-2 max-w-md pt-1">
            <Input
              placeholder="Add another skill (e.g. Next.js)"
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSkill();
                }
              }}
              className="flex-1"
            />
            <Button type="button" variant="secondary" onClick={handleAddSkill}>
              Add skill
            </Button>
          </div>
        </Card>

        <Card className="p-6 space-y-4">
          <h2 className="font-display text-xl font-bold">Portfolio & Code Links</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <Input
              label="Portfolio URL"
              type="url"
              placeholder="https://yourportfolio.dev"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
            />
            <Input
              label="GitHub URL"
              type="url"
              placeholder="https://github.com/username"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
            />
            <Input
              label="LinkedIn URL"
              type="url"
              placeholder="https://linkedin.com/in/username"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
            />
          </div>
        </Card>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <Button type="submit" variant="secondary" disabled={saving}>
            {saving ? 'Saving...' : 'Save profile'}
          </Button>
          <Button
            type="button"
            disabled={saving}
            onClick={(e) => handleSave(e, true)}
          >
            Next: add a project
          </Button>
        </div>
      </form>
    </DashboardLayout>
  );
}

/* -------------------------------------------------------------------------- */
/* Screen 4: Submit Work                                                      */
/* -------------------------------------------------------------------------- */
export function GraduateSubmitScreen() {
  const { submitProject, navigate } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Project['category']>('Frontend Engineering');
  const [summary, setSummary] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [technicalHighlights, setTechnicalHighlights] = useState('');
  const [techStack, setTechStack] = useState<string[]>([]);
  const [liveUrl, setLiveUrl] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState('');

  const handleFillDemo = () => {
    setTitle(DEMO_PROJECT_SUBMISSION.title);
    setCategory(DEMO_PROJECT_SUBMISSION.category);
    setSummary(DEMO_PROJECT_SUBMISSION.summary);
    setProblemStatement(DEMO_PROJECT_SUBMISSION.problemStatement);
    setTechnicalHighlights(DEMO_PROJECT_SUBMISSION.technicalHighlights);
    setTechStack(DEMO_PROJECT_SUBMISSION.techStack);
    setLiveUrl(DEMO_PROJECT_SUBMISSION.liveUrl);
    setRepoUrl(DEMO_PROJECT_SUBMISSION.repoUrl);
    setError('');
  };

  const toggleStack = (skill: string) => {
    setTechStack((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = (asDraft: boolean) => {
    setError('');
    if (!title.trim() || !summary.trim()) {
      setError('Add a project title and short summary before sending for review.');
      return;
    }
    if (!asDraft && !liveUrl.trim() && !repoUrl.trim()) {
      setError('Provide at least one live demo URL, Figma link, or GitHub repository URL so a mentor can inspect your work.');
      return;
    }

    if (asDraft) {
      submitProject({
        title,
        category,
        summary,
        problemStatement,
        technicalHighlights,
        techStack,
        liveUrl,
        repoUrl,
        asDraft: true,
      });
      navigate('graduate-status');
      return;
    }

    setUploading(true);
    setUploadProgress(25);
    window.setTimeout(() => setUploadProgress(68), 180);
    window.setTimeout(() => {
      setUploadProgress(100);
      submitProject({
        title,
        category,
        summary,
        problemStatement,
        technicalHighlights,
        techStack,
        liveUrl,
        repoUrl,
        asDraft: false,
      });
      setUploading(false);
      navigate('graduate-status');
    }, 480);
  };

  return (
    <DashboardLayout
      title="Submit Work"
      subtitle="Send one real project to a verified senior mentor for a 48-hour rubric review."
      headerAction={<DemoFillButton onClick={handleFillDemo} />}
    >
      <Card className="p-6 space-y-6">
        <div className="flex items-center justify-between gap-3 flex-wrap border-b border-[#D6D3D1] dark:border-[#44403C] pb-4">
          <div>
            <h2 className="font-display text-xl font-bold">Add your project</h2>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
              Mentors spend 15–20 minutes reviewing your live demo, code, and trade-offs.
            </p>
          </div>
          <DemoFillButton onClick={handleFillDemo} />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Project title"
            placeholder="e.g. NoorPay Checkout Accessibility Redesign"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Select
            label="Discipline / Category"
            value={category}
            onChange={(e) => setCategory(e.target.value as Project['category'])}
          >
            <option value="Frontend Engineering">Frontend Engineering</option>
            <option value="Full-Stack">Full-Stack</option>
            <option value="Product & UI/UX Design">Product & UI/UX Design</option>
            <option value="Backend & APIs">Backend & APIs</option>
            <option value="Mobile">Mobile</option>
          </Select>
        </div>

        <Textarea
          label="Project summary"
          rows={2}
          placeholder="What did you build and what makes it work reliably?"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
        />

        <div className="grid sm:grid-cols-2 gap-4">
          <Textarea
            label="Problem statement"
            rows={3}
            placeholder="What real user or engineering pain point did this solve?"
            value={problemStatement}
            onChange={(e) => setProblemStatement(e.target.value)}
          />
          <Textarea
            label="Technical & design highlights"
            rows={3}
            placeholder="Architecture decisions, accessibility checks, test coverage, or usability insights."
            value={technicalHighlights}
            onChange={(e) => setTechnicalHighlights(e.target.value)}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Live demo or Figma URL"
            type="url"
            placeholder="https://your-project.vercel.app"
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
          />
          <Input
            label="Repository or case study URL"
            type="url"
            placeholder="https://github.com/username/repo"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold">Tools & stack used</label>
          <div className="flex flex-wrap gap-2">
            {SKILL_CATALOG.slice(0, 12).map((skill) => {
              const active = techStack.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleStack(skill)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active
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

        {uploading && (
          <ProgressBar value={uploadProgress} label="Uploading your project to the mentor queue..." />
        )}

        {error && (
          <div className="rounded-lg border border-[#DC2626]/40 bg-[#DC2626]/10 px-3.5 py-2.5 text-sm font-semibold text-[#DC2626]">
            {error}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#D6D3D1] dark:border-[#44403C]">
          <Button
            type="button"
            variant="secondary"
            disabled={uploading}
            onClick={() => handleSubmit(true)}
          >
            Save draft
          </Button>
          <Button
            type="button"
            disabled={uploading}
            onClick={() => handleSubmit(false)}
          >
            {uploading ? 'Sending...' : 'Send for review'}
          </Button>
        </div>
      </Card>
    </DashboardLayout>
  );
}

/* -------------------------------------------------------------------------- */
/* Screen 5: Review Status                                                    */
/* -------------------------------------------------------------------------- */
export function GraduateStatusScreen() {
  const { state, currentGraduate, navigate, simulateMentorPickup, showToast } = useApp();

  const myProjects = currentGraduate
    ? state.projects.filter((p) => p.graduateId === currentGraduate.id)
    : [];

  return (
    <DashboardLayout
      title="Review Status"
      subtitle="Track every submission from queue pickup to verified mentor feedback."
      headerAction={
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => showToast('Status refreshed', 'Your review queue is up to date.')}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </Button>
          <Button size="sm" onClick={() => navigate('graduate-submit')}>
            <FilePlus2 className="w-3.5 h-3.5" />
            <span>Submit project</span>
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="grid sm:grid-cols-3 gap-4">
          <StatCard
            label="Submissions"
            value={myProjects.length}
            meta="All projects on record"
          />
          <StatCard
            label="Reviewed"
            value={myProjects.filter((p) => p.status === 'Reviewed').length}
            meta="Ready for verified profile"
          />
          <StatCard
            label="Readiness Score"
            value={currentGraduate?.readinessScore ?? '—'}
            meta={currentGraduate?.isPublished ? 'Published to employers' : 'Private until published'}
          />
        </div>

        {myProjects.length === 0 ? (
          <EmptyState
            icon={<ClipboardCheck className="w-6 h-6" />}
            title="No submissions yet"
            description="In the queue? Send your first project to get paired with a senior mentor within 48 hours."
            action={
              <Button onClick={() => navigate('graduate-submit')}>Add your first project</Button>
            }
          />
        ) : (
          <div className="space-y-4">
            {myProjects.map((proj) => {
              const mentor = state.mentors.find((m) => m.id === proj.assignedMentorId);
              const review = proj.reviewId
                ? state.reviews.find((r) => r.id === proj.reviewId)
                : null;
              const progressValue =
                proj.status === 'Reviewed'
                  ? 100
                  : proj.status === 'Under review'
                  ? 65
                  : proj.status === 'Submitted'
                  ? 30
                  : 10;

              return (
                <Card key={proj.id} className="p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <StatusBadge status={proj.status} />
                        <span className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                          {proj.category} · Submitted {formatShortDate(proj.submittedAt)}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold">{proj.title}</h3>
                      <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] mt-1">{proj.summary}</p>
                    </div>
                    {review && (
                      <div className="text-left sm:text-right shrink-0">
                        <span className="font-mono text-2xl font-bold text-[#C2410C] dark:text-[#FB923C] tabular-nums">
                          {review.readinessScore}/100
                        </span>
                        <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">Readiness score</span>
                      </div>
                    )}
                  </div>

                  <ProgressBar
                    value={progressValue}
                    label="Submitted → Under review → Reviewed"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#D6D3D1] dark:border-[#44403C]">
                    <div className="text-xs text-[#57534E] dark:text-[#A8A29E] flex flex-wrap items-center gap-x-3 gap-y-1">
                      {mentor ? (
                        <span>
                          Assigned mentor:{' '}
                          <strong className="text-[#1C1917] dark:text-[#FAFAF9]">
                            {mentor.name}
                          </strong>{' '}
                          ({mentor.title}, {mentor.company})
                        </span>
                      ) : (
                        <span>Finding a mentor in {proj.category}…</span>
                      )}
                      {proj.status !== 'Reviewed' && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          Expected by {formatShortDate(proj.expectedReviewBy)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {proj.status === 'Submitted' && (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => simulateMentorPickup(proj.id)}
                        >
                          Simulate mentor pickup
                        </Button>
                      )}
                      {proj.status === 'Reviewed' && (
                        <Button
                          size="sm"
                          onClick={() => navigate('graduate-feedback', { projectId: proj.id })}
                        >
                          Read feedback
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

/* -------------------------------------------------------------------------- */
/* Screen 6: Feedback                                                         */
/* -------------------------------------------------------------------------- */
export function GraduateFeedbackScreen() {
  const {
    state,
    currentGraduate,
    selectedProjectId,
    togglePublishProfile,
    navigate,
  } = useApp();

  const myReviewedProjects = currentGraduate
    ? state.projects.filter((p) => p.graduateId === currentGraduate.id && p.status === 'Reviewed')
    : [];

  const activeProject =
    myReviewedProjects.find((p) => p.id === selectedProjectId) ?? myReviewedProjects[0] ?? null;

  const review = activeProject
    ? state.reviews.find((r) => r.projectId === activeProject.id)
    : null;
  const mentor = review ? state.mentors.find((m) => m.id === review.mentorId) : null;

  return (
    <DashboardLayout
      title="Mentor Feedback"
      subtitle="Honest rubric critique, strengths, and your next step toward paid roles."
    >
      {!activeProject || !review ? (
        <EmptyState
          icon={<Clock className="w-6 h-6" />}
          title="Your review isn't ready yet"
          description="Once a verified mentor completes your rubric evaluation, your readiness score and written notes will appear here."
          action={
            <Button onClick={() => navigate('graduate-status')}>Check review status</Button>
          }
        />
      ) : (
        <div className="space-y-6">
          {myReviewedProjects.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {myReviewedProjects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => navigate('graduate-feedback', { projectId: p.id })}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                    p.id === activeProject.id
                      ? 'border-[#C2410C] bg-[#C2410C]/10 text-[#C2410C]'
                      : 'border-[#D6D3D1] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E]'
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
          )}

          <Card className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#D6D3D1] dark:border-[#44403C]">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#15803D] dark:text-[#4ADE80]">
                  Reviewed {formatShortDate(review.createdAt)}
                </p>
                <h2 className="font-display text-2xl font-bold">{activeProject.title}</h2>
                {mentor && (
                  <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
                    Evaluated by <strong className="text-[#1C1917] dark:text-[#FAFAF9]">{mentor.name}</strong> · {mentor.title} at {mentor.company}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-5 shrink-0">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-[#57534E] dark:text-[#A8A29E]">
                    Readiness Score
                  </span>
                  <span className="font-mono text-4xl font-bold text-[#C2410C] dark:text-[#FB923C] tabular-nums">
                    {review.readinessScore}
                  </span>
                  <span className="font-mono text-sm text-[#78716C]"> / 100</span>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-b border-[#D6D3D1] dark:border-[#44403C]">
              <ProgressBar value={review.rubric.craftAndExecution} label="Craft & Execution" />
              <ProgressBar value={review.rubric.problemSolving} label="Problem Solving" />
              <ProgressBar value={review.rubric.productionReadiness} label="Production Readiness" />
              <ProgressBar value={review.rubric.communication} label="Communication" />
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-6">
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold text-[#15803D] dark:text-[#4ADE80]">Strengths</h3>
                <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] leading-relaxed">{review.strengths}</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold text-[#B45309] dark:text-[#FBBF24]">
                  What to improve
                </h3>
                <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] leading-relaxed">{review.improvements}</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold">Next step</h3>
                <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] leading-relaxed">{review.nextStep}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#D6D3D1] dark:border-[#44403C] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                {currentGraduate?.isPublished
                  ? 'Your verified profile is currently published and visible to employers.'
                  : 'Nothing is shared with employers until you publish your profile.'}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="secondary" onClick={() => navigate('graduate-submit')}>
                  Improve and resend
                </Button>
                <Button
                  onClick={() => {
                    togglePublishProfile(true);
                    navigate('graduate-verified');
                  }}
                >
                  {currentGraduate?.isPublished ? 'View published profile' : 'Publish profile'}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}

/* -------------------------------------------------------------------------- */
/* Screen 7: Verified Profile                                                 */
/* -------------------------------------------------------------------------- */
export function GraduateVerifiedScreen() {
  const {
    state,
    currentGraduate,
    selectedCandidateId,
    togglePublishProfile,
    showToast,
    navigate,
  } = useApp();

  const graduate =
    (selectedCandidateId ? state.graduates.find((g) => g.id === selectedCandidateId) : null) ??
    currentGraduate ??
    state.graduates[0];

  const isOwner = currentGraduate?.id === graduate?.id;
  const reviewedProjects = graduate
    ? state.projects.filter((p) => p.graduateId === graduate.id && p.status === 'Reviewed')
    : [];
  const primaryMentor = graduate?.verifiedByMentorId
    ? state.mentors.find((m) => m.id === graduate.verifiedByMentorId)
    : null;

  const handleCopyLink = () => {
    if (!graduate) return;
    const url = `${window.location.origin}${window.location.pathname}#/verified/${graduate.id}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    window.location.hash = `/verified/${graduate.id}`;
    showToast('Shareable link copied', url, 'success');
  };

  return (
    <DashboardLayout
      title="Verified Profile"
      subtitle="Your proof-of-work record with mentor endorsement—used across Opportunities and Employer Browse."
      headerAction={
        graduate?.isVerified && (
          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary" onClick={handleCopyLink}>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy link</span>
            </Button>
            {isOwner && (
              <Button
                size="sm"
                onClick={() => togglePublishProfile(!graduate.isPublished)}
              >
                {graduate.isPublished ? 'Set private' : 'Publish profile'}
              </Button>
            )}
          </div>
        )
      }
    >
      {!graduate || reviewedProjects.length === 0 ? (
        <EmptyState
          icon={<ShieldCheck className="w-6 h-6" />}
          title="No reviewed projects yet"
          description="Get your first mentor review to unlock your Mentor Verified badge and shareable profile."
          action={<Button onClick={() => navigate('graduate-submit')}>Submit your first project</Button>}
        />
      ) : (
        <div className="space-y-6">
          <Card className="p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="flex items-start gap-4">
                <Avatar name={graduate.name} size="lg" />
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status="Mentor verified" />
                    <span className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
                      {graduate.isPublished ? 'Published to employers' : 'Private draft'}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl font-bold">{graduate.name}</h2>
                  <p className="text-sm font-semibold text-[#57534E] dark:text-[#D6D3D1]">
                    {graduate.headline} · {graduate.university} ({graduate.graduationYear})
                  </p>
                  <p className="text-sm text-[#57534E] dark:text-[#A8A29E] max-w-2xl pt-1">{graduate.bio}</p>
                </div>
              </div>

              <div className="rounded-xl border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#141210] px-5 py-4 text-left md:text-right shrink-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#57534E] dark:text-[#A8A29E]">
                  Readiness score
                </p>
                <p className="font-mono text-4xl font-bold text-[#C2410C] dark:text-[#FB923C] tabular-nums mt-1">
                  {graduate.readinessScore ?? '—'}
                </p>
                {primaryMentor && (
                  <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-1">
                    Vouched by {primaryMentor.name}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#D6D3D1] dark:border-[#44403C] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
                Skills: {graduate.skills.join(' · ')}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                {graduate.portfolioUrl && (
                  <a
                    href={graduate.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#C2410C] hover:underline"
                  >
                    Portfolio <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {graduate.githubUrl && (
                  <a
                    href={graduate.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#C2410C] hover:underline"
                  >
                    GitHub <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <h3 className="font-display text-2xl font-bold">Verified Projects & Mentor Reviews</h3>
            {reviewedProjects.map((proj) => {
              const rev = state.reviews.find((r) => r.projectId === proj.id);
              const reviewer = rev ? state.mentors.find((m) => m.id === rev.mentorId) : null;
              return (
                <Card key={proj.id} className="p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                        {proj.category} · {proj.techStack.join(' · ')}
                      </p>
                      <h4 className="font-display text-xl font-bold mt-1">{proj.title}</h4>
                      <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] mt-1">{proj.summary}</p>
                    </div>
                    {rev && (
                      <div className="shrink-0 sm:text-right">
                        <span className="font-mono text-2xl font-bold text-[#C2410C] dark:text-[#FB923C] tabular-nums">
                          {rev.readinessScore}/100
                        </span>
                        <span className="block text-xs text-[#78716C]">Project score</span>
                      </div>
                    )}
                  </div>

                  {rev && (
                    <div className="pt-4 border-t border-[#D6D3D1] dark:border-[#44403C] space-y-2">
                      <p className="text-sm text-[#1C1917] dark:text-[#FAFAF9]">
                        “{rev.endorsementQuote || rev.strengths}”
                      </p>
                      {reviewer && (
                        <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                          — {reviewer.name}, {reviewer.title} at {reviewer.company}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 text-xs font-semibold">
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
                        Source / Case study <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

/* -------------------------------------------------------------------------- */
/* Screen 8: Opportunities (Graduate)                                         */
/* -------------------------------------------------------------------------- */
export function GraduateOpportunitiesScreen() {
  const {
    state,
    currentGraduate,
    applyToOpportunity,
    togglePublishProfile,
    navigate,
  } = useApp();

  const [typeFilter, setTypeFilter] = useState<'All' | 'Entry-level role' | 'Paid task'>('All');
  const [search, setSearch] = useState('');

  const isEligible = Boolean(currentGraduate?.isVerified && currentGraduate?.isPublished);

  const myApplications = currentGraduate
    ? state.applications.filter((a) => a.graduateId === currentGraduate.id)
    : [];

  const myInvites = currentGraduate
    ? state.invites.filter((inv) => inv.graduateId === currentGraduate.id)
    : [];

  const filteredOpps = state.opportunities.filter((opp) => {
    if (opp.status !== 'Active') return false;
    if (typeFilter !== 'All' && opp.type !== typeFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const hay = `${opp.title} ${opp.companyName} ${opp.skills.join(' ')} ${opp.location}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <DashboardLayout
      title="Opportunities"
      subtitle="Paid entry-level roles and fixed-scope paid tasks matched to your verified profile."
    >
      {!isEligible ? (
        <EmptyState
          icon={<Briefcase className="w-6 h-6" />}
          title={
            currentGraduate?.isVerified
              ? 'Publish your verified profile to unlock Opportunities'
              : 'Verify your work first to see paid roles'
          }
          description="Grad Gate postings are hidden from unverified or unpublished accounts so employers only receive mentor-vouched applicants."
          action={
            currentGraduate?.isVerified ? (
              <Button onClick={() => togglePublishProfile(true)}>Publish my verified profile</Button>
            ) : (
              <Button onClick={() => navigate('graduate-submit')}>Submit a project for review</Button>
            )
          }
        />
      ) : (
        <div className="space-y-8">
          {myInvites.length > 0 && (
            <Card className="p-5 bg-[#F59E0B]/10 border-[#F59E0B]/40">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-[#B45309] dark:text-[#FBBF24]" />
                  <div>
                    <p className="text-sm font-semibold">
                      You have {myInvites.length} employer {myInvites.length === 1 ? 'invitation' : 'invitations'} to apply
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#D6D3D1]">
                      Look for the “Invited to apply” note on matching cards below.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#E7E5E4] dark:bg-[#292524] w-fit">
              {(['All', 'Entry-level role', 'Paid task'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTypeFilter(tab)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    typeFilter === tab
                      ? 'bg-[#FAFAF9] dark:bg-[#1C1917] text-[#1C1917] dark:text-[#FAFAF9]'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAFAF9]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search role, company, skill..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#1C1917] focus:outline-none focus:border-[#C2410C]"
              />
            </div>
          </div>

          {filteredOpps.length === 0 ? (
            <EmptyState
              icon={<Search className="w-6 h-6" />}
              title="No matching roles right now"
              description="Try clearing your search filter—we will notify you as soon as a new paid role fits your skills."
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearch('');
                    setTypeFilter('All');
                  }}
                >
                  Clear filters
                </Button>
              }
            />
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {filteredOpps.map((opp) => {
                const app = myApplications.find((a) => a.opportunityId === opp.id);
                const invited = myInvites.some((i) => i.opportunityId === opp.id);
                const match = computeSkillMatchPercent(currentGraduate?.skills ?? [], opp.skills);
                return (
                  <OpportunityCard
                    key={opp.id}
                    opportunity={opp}
                    skillMatch={match}
                    applicationStatus={app?.status}
                    invitedByEmployer={invited}
                    onApply={() => applyToOpportunity(opp.id)}
                  />
                );
              })}
            </div>
          )}

          {/* Application Status Tracker (FR-30) */}
          <div className="space-y-3 pt-4 border-t border-[#D6D3D1] dark:border-[#44403C]">
            <h2 className="font-display text-2xl font-bold">My Applications</h2>
            <DataTable
              rows={myApplications}
              keyExtractor={(a) => a.id}
              emptyMessage="You have not applied to any paid roles yet. Use one-tap Apply above."
              columns={[
                {
                  key: 'role',
                  header: 'Role / Task',
                  render: (a) => {
                    const opp = state.opportunities.find((o) => o.id === a.opportunityId);
                    return (
                      <div>
                        <p className="font-semibold">{opp?.title ?? 'Role'}</p>
                        <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{opp?.companyName}</p>
                      </div>
                    );
                  },
                },
                {
                  key: 'pay',
                  header: 'Pay',
                  render: (a) => {
                    const opp = state.opportunities.find((o) => o.id === a.opportunityId);
                    return <span className="font-mono text-xs tabular-nums">{opp?.pay ?? '—'}</span>;
                  },
                },
                {
                  key: 'date',
                  header: 'Applied',
                  render: (a) => <span className="text-xs text-[#57534E] dark:text-[#A8A29E]">{formatShortDate(a.appliedAt)}</span>,
                },
                {
                  key: 'status',
                  header: 'Status',
                  align: 'right',
                  render: (a) => <StatusBadge status={a.status} />,
                },
              ]}
            />
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
