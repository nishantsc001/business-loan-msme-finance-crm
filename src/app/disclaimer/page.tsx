import React from 'react';
import { Metadata } from 'next';
import { COMPANY_CONFIG } from '@/lib/config';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: `DSA Disclaimer & Regulatory Disclosure | ${COMPANY_CONFIG.name}`,
  description: `Official regulatory disclosure and DSA disclaimer for ${COMPANY_CONFIG.name}, Bihar.`,
};

export default function DisclaimerPage() {
  return (
    <div className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 text-sm leading-relaxed">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
            Statutory Notice
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
            Direct Selling Agent (DSA) Disclaimer
          </h1>
        </div>

        <div className="p-6 bg-amber-50 border border-amber-200 rounded-3xl space-y-3 text-amber-950">
          <div className="flex items-center gap-2 font-bold text-amber-900 text-base">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
            <span>Important Statutory Regulatory Disclosure</span>
          </div>
          <p className="leading-relaxed text-xs sm:text-sm">
            {COMPANY_CONFIG.statutoryDisclosure}
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">1. No Direct Lending Operations</h2>
          <p>
            {COMPANY_CONFIG.name} does not hold a banking license from the Reserve Bank of India nor is it registered as a Non-Banking Financial Company (NBFC). We operate exclusively as an intermediary facilitator and Direct Selling Agent connecting business borrowers with regulated credit institutions.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">2. No Guaranteed Approvals</h2>
          <p>
            Credit sanctions are subject to independent underwriting assessment by associated institutional lenders based on cash flow health, Debt Service Coverage Ratio (DSCR), bureau repayment track record, collateral appraisal, and field verification. We do not provide or guarantee loan approval.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">3. Fee Transparency & Anti-Fraud Advisory</h2>
          <p>
            Our advisory and loan facilitation services are completely free of advance charges to borrowers. We will NEVER ask you to make cash payments or transfer funds to any personal employee accounts. If any person claiming affiliation asks for advance payments, please decline and report immediately to our Grievance Officer.
          </p>
        </section>
      </div>
    </div>
  );
}
