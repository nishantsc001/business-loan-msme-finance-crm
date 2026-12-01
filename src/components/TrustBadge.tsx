import React from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';

export function TrustBadge({ variant = 'banner' }: { variant?: 'banner' | 'card' }) {
  if (variant === 'card') {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-amber-950 mb-1">Important Borrower Disclosure</p>
          <p className="leading-relaxed text-amber-800">
            {COMPANY_CONFIG.name} operates strictly as a Direct Selling Agent (DSA) and loan facilitator. We do not charge upfront processing fees to borrowers. We are not a bank or NBFC. Loan approvals, rates, and disbursements are executed solely by associated RBI-regulated lenders.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="hidden md:block bg-brand-950 text-slate-300 text-xs py-2 px-3 sm:px-4 border-b border-brand-900">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2 text-center sm:text-left">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-2">
          <span className="inline-flex items-center gap-1 bg-accent-500/20 text-accent-400 px-2 py-0.5 rounded-full font-semibold text-[10px] sm:text-[11px]">
            <CheckCircle2 className="w-3 h-3" /> Loan Facilitator (DSA)
          </span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="text-slate-200 font-medium text-[11px] sm:text-xs">
            Pan-Bihar Operations • Covering All 38 Districts of Bihar
          </span>
        </div>
        <div className="flex items-center justify-center gap-2 sm:gap-4 text-slate-400 text-[10px] sm:text-[11px]">
          <span>Funds Upto ₹1 Crore</span>
          <span>•</span>
          <span>Zero Upfront Advisory Fee</span>
        </div>
      </div>
    </div>
  );
}
