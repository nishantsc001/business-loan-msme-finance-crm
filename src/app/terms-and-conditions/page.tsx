import React from 'react';
import { Metadata } from 'next';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `Terms & Conditions | ${COMPANY_CONFIG.name}`,
  description: `Terms and conditions governing the use of ${COMPANY_CONFIG.name}'s loan facilitation platform.`,
};

export default function TermsPage() {
  return (
    <div className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 text-sm leading-relaxed">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
            Terms of Use
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
            Terms & Conditions of Service
          </h1>
          <p className="mt-2 text-xs text-slate-400">Effective Date: December 2026</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the website of {COMPANY_CONFIG.name} or submitting an enquiry for business finance, you acknowledge and agree to be bound by these Terms and Conditions and our Privacy Policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">2. Scope of Services & Intermediary Role</h2>
          <p>
            {COMPANY_CONFIG.name} provides financial facilitation, preliminary eligibility pre-screening, and file structuring as a Direct Selling Agent (DSA). You explicitly acknowledge that:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs">
            <li>{COMPANY_CONFIG.name} is not a banking company under the Banking Regulation Act, 1949, nor an NBFC registered under the Reserve Bank of India Act, 1934.</li>
            <li>We do not guarantee loan approval, sanction quantum, or specific interest rates. All credit decisions are within the sole purview of the respective lending partner.</li>
            <li>We do not charge borrowers upfront advisory fees.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">3. Accuracy of Borrower Information</h2>
          <p>
            You agree to provide true, current, and accurate financial and business information. Submitting falsified GST returns, altered bank statements, or forged property title records constitutes fraud and may result in immediate application cancellation and legal reporting to law enforcement authorities.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-brand-900">4. Jurisdiction & Governing Law</h2>
          <p>
            These terms shall be governed by and construed in accordance with the laws of India. Any legal dispute or proceeding arising out of or related to these services shall be subject to the exclusive jurisdiction of the competent courts in Gaya, Bihar, India.
          </p>
        </section>
      </div>
    </div>
  );
}
