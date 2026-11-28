import React from 'react';
import { ArrowRight, CheckCircle2, Clock, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button, Card } from '../ui/Primitives';

export function LandingScreen() {
  const { state, currentUser, navigate, quickDemoLogin, theme, toggleTheme } = useApp();
  const metrics = state.stats.platformMetrics;

  const goToWorkspace = () => {
    if (!currentUser) {
      navigate('auth');
      return;
    }
    if (currentUser.role === 'graduate') navigate('graduate-status');
    else if (currentUser.role === 'mentor') navigate('mentor-dashboard');
    else navigate('employer-dashboard');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-[#141210] text-[#1C1917] dark:text-[#FAFAF9]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FAFAF9]/90 dark:bg-[#141210]/90 backdrop-blur-md border-b border-[#D6D3D1] dark:border-[#44403C]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl font-bold tracking-tight text-[#1C1917] dark:text-[#FAFAF9] whitespace-nowrap shrink-0"
          >
            Grad Gate
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#57534E] dark:text-[#A8A29E]">
            <a href="#roles" className="hover:text-[#1C1917] dark:hover:text-[#FAFAF9] transition-colors whitespace-nowrap shrink-0">
              Start by role
            </a>
            <a href="#loop" className="hover:text-[#1C1917] dark:hover:text-[#FAFAF9] transition-colors whitespace-nowrap shrink-0">
              Verification loop
            </a>
            <a href="#proof" className="hover:text-[#1C1917] dark:hover:text-[#FAFAF9] transition-colors whitespace-nowrap shrink-0">
              Verified proof
            </a>
            <a href="#rules" className="hover:text-[#1C1917] dark:hover:text-[#FAFAF9] transition-colors whitespace-nowrap shrink-0">
              Paid-only rules
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <Button size="sm" onClick={goToWorkspace}>
              {currentUser ? 'Open workspace' : 'Log in'}
            </Button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-[1200px] mx-auto px-6">
        {/* Hero */}
        <section className="py-12 sm:py-16 lg:py-20 grid lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-[#FB923C]">
              Mentor-Verified Junior Hiring
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] text-[#1C1917] dark:text-[#FAFAF9] [text-wrap:balance]">
              Show you are job-ready before a job posting exists.
            </h1>
            <p className="text-base sm:text-lg text-[#57534E] dark:text-[#D6D3D1] max-w-2xl leading-relaxed">
              Entry-level roles vanish behind arbitrary experience walls while graduates take unpaid work just to be seen. On Grad Gate, verified senior mentors review your real project work in 48 hours and vouch for your readiness directly to paying employers.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button size="lg" onClick={() => navigate('auth', { role: 'graduate' })}>
                <span>Get your work verified</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="secondary" onClick={() => quickDemoLogin('graduate')}>
                Try Yusra (Graduate demo)
              </Button>
              <Button size="lg" variant="ghost" onClick={() => quickDemoLogin('employer')}>
                Try Ali (Employer demo)
              </Button>
            </div>
          </div>

          {/* Verified Proof Artifact Card (no nested card inside card, single clean surface) */}
          <div className="lg:col-span-5 flex">
            <Card className="w-full flex flex-col justify-between p-6 sm:p-7 bg-[#F5F5F4] dark:bg-[#1C1917]">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-[#D6D3D1] dark:border-[#44403C] pb-4">
                  <div>
                    <p className="text-xs font-semibold text-[#15803D] dark:text-[#4ADE80] inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" />
                      Mentor verified profile
                    </p>
                    <h2 className="font-display text-2xl font-bold mt-1">Yusra Tariq</h2>
                    <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
                      Frontend & Product Design · FAST-NUCES 2026
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-3xl font-bold text-[#C2410C] dark:text-[#FB923C] tabular-nums">
                      88
                    </span>
                    <span className="block text-[11px] font-semibold text-[#78716C] dark:text-[#A8A29E]">
                      Readiness / 100
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#78716C] dark:text-[#A8A29E]">
                    Reviewed Project
                  </p>
                  <p className="text-base font-semibold text-[#1C1917] dark:text-[#FAFAF9]">
                    NoorPay Checkout Accessibility & Flow Redesign
                  </p>
                  <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] leading-relaxed">
                    “Yusra ships cleaner accessible React forms than many mid-level applicants I interview. Ready for a junior product engineering team today.”
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                    Reviewed by Saif Mansoor, Staff Design Engineer at Careem · 22h turnaround
                  </p>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-[#D6D3D1] dark:border-[#44403C] grid grid-cols-3 gap-4 text-left">
                <div>
                  <p className="font-mono text-lg font-bold tabular-nums">{metrics.verifiedGraduates}</p>
                  <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">Verified grads</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold tabular-nums">{metrics.avgReviewTurnaroundHours}h</p>
                  <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">Avg review time</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold tabular-nums">{metrics.paidOpportunities}</p>
                  <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">Paid roles & tasks</p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Three Role Entry Cards (Screen 1 core requirement) */}
        <section id="roles" className="py-12 border-t border-[#D6D3D1] dark:border-[#44403C]">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-3xl font-bold text-[#1C1917] dark:text-[#FAFAF9]">
              Choose how you enter Grad Gate
            </h2>
            <p className="text-base text-[#57534E] dark:text-[#A8A29E] mt-2">
              Every participant has one clear workflow—no public job-board noise, no unpaid internships, and no unverified resumes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="flex flex-col justify-between gap-6 p-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#C2410C] dark:text-[#FB923C]">
                  01 · Graduates
                </p>
                <h3 className="font-display text-2xl font-bold">Prove your craft</h3>
                <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] leading-relaxed">
                  Submit a real engineering or design project. Receive structured rubric feedback from a practicing senior in 48 hours and publish your verified profile to paid roles.
                </p>
                <ul className="space-y-1.5 pt-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
                  <li>· Clear readiness score & actionable critique</li>
                  <li>· One-tap apply to paid roles & tasks</li>
                  <li>· Zero years-of-experience blockers</li>
                </ul>
              </div>
              <div className="space-y-2">
                <Button className="w-full" onClick={() => navigate('auth', { role: 'graduate' })}>
                  I'm a graduate
                </Button>
                <button
                  type="button"
                  onClick={() => quickDemoLogin('graduate')}
                  className="w-full text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] hover:text-[#C2410C] py-1.5 cursor-pointer"
                >
                  Instant demo as Yusra Tariq →
                </button>
              </div>
            </Card>

            <Card className="flex flex-col justify-between gap-6 p-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#C2410C] dark:text-[#FB923C]">
                  02 · Senior Mentors
                </p>
                <h3 className="font-display text-2xl font-bold">Review in 20 minutes</h3>
                <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] leading-relaxed">
                  Verify your industry experience once, pick your weekly hours, and review scoped graduate submissions side-by-side with a structured 4-part rubric.
                </p>
                <ul className="space-y-1.5 pt-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
                  <li>· No endless chat threads or coaching calls</li>
                  <li>· Structured rubric computes readiness</li>
                  <li>· Earn mentor credits for every completed review</li>
                </ul>
              </div>
              <div className="space-y-2">
                <Button className="w-full" variant="secondary" onClick={() => navigate('auth', { role: 'mentor' })}>
                  I'm a mentor
                </Button>
                <button
                  type="button"
                  onClick={() => quickDemoLogin('mentor')}
                  className="w-full text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] hover:text-[#C2410C] py-1.5 cursor-pointer"
                >
                  Instant demo as Saif Mansoor →
                </button>
              </div>
            </Card>

            <Card className="flex flex-col justify-between gap-6 p-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#C2410C] dark:text-[#FB923C]">
                  03 · Hiring Teams
                </p>
                <h3 className="font-display text-2xl font-bold">Hire verified juniors</h3>
                <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] leading-relaxed">
                  Post entry-level roles or paid tasks with transparent pay. Review applicants sorted by mentor readiness score or browse verified talent directly.
                </p>
                <ul className="space-y-1.5 pt-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
                  <li>· Only published, mentor-verified candidates</li>
                  <li>· Side-by-side work proof & mentor notes</li>
                  <li>· Shortlist, invite, or confirm hire in one flow</li>
                </ul>
              </div>
              <div className="space-y-2">
                <Button className="w-full" variant="secondary" onClick={() => navigate('auth', { role: 'employer' })}>
                  I'm hiring
                </Button>
                <button
                  type="button"
                  onClick={() => quickDemoLogin('employer')}
                  className="w-full text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] hover:text-[#C2410C] py-1.5 cursor-pointer"
                >
                  Instant demo as Ali Raza →
                </button>
              </div>
            </Card>
          </div>
        </section>

        {/* How the verification loop works */}
        <section id="loop" className="py-12 border-t border-[#D6D3D1] dark:border-[#44403C]">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-display text-3xl font-bold">The 48-hour verification loop</h2>
              <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                Designed around real accountability: graduates never wonder if someone looked, mentors stay within 20 minutes per review, and employers see vetted craft.
              </p>
            </div>
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
              <div className="space-y-1.5 pb-4 border-b border-[#D6D3D1] dark:border-[#44403C]">
                <span className="font-mono text-xs font-semibold text-[#C2410C]">01. Submit work</span>
                <h3 className="font-display text-lg font-bold">Real project, live link</h3>
                <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
                  Graduates upload a live demo, repository or Figma link, and problem statement—no generic CV PDFs.
                </p>
              </div>
              <div className="space-y-1.5 pb-4 border-b border-[#D6D3D1] dark:border-[#44403C]">
                <span className="font-mono text-xs font-semibold text-[#C2410C]">02. Mentor review</span>
                <h3 className="font-display text-lg font-bold">Rubric & written critique</h3>
                <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
                  A practicing senior evaluates craft, problem solving, production readiness, and clarity within 48 hours.
                </p>
              </div>
              <div className="space-y-1.5 pb-4 border-b border-[#D6D3D1] dark:border-[#44403C]">
                <span className="font-mono text-xs font-semibold text-[#C2410C]">03. Publish profile</span>
                <h3 className="font-display text-lg font-bold">Graduate controls visibility</h3>
                <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
                  Improve and resend if needed, or publish the verified profile with a shareable link and Mentor Verified badge.
                </p>
              </div>
              <div className="space-y-1.5 pb-4 border-b border-[#D6D3D1] dark:border-[#44403C]">
                <span className="font-mono text-xs font-semibold text-[#C2410C]">04. Paid hiring</span>
                <h3 className="font-display text-lg font-bold">Matched roles & direct invites</h3>
                <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
                  Employers post paid junior roles or fixed-scope paid tasks, inspect applicants sorted by readiness, and hire.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Paid-Only Rules & Adjacent Proof */}
        <section id="rules" className="py-12 border-t border-[#D6D3D1] dark:border-[#44403C]">
          <div id="proof" className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#15803D] dark:text-[#4ADE80] text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Why Grad Gate is not a public job board</span>
              </div>
              <h3 className="font-display text-2xl font-bold">Five non-negotiable platform rules</h3>
              <ul className="space-y-2.5 text-sm text-[#57534E] dark:text-[#D6D3D1]">
                <li>1. Pay is mandatory on every posting—unpaid roles are blocked at creation.</li>
                <li>2. Zero “years of experience” fields on entry-level roles or paid tasks.</li>
                <li>3. Postings are visible only to published, mentor-verified graduates.</li>
                <li>4. Every candidate in Browse Graduates has at least one scored project review.</li>
                <li>5. Transparent application states only: Applied, Shortlisted, and Hired.</li>
              </ul>
            </Card>

            <Card className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#C2410C] dark:text-[#FB923C] text-sm font-semibold">
                  <Clock className="w-4 h-4" />
                  <span>Median 6 days to first employer shortlist</span>
                </div>
                <h3 className="font-display text-2xl font-bold">Walk the full demo end-to-end</h3>
                <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] leading-relaxed">
                  Every screen in this prototype is wired to persistent demo data. Sign in as Yusra to submit work, switch to Saif to grade it in real time, then switch to Ali to shortlist and hire her.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button onClick={() => quickDemoLogin('graduate')}>Start as Graduate</Button>
                <Button variant="secondary" onClick={() => quickDemoLogin('mentor')}>
                  Start as Mentor
                </Button>
                <Button variant="secondary" onClick={() => quickDemoLogin('employer')}>
                  Start as Employer
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#D6D3D1] dark:border-[#44403C] mt-8">
        <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#57534E] dark:text-[#A8A29E]">
          <div className="flex items-center gap-4">
            <span className="font-display font-bold text-sm text-[#1C1917] dark:text-[#FAFAF9]">Grad Gate</span>
            <span>Mentor-verified entry-level hiring · Design & Engineering</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 hover:text-[#1C1917] dark:hover:text-[#FAFAF9] cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              <span>{theme === 'light' ? 'Dark theme' : 'Light theme'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('auth')}
              className="hover:text-[#1C1917] dark:hover:text-[#FAFAF9] cursor-pointer"
            >
              Sign up / Log in
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
