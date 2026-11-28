import React from 'react';
import { CheckCircle2, AlertCircle, Info, Wand2, X } from 'lucide-react';
import { ToastMessage } from '../../context/AppContext';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]/40 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-[#C2410C] text-white hover:bg-[#9A3412] hover:shadow-[0_4px_12px_rgba(194,65,12,0.25)]',
    secondary:
      'bg-transparent border border-[#D6D3D1] dark:border-[#44403C] text-[#1C1917] dark:text-[#FAFAF9] hover:bg-[#E7E5E4]/60 dark:hover:bg-[#292524]',
    ghost:
      'bg-transparent text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#FAFAF9] hover:bg-[#E7E5E4]/50 dark:hover:bg-[#292524]',
    destructive:
      'bg-[#DC2626] text-white hover:bg-[#B91C1C]',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 text-sm',
    lg: 'h-12 px-6 text-base',
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function DemoFillButton({
  onClick,
  label = 'Fill with Demo Data',
  className = '',
}: {
  onClick: () => void;
  label?: string;
  className?: string;
}) {
  return (
    <Button
      type="button"
      variant="secondary"
      size="sm"
      onClick={onClick}
      className={`border-[#F59E0B]/60 dark:border-[#F59E0B]/50 text-[#9A3412] dark:text-[#FBBF24] bg-[#F59E0B]/10 hover:bg-[#F59E0B]/20 ${className}`}
    >
      <Wand2 className="w-3.5 h-3.5 shrink-0" />
      <span>{label}</span>
    </Button>
  );
}

export function Card({
  children,
  className = '',
  interactive = false,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`bg-[#F5F5F4] dark:bg-[#1C1917] border border-[#D6D3D1] dark:border-[#44403C] rounded-xl p-5 transition-all duration-150 ${
        interactive
          ? 'hover:-translate-y-0.5 hover:shadow-[0_4px_16px_rgba(28,25,23,0.06)] dark:hover:shadow-[0_4px_16px_rgba(0,0,0,0.35)] cursor-pointer'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Input({
  label,
  error,
  hint,
  className = '',
  id,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  hint?: string;
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-semibold text-[#1C1917] dark:text-[#FAFAF9]">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-lg border px-3 py-2.5 text-base bg-[#FAFAF9] dark:bg-[#141210] text-[#1C1917] dark:text-[#FAFAF9] placeholder:text-[#78716C] focus:outline-none transition-shadow duration-150 ${
          error
            ? 'border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20'
            : 'border-[#D6D3D1] dark:border-[#44403C] focus:border-[#C2410C] focus:ring-[3px] focus:ring-[#C2410C]/15'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs font-semibold text-[#DC2626]">{error}</p>}
      {!error && hint && <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{hint}</p>}
    </div>
  );
}

export function Textarea({
  label,
  error,
  hint,
  className = '',
  id,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  hint?: string;
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-semibold text-[#1C1917] dark:text-[#FAFAF9]">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        className={`w-full rounded-lg border px-3 py-2.5 text-base bg-[#FAFAF9] dark:bg-[#141210] text-[#1C1917] dark:text-[#FAFAF9] placeholder:text-[#78716C] focus:outline-none transition-shadow duration-150 ${
          error
            ? 'border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20'
            : 'border-[#D6D3D1] dark:border-[#44403C] focus:border-[#C2410C] focus:ring-[3px] focus:ring-[#C2410C]/15'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs font-semibold text-[#DC2626]">{error}</p>}
      {!error && hint && <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{hint}</p>}
    </div>
  );
}

export function Select({
  label,
  error,
  children,
  className = '',
  id,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  error?: string;
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-semibold text-[#1C1917] dark:text-[#FAFAF9]">
          {label}
        </label>
      )}
      <select
        id={inputId}
        className={`w-full rounded-lg border px-3 py-2.5 text-base bg-[#FAFAF9] dark:bg-[#141210] text-[#1C1917] dark:text-[#FAFAF9] focus:outline-none transition-shadow duration-150 ${
          error
            ? 'border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20'
            : 'border-[#D6D3D1] dark:border-[#44403C] focus:border-[#C2410C] focus:ring-[3px] focus:ring-[#C2410C]/15'
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs font-semibold text-[#DC2626]">{error}</p>}
    </div>
  );
}

export function StatusBadge({
  status,
}: {
  status:
    | 'Draft'
    | 'Submitted'
    | 'Under review'
    | 'Reviewed'
    | 'Applied'
    | 'Shortlisted'
    | 'Hired'
    | 'Mentor verified'
    | 'Entry-level role'
    | 'Paid task'
    | 'Active'
    | 'Closed';
}) {
  const map: Record<string, string> = {
    Reviewed: 'bg-[#16A34A]/12 text-[#15803D] dark:text-[#4ADE80] border-[#16A34A]/30',
    Hired: 'bg-[#16A34A]/12 text-[#15803D] dark:text-[#4ADE80] border-[#16A34A]/30',
    'Mentor verified': 'bg-[#16A34A]/12 text-[#15803D] dark:text-[#4ADE80] border-[#16A34A]/30',
    Active: 'bg-[#16A34A]/12 text-[#15803D] dark:text-[#4ADE80] border-[#16A34A]/30',
    'Under review': 'bg-[#F59E0B]/15 text-[#B45309] dark:text-[#FBBF24] border-[#F59E0B]/40',
    Shortlisted: 'bg-[#F59E0B]/15 text-[#B45309] dark:text-[#FBBF24] border-[#F59E0B]/40',
    'Paid task': 'bg-[#C2410C]/10 text-[#C2410C] dark:text-[#FB923C] border-[#C2410C]/30',
    Submitted: 'bg-[#E7E5E4] dark:bg-[#292524] text-[#57534E] dark:text-[#D6D3D1] border-[#D6D3D1] dark:border-[#44403C]',
    Applied: 'bg-[#E7E5E4] dark:bg-[#292524] text-[#57534E] dark:text-[#D6D3D1] border-[#D6D3D1] dark:border-[#44403C]',
    'Entry-level role':
      'bg-[#E7E5E4] dark:bg-[#292524] text-[#1C1917] dark:text-[#FAFAF9] border-[#D6D3D1] dark:border-[#44403C]',
    Draft: 'bg-[#E7E5E4]/60 dark:bg-[#292524] text-[#78716C] dark:text-[#A8A29E] border-[#D6D3D1] dark:border-[#44403C]',
    Closed: 'bg-[#DC2626]/10 text-[#DC2626] dark:text-[#F87171] border-[#DC2626]/30',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
        map[status] || map.Submitted
      }`}
    >
      {status === 'Mentor verified' && <CheckCircle2 className="w-3.5 h-3.5" />}
      {status}
    </span>
  );
}

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex items-center justify-between text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
          <span>{label}</span>
          <span className="font-mono tabular-nums text-[#1C1917] dark:text-[#FAFAF9]">{clamped}%</span>
        </div>
      )}
      <div className="h-1 w-full rounded-full bg-[#E7E5E4] dark:bg-[#292524] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#C2410C] transition-all duration-300 ease-out"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

export function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  const initials = name
    .split(/\s+/)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .slice(0, 2)
    .join('');

  const sizeClass =
    size === 'sm' ? 'w-8 h-8 text-xs' : size === 'lg' ? 'w-12 h-12 text-base' : 'w-10 h-10 text-sm';

  return (
    <div
      aria-hidden="true"
      className={`${sizeClass} rounded-full bg-[#C2410C]/12 dark:bg-[#C2410C]/25 text-[#9A3412] dark:text-[#FDBA74] border border-[#C2410C]/25 flex items-center justify-center font-semibold shrink-0`}
    >
      {initials || 'GG'}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/40 dark:bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg rounded-xl bg-[#FAFAF9] dark:bg-[#1C1917] border border-[#D6D3D1] dark:border-[#44403C] p-6 shadow-[0_24px_48px_rgba(28,25,23,0.16)] max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="font-display text-xl font-bold text-[#1C1917] dark:text-[#FAFAF9]">{title}</h3>
            {description && (
              <p className="text-sm text-[#57534E] dark:text-[#A8A29E] mt-1">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg text-[#57534E] hover:text-[#1C1917] dark:text-[#A8A29E] dark:hover:text-[#FAFAF9] hover:bg-[#E7E5E4]/60 dark:hover:bg-[#292524]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <Card className="text-center py-12 px-6">
      <div className="w-12 h-12 rounded-full bg-[#E7E5E4] dark:bg-[#292524] text-[#57534E] dark:text-[#A8A29E] flex items-center justify-center mx-auto mb-4">
        {icon}
      </div>
      <h3 className="font-display text-xl font-bold text-[#1C1917] dark:text-[#FAFAF9] mb-2">{title}</h3>
      <p className="text-sm text-[#57534E] dark:text-[#A8A29E] max-w-md mx-auto mb-5">{description}</p>
      {action}
    </Card>
  );
}

export function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}) {
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 rounded-xl bg-[#FAFAF9] dark:bg-[#1C1917] border border-[#D6D3D1] dark:border-[#44403C] p-4 shadow-[0_16px_32px_rgba(28,25,23,0.14)]"
        >
          {toast.variant === 'success' && <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />}
          {toast.variant === 'error' && <AlertCircle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />}
          {(!toast.variant || toast.variant === 'default') && (
            <Info className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#1C1917] dark:text-[#FAFAF9]">{toast.title}</p>
            {toast.description && (
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">{toast.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#FAFAF9]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
