import React, { useState } from 'react';
import {
  Bell,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  FilePlus2,
  FolderSearch,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  PlusCircle,
  RotateCcw,
  ShieldCheck,
  Sun,
  UserCheck,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ScreenId, UserRole } from '../../types';
import { Avatar, Button } from '../ui/Primitives';
import { formatRelativeTime } from '../../lib/storage';

interface NavItem {
  id: ScreenId;
  label: string;
  icon: React.ReactNode;
}

const ROLE_NAV: Record<UserRole, NavItem[]> = {
  graduate: [
    { id: 'graduate-profile', label: 'Profile Builder', icon: <UserCog className="w-4 h-4" /> },
    { id: 'graduate-submit', label: 'Submit Work', icon: <FilePlus2 className="w-4 h-4" /> },
    { id: 'graduate-status', label: 'Review Status', icon: <ClipboardCheck className="w-4 h-4" /> },
    { id: 'graduate-feedback', label: 'Feedback', icon: <CheckCircle2 className="w-4 h-4" /> },
    { id: 'graduate-verified', label: 'Verified Profile', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'graduate-opportunities', label: 'Opportunities', icon: <Briefcase className="w-4 h-4" /> },
  ],
  mentor: [
    { id: 'mentor-dashboard', label: 'Review Queue', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'mentor-setup', label: 'Availability & Setup', icon: <UserCheck className="w-4 h-4" /> },
  ],
  employer: [
    { id: 'employer-dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'employer-post-role', label: 'Post Role / Task', icon: <PlusCircle className="w-4 h-4" /> },
    { id: 'employer-browse', label: 'Browse Graduates', icon: <Users className="w-4 h-4" /> },
    { id: 'employer-setup', label: 'Company Setup', icon: <FolderSearch className="w-4 h-4" /> },
  ],
};

export function Sidebar({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const {
    currentUser,
    currentScreen,
    navigate,
    logout,
    quickDemoLogin,
    resetDemoData,
  } = useApp();

  const role: UserRole = currentUser?.role ?? 'graduate';
  const navItems = ROLE_NAV[role];

  const handleNav = (id: ScreenId) => {
    navigate(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#FAFAF9] dark:bg-[#1C1917] border-r border-[#D6D3D1] dark:border-[#44403C] w-64">
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#D6D3D1] dark:border-[#44403C]">
        <button
          type="button"
          onClick={() => handleNav('landing')}
          className="font-display text-xl font-bold text-[#1C1917] dark:text-[#FAFAF9] tracking-tight cursor-pointer"
        >
          Grad Gate
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-lg text-[#57534E] hover:bg-[#E7E5E4] dark:hover:bg-[#292524]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 py-4 flex-1 overflow-y-auto space-y-6">
        <div>
          <p className="px-2 mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E]">
            {role === 'graduate' ? 'Graduate Workspace' : role === 'mentor' ? 'Mentor Workspace' : 'Employer Workspace'}
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive =
                currentScreen === item.id ||
                (item.id === 'employer-browse' && currentScreen === 'employer-candidate');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer text-left ${
                    isActive
                      ? 'bg-[#C2410C]/10 text-[#C2410C] dark:text-[#FB923C]'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAFAF9] hover:bg-[#E7E5E4]/60 dark:hover:bg-[#292524]'
                  }`}
                >
                  <span className="shrink-0">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-[#D6D3D1] dark:border-[#44403C]">
          <p className="px-2 mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E]">
            Switch Demo Role
          </p>
          <div className="space-y-1">
            {(['graduate', 'mentor', 'employer'] as UserRole[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  quickDemoLogin(r);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  role === r
                    ? 'bg-[#E7E5E4] dark:bg-[#292524] text-[#1C1917] dark:text-[#FAFAF9]'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:bg-[#E7E5E4]/50 dark:hover:bg-[#292524]'
                }`}
              >
                <span className="capitalize">
                  {r === 'graduate' ? 'Yusra (Graduate)' : r === 'mentor' ? 'Saif (Mentor)' : 'Ali (Employer)'}
                </span>
                {role === r && <span className="text-[11px] text-[#C2410C] dark:text-[#FB923C]">Active</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-[#D6D3D1] dark:border-[#44403C] space-y-2">
        <button
          type="button"
          onClick={resetDemoData}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAFAF9] hover:bg-[#E7E5E4]/60 dark:hover:bg-[#292524] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Demo Seed</span>
        </button>
        {currentUser && (
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] hover:text-[#DC2626] hover:bg-[#DC2626]/10 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign out</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0">{sidebarContent}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/40" onClick={onCloseMobile} />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}

export function Header({
  title,
  subtitle,
  action,
  onOpenMobileMenu,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  onOpenMobileMenu: () => void;
}) {
  const {
    state,
    currentUser,
    theme,
    toggleTheme,
    navigate,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);

  const myNotifications = currentUser
    ? state.notifications.filter((n) => n.userId === currentUser.id)
    : [];
  const unreadCount = myNotifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#FAFAF9]/90 dark:bg-[#141210]/90 backdrop-blur-md border-b border-[#D6D3D1] dark:border-[#44403C] px-4 sm:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-lg text-[#57534E] hover:bg-[#E7E5E4] dark:hover:bg-[#292524]"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <h1 className="font-display text-lg sm:text-xl font-bold text-[#1C1917] dark:text-[#FAFAF9] truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E] truncate hidden sm:block">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {action}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          className="p-2 rounded-lg border border-[#D6D3D1] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAFAF9] hover:bg-[#E7E5E4]/60 dark:hover:bg-[#292524] cursor-pointer"
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>

        {currentUser && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((o) => !o)}
              aria-label="Notifications"
              className="relative p-2 rounded-lg border border-[#D6D3D1] dark:border-[#44403C] text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAFAF9] hover:bg-[#E7E5E4]/60 dark:hover:bg-[#292524] cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C2410C] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-[#FAFAF9] dark:bg-[#1C1917] border border-[#D6D3D1] dark:border-[#44403C] shadow-[0_24px_48px_rgba(28,25,23,0.16)] p-3 z-50">
                <div className="flex items-center justify-between px-2 pb-2 border-b border-[#D6D3D1] dark:border-[#44403C]">
                  <span className="text-sm font-semibold text-[#1C1917] dark:text-[#FAFAF9]">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-xs font-semibold text-[#C2410C] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-[#D6D3D1]/60 dark:divide-[#44403C]/60">
                  {myNotifications.length === 0 ? (
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E] py-6 text-center">
                      No notifications yet.
                    </p>
                  ) : (
                    myNotifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                          if (n.targetScreen) navigate(n.targetScreen);
                        }}
                        className={`w-full text-left p-2.5 rounded-lg transition-colors cursor-pointer ${
                          n.read
                            ? 'opacity-75 hover:bg-[#E7E5E4]/40 dark:hover:bg-[#292524]'
                            : 'bg-[#F5F5F4] dark:bg-[#292524]/70 hover:bg-[#E7E5E4]/70 dark:hover:bg-[#292524]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#1C1917] dark:text-[#FAFAF9]">
                            {n.title}
                          </span>
                          <span className="text-[11px] text-[#78716C] shrink-0">
                            {formatRelativeTime(n.createdAt)}
                          </span>
                        </div>
                        <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-1 line-clamp-2">
                          {n.message}
                        </p>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {currentUser ? (
          <div className="flex items-center gap-2 pl-1">
            <Avatar name={currentUser.name} size="sm" />
            <div className="hidden md:block text-left leading-tight">
              <p className="text-xs font-semibold text-[#1C1917] dark:text-[#FAFAF9]">{currentUser.name}</p>
              <p className="text-[11px] text-[#57534E] dark:text-[#A8A29E] capitalize">{currentUser.role}</p>
            </div>
          </div>
        ) : (
          <Button size="sm" onClick={() => navigate('auth')}>
            Log in
          </Button>
        )}
      </div>
    </header>
  );
}

export function DashboardLayout({
  title,
  subtitle,
  headerAction,
  children,
}: {
  title: string;
  subtitle?: string;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#FAFAF9] dark:bg-[#141210] text-[#1C1917] dark:text-[#FAFAF9]">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          title={title}
          subtitle={subtitle}
          action={headerAction}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="max-w-[1200px] mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
