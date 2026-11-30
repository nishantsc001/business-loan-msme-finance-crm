import React from 'react';
import { Metadata } from 'next';
import { EmiCalculator } from '@/components/EmiCalculator';
import { FaqAccordion } from '@/components/FaqAccordion';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `Business Loan EMI Calculator | ${COMPANY_CONFIG.name}`,
  description: `Calculate your monthly EMI, total interest, and loan amortization schedule for business loans from ₹10 Lakh to ₹50 Lakh in Bihar.`,
};

export default function EmiCalculatorPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-brand-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-400 bg-accent-500/20 px-3 py-1 rounded-full border border-accent-500/30">
              Planning Tool
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Business Loan EMI Calculator
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Plan your business cash flows accurately. Adjust your loan requirement amount, interest rate, and tenure to understand your projected monthly repayment liability.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EmiCalculator initialAmount={2500000} initialRate={13.5} initialTenure={36} />

          {/* Educational Content on EMI calculation */}
          <div className="mt-16 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 space-y-6">
            <h2 className="text-2xl font-bold text-brand-900 tracking-tight">
              How Business Loan EMI is Computed in India
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                Most institutional Banks and NBFCs calculate monthly instalments using the standard <strong>Reducing Balance Methodology</strong>. In this system, interest is charged only on the outstanding principal balance at the beginning of each monthly cycle rather than the original principal amount.
              </p>
              <p>
                The standard formula used is: <code className="bg-slate-100 px-2 py-1 rounded font-mono text-xs text-brand-900">EMI = [P x R x (1+R)^N] / [(1+R)^N - 1]</code>
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>P</strong> = Principal Loan Amount (₹10,00,000 to ₹50,00,000)</li>
                <li><strong>R</strong> = Monthly Interest Rate (Annual Rate / 12 / 100)</li>
                <li><strong>N</strong> = Loan Tenure in Months (e.g. 36 or 60 months)</li>
              </ul>
              <p>
                In the initial months of repayment, a higher portion of the EMI goes toward interest payment. Over time, as the principal balance reduces, the principal component increases while the interest component drops.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
