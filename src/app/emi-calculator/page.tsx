import React from 'react';
import { Metadata } from 'next';
import { EmiCalculator } from '@/components/EmiCalculator';
import { T } from '@/components/BilingualText';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `Business Loan EMI Calculator | ${COMPANY_CONFIG.name}`,
  description: `Calculate your monthly EMI, total interest, and loan amortization schedule for business loans from ₹10 Lakh to ₹1 Crore in Bihar.`,
};

export default function EmiCalculatorPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-brand-950 text-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-400 bg-accent-500/20 px-3 py-1 rounded-full border border-accent-500/30">
              <T en="Planning Tool" hi="वित्तीय योजना उपकरण" />
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              <T en="Business Loan EMI Calculator" hi="बिज़नेस लोन EMI कैलकुलेटर" />
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              <T
                en="Plan your business cash flows accurately. Adjust your loan requirement amount, interest rate, and tenure to understand your projected monthly repayment liability."
                hi="अपने व्यापार के कैश फ्लो की सटीक योजना बनाएं। मासिक EMI और कुल ब्याज जानने के लिए लोन राशि, ब्याज दर और अवधि सेट करें।"
              />
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EmiCalculator initialAmount={2500000} initialRate={13.5} initialTenure={36} />

          {/* Educational Content on EMI calculation */}
          <div className="mt-12 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 space-y-6">
            <h2 className="text-2xl font-bold text-brand-900 tracking-tight">
              <T en="How Business Loan EMI is Computed in India" hi="भारत में बिज़नेस लोन की EMI कैसे तय होती है" />
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                <T
                  en={<>Most institutional Banks and NBFCs calculate monthly instalments using the standard <strong>Reducing Balance Methodology</strong>. In this system, interest is charged only on the outstanding principal balance at the beginning of each monthly cycle rather than the original principal amount.</>}
                  hi={<>अधिकांश बैंक और NBFC मानक <strong>रिड्यूसिंग बैलेंस पद्धति (Reducing Balance)</strong> से मासिक किस्त की गणना करते हैं। इसमें ब्याज केवल बकाया मूलधन पर लगता है, शुरुआती पूरी राशि पर नहीं।</>}
                />
              </p>
              <p>
                <T en="The standard formula used is:" hi="उपयोग किया जाने वाला मानक सूत्र:" />{' '}
                <code className="bg-slate-100 px-2 py-1 rounded font-mono text-xs text-brand-900">EMI = [P x R x (1+R)^N] / [(1+R)^N - 1]</code>
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>P</strong> = <T en="Principal Loan Amount (₹10,00,000 to ₹1,00,00,000)" hi="मूल लोन राशि (₹10 लाख से ₹1 करोड़)" /></li>
                <li><strong>R</strong> = <T en="Monthly Interest Rate (Annual Rate / 12 / 100)" hi="मासिक ब्याज दर (वार्षिक दर / 12 / 100)" /></li>
                <li><strong>N</strong> = <T en="Loan Tenure in Months (e.g. 36 or 60 months)" hi="महीनों में अवधि (जैसे 36 या 60 माह)" /></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
