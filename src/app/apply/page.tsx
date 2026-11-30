import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { MultiStepEnquiryForm } from '@/components/MultiStepEnquiryForm';
import { ShieldCheck, Phone, CheckCircle2, Building2 } from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `Apply for Business Loan (₹10L - ₹1 Crore) | ${COMPANY_CONFIG.name}`,
  description: `Complete our 5-step business financing application. Multi-lender options across Bihar with zero upfront charges.`,
};

export default function ApplyPage() {
  return (
    <div className="py-12 sm:py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold mb-3 border border-accent-100">
            <CheckCircle2 className="w-3.5 h-3.5" /> Bihar Business Finance Portal
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
            Apply for Business Loan & MSME Credit
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
            Fill in your business details below to explore loan options between ₹10 Lakh and ₹1 Crore through our associated Banks and NBFCs.
          </p>
        </div>

        <Suspense fallback={<div className="text-center py-20 text-slate-400">Loading Application Portal...</div>}>
          <MultiStepEnquiryForm />
        </Suspense>

        <div className="mt-12 text-center text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">
          <p>
            {COMPANY_CONFIG.name} is an authorized Direct Selling Agent (DSA) headquartered in Gaya. We do not charge upfront fees to applicants. All loan evaluations are performed independently by respective institutional lenders.
          </p>
        </div>
      </div>
    </div>
  );
}
