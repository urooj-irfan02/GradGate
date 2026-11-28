import React, { useState } from 'react';
import { ArrowLeft, Moon, Sun, UserCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DEMO_CREDENTIALS } from '../../lib/demo-data';
import { UserRole } from '../../types';
import { Button, Card, DemoFillButton, Input } from '../ui/Primitives';

export function AuthScreen() {
  const {
    preselectedRole,
    navigate,
    loginWithEmail,
    registerAccount,
    quickDemoLogin,
    theme,
    toggleTheme,
  } = useApp();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [role, setRole] = useState<UserRole>(preselectedRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleFillDemo = () => {
    const cred = DEMO_CREDENTIALS[role];
    setError('');
    if (mode === 'login') {
      setEmail(cred.email);
      setPassword(cred.password);
    } else {
      const suffix = Math.floor(100 + Math.random() * 900);
      setName(
        role === 'graduate'
          ? 'Zainab Farhan'
          : role === 'mentor'
          ? 'Kamran Siddiqui'
          : 'Taimoor Baig'
      );
      setEmail(`${role}.${suffix}@gradgate.demo`);
      setPassword(cred.password);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    window.setTimeout(() => {
      if (mode === 'login') {
        const res = loginWithEmail(email, password, role);
        if (!res.ok) setError(res.error || 'Could not log in.');
      } else {
        const res = registerAccount({ name, email, password, role });
        if (!res.ok) setError(res.error || 'Could not create account.');
      }
      setSubmitting(false);
    }, 220);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] dark:bg-[#141210] text-[#1C1917] dark:text-[#FAFAF9] flex flex-col">
      <header className="h-16 border-b border-[#D6D3D1] dark:border-[#44403C] px-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('landing')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAFAF9] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Grad Gate</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="p-2 rounded-lg border border-[#D6D3D1] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E] cursor-pointer"
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl grid md:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <Card className="md:col-span-7 p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <h1 className="font-display text-3xl font-bold">
                  {mode === 'login' ? 'Log in to Grad Gate' : 'Create your account'}
                </h1>
                <p className="text-sm text-[#57534E] dark:text-[#A8A29E] mt-1">
                  {mode === 'login'
                    ? 'Enter your email or use a one-click demo role.'
                    : 'Set your role and start in under a minute.'}
                </p>
              </div>
              <DemoFillButton onClick={handleFillDemo} />
            </div>

            {/* Mode Tabs */}
            <div className="flex border-b border-[#D6D3D1] dark:border-[#44403C]">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'border-[#C2410C] text-[#C2410C] dark:text-[#FB923C]'
                    : 'border-transparent text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAFAF9]'
                }`}
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError('');
                }}
                className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  mode === 'signup'
                    ? 'border-[#C2410C] text-[#C2410C] dark:text-[#FB923C]'
                    : 'border-transparent text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAFAF9]'
                }`}
              >
                Create account
              </button>
            </div>

            {/* Role Selector */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold">I am signing in as</label>
              <div className="grid grid-cols-3 gap-2">
                {(['graduate', 'mentor', 'employer'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-2 px-3 rounded-lg border text-sm font-semibold capitalize transition-colors cursor-pointer ${
                      role === r
                        ? 'border-[#C2410C] bg-[#C2410C]/10 text-[#C2410C] dark:text-[#FB923C]'
                        : 'border-[#D6D3D1] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E] hover:bg-[#E7E5E4]/50 dark:hover:bg-[#292524]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <Input
                  label="Full name"
                  placeholder="e.g. Yusra Tariq"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              )}

              <Input
                label="Email address"
                type="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Input
                label="Password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {error && (
                <div className="rounded-lg border border-[#DC2626]/40 bg-[#DC2626]/10 px-3.5 py-2.5 text-sm font-semibold text-[#DC2626]">
                  {error}
                </div>
              )}

              <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                {submitting
                  ? mode === 'login'
                    ? 'Signing in...'
                    : 'Creating your account...'
                  : mode === 'login'
                  ? 'Log in'
                  : 'Create account'}
              </Button>
            </form>
          </Card>

          {/* Quick Demo Login Column */}
          <div className="md:col-span-5 space-y-4">
            <Card className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#C2410C] dark:text-[#FB923C] text-xs font-semibold uppercase tracking-wide">
                <UserCheck className="w-4 h-4" />
                <span>Quick Demo Login</span>
              </div>
              <h2 className="font-display text-xl font-bold">Jump into any persona</h2>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                Credentials are loaded from environment config and persisted locally so you can test the entire hiring loop without setup.
              </p>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => quickDemoLogin('graduate')}
                  className="w-full text-left p-3.5 rounded-lg border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#141210] hover:border-[#C2410C] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">Yusra Tariq · Graduate</span>
                    <span className="text-xs font-semibold text-[#C2410C]">Enter →</span>
                  </div>
                  <p className="font-mono text-[11px] text-[#78716C] mt-1">{DEMO_CREDENTIALS.graduate.email}</p>
                </button>

                <button
                  type="button"
                  onClick={() => quickDemoLogin('mentor')}
                  className="w-full text-left p-3.5 rounded-lg border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#141210] hover:border-[#C2410C] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">Saif Mansoor · Mentor</span>
                    <span className="text-xs font-semibold text-[#C2410C]">Enter →</span>
                  </div>
                  <p className="font-mono text-[11px] text-[#78716C] mt-1">{DEMO_CREDENTIALS.mentor.email}</p>
                </button>

                <button
                  type="button"
                  onClick={() => quickDemoLogin('employer')}
                  className="w-full text-left p-3.5 rounded-lg border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#141210] hover:border-[#C2410C] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">Ali Raza · Employer</span>
                    <span className="text-xs font-semibold text-[#C2410C]">Enter →</span>
                  </div>
                  <p className="font-mono text-[11px] text-[#78716C] mt-1">{DEMO_CREDENTIALS.employer.email}</p>
                </button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
