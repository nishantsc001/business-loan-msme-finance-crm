import React from 'react';
import { LeadStatus } from '@/lib/types';

const STATUS_CONFIG: Record<LeadStatus, { label: string; bg: string; text: string; border: string }> = {
  new_lead: { label: 'New Lead', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  contacted: { label: 'Contacted', bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  interested: { label: 'Interested', bg: 'bg-cyan-50', text: 'text-cyan-700', border: 'border-cyan-200' },
  qualified: { label: 'Qualified', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  documents_pending: { label: 'Docs Pending', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  submitted_to_lender: { label: 'Submitted to Lender', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  under_review: { label: 'Under Review', bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200' },
  sanctioned: { label: 'Sanctioned', bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
  disbursed: { label: 'Disbursed', bg: 'bg-emerald-100', text: 'text-emerald-900', border: 'border-emerald-300' },
  not_interested: { label: 'Not Interested', bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-200' },
  not_eligible: { label: 'Not Eligible', bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  rejected: { label: 'Rejected by Lender', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  lost: { label: 'Lost to Competitor', bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200' },
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  const conf = STATUS_CONFIG[status] || {
    label: status.replace(/_/g, ' '),
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    border: 'border-slate-200'
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${conf.bg} ${conf.text} ${conf.border}`}>
      {conf.label}
    </span>
  );
}

export const ALL_LEAD_STATUSES: { id: LeadStatus; label: string }[] = Object.keys(STATUS_CONFIG).map(k => ({
  id: k as LeadStatus,
  label: STATUS_CONFIG[k as LeadStatus].label
}));
