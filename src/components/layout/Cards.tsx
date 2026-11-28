import React from 'react';
import { ArrowUpRight, CheckCircle2, MapPin, Calendar } from 'lucide-react';
import { GraduateProfile, MentorProfile, Opportunity } from '../../types';
import { Avatar, Button, Card, StatusBadge } from '../ui/Primitives';
import { formatShortDate } from '../../lib/storage';

export function StatCard({
  label,
  value,
  meta,
}: {
  label: string;
  value: string | number;
  meta?: string;
}) {
  return (
    <Card className="p-4 sm:p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-[#57534E] dark:text-[#A8A29E]">{label}</p>
      <p className="mt-2 font-display text-3xl font-bold text-[#1C1917] dark:text-[#FAFAF9] tabular-nums">
        {value}
      </p>
      {meta && <p className="mt-1 text-xs text-[#78716C] dark:text-[#A8A29E]">{meta}</p>}
    </Card>
  );
}

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right';
  render: (row: T) => React.ReactNode;
}

export function DataTable<T>({
  columns,
  rows,
  keyExtractor,
  emptyMessage = 'No records found.',
}: {
  columns: DataTableColumn<T>[];
  rows: T[];
  keyExtractor: (row: T) => string;
  emptyMessage?: string;
}) {
  if (rows.length === 0) {
    return (
      <div className="rounded-xl border border-[#D6D3D1] dark:border-[#44403C] bg-[#F5F5F4] dark:bg-[#1C1917] p-8 text-center text-sm text-[#57534E] dark:text-[#A8A29E]">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#D6D3D1] dark:border-[#44403C] bg-[#F5F5F4] dark:bg-[#1C1917]">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#141210]">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#57534E] dark:text-[#A8A29E] ${
                  col.align === 'right' ? 'text-right' : 'text-left'
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#D6D3D1]/70 dark:divide-[#44403C]/70">
          {rows.map((row) => (
            <tr
              key={keyExtractor(row)}
              className="hover:bg-[#E7E5E4]/40 dark:hover:bg-[#292524]/60 transition-colors"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-4 py-3 text-sm text-[#1C1917] dark:text-[#FAFAF9] ${
                    col.align === 'right' ? 'text-right' : 'text-left'
                  }`}
                >
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProfileCard({
  graduate,
  mentor,
  onViewProfile,
  onInvite,
}: {
  graduate: GraduateProfile;
  mentor?: MentorProfile | null;
  onViewProfile: () => void;
  onInvite?: () => void;
}) {
  return (
    <Card className="flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar name={graduate.name} size="md" />
            <div className="min-w-0">
              <h3 className="font-display text-lg font-bold text-[#1C1917] dark:text-[#FAFAF9] truncate">
                {graduate.name}
              </h3>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E] truncate">{graduate.headline}</p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="font-mono text-lg font-bold text-[#C2410C] dark:text-[#FB923C] tabular-nums">
              {graduate.readinessScore ?? '—'}
            </span>
            <span className="block text-[11px] text-[#78716C] dark:text-[#A8A29E]">Readiness</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E] dark:text-[#A8A29E]">
          <span className="inline-flex items-center gap-1 text-[#15803D] dark:text-[#4ADE80] font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Mentor verified
          </span>
          {mentor && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                Vouched by {mentor.name} ({mentor.company})
              </span>
            </>
          )}
        </div>

        <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] line-clamp-2">{graduate.bio}</p>

        <p className="text-xs text-[#78716C] dark:text-[#A8A29E]">
          {graduate.skills.slice(0, 5).join(' · ')}
        </p>
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-[#D6D3D1] dark:border-[#44403C]">
        <Button size="sm" onClick={onViewProfile} className="flex-1">
          <span>View profile</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Button>
        {onInvite && (
          <Button size="sm" variant="secondary" onClick={onInvite}>
            Invite to apply
          </Button>
        )}
      </div>
    </Card>
  );
}

export function OpportunityCard({
  opportunity,
  skillMatch,
  applicationStatus,
  invitedByEmployer,
  onApply,
}: {
  opportunity: Opportunity;
  skillMatch?: number;
  applicationStatus?: 'Applied' | 'Shortlisted' | 'Hired';
  invitedByEmployer?: boolean;
  onApply: () => void;
}) {
  return (
    <Card className="flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <StatusBadge status={opportunity.type} />
              {invitedByEmployer && (
                <span className="text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
                  Invited to apply
                </span>
              )}
            </div>
            <h3 className="font-display text-lg font-bold text-[#1C1917] dark:text-[#FAFAF9]">
              {opportunity.title}
            </h3>
            <p className="text-sm font-semibold text-[#57534E] dark:text-[#A8A29E]">
              {opportunity.companyName}
            </p>
          </div>
          {typeof skillMatch === 'number' && (
            <div className="text-right shrink-0">
              <span className="font-mono text-base font-bold text-[#16A34A] dark:text-[#4ADE80] tabular-nums">
                {skillMatch}%
              </span>
              <span className="block text-[11px] text-[#78716C] dark:text-[#A8A29E]">Skill match</span>
            </div>
          )}
        </div>

        <p className="text-sm text-[#57534E] dark:text-[#D6D3D1] line-clamp-2">{opportunity.description}</p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#57534E] dark:text-[#A8A29E]">
          <span className="font-semibold text-[#1C1917] dark:text-[#FAFAF9] font-mono tabular-nums">
            {opportunity.pay}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {opportunity.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            Deadline {formatShortDate(opportunity.deadline)}
          </span>
        </div>

        <p className="text-xs text-[#78716C] dark:text-[#A8A29E]">
          Skills: {opportunity.skills.join(' · ')}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#D6D3D1] dark:border-[#44403C]">
        <span className="text-xs text-[#78716C] dark:text-[#A8A29E]">No years-of-experience required</span>
        {applicationStatus ? (
          <StatusBadge status={applicationStatus} />
        ) : (
          <Button size="sm" onClick={onApply}>
            Apply with my profile
          </Button>
        )}
      </div>
    </Card>
  );
}
