import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { MultiStepEnquiryForm } from '@/components/MultiStepEnquiryForm';
import { T } from '@/components/BilingualText';
import { CheckCircle2 } from 'lucide-react';
import { COMPANY_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: `Apply for Business Loan (₹10L - ₹1 Crore) | ${COMPANY_CONFIG.name}`,
  description: `Complete our 5-step business financing application. Multi-lender options across Bihar with zero upfront charges.`,
};

export default function ApplyPage() {
  return (
    <div className="py-10 sm:py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-50 text-accent-700 text-xs font-semibold mb-3 border border-accent-100">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <T en="Bihar Business Finance Portal" hi="बिहार बिज़नेस फाइनेंस पोर्टल" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
            <T en="Apply for Business Loan & MSME Credit" hi="बिज़नेस लोन और MSME क्रेडिट के लिए आवेदन करें" />
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <T
              en="Fill in your business details below to explore loan options between ₹10 Lakh and ₹1 Crore through our associated Banks and NBFCs."
              hi="हमारे सहयोगी बैंकों और NBFCs के माध्यम से ₹10 लाख से ₹1 करोड़ तक के लोन विकल्प पाने के लिए नीचे अपने व्यापार का विवरण भरें।"
            />
          </p>
        </div>

        <Suspense fallback={<div className="text-center py-20 text-slate-400">Loading Application Portal...</div>}>
          <MultiStepEnquiryForm />
        </Suspense>

        <div className="mt-10 text-center text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">
          <p>
            <T
              en={`${COMPANY_CONFIG.name} is an authorized Direct Selling Agent (DSA) operating across Bihar. We do not charge upfront fees to applicants. All loan evaluations are performed independently by respective institutional lenders.`}
              hi={`${COMPANY_CONFIG.name} पूरे बिहार में सक्रिय एक अधिकृत डायरेक्ट सेलिंग एजेंट (DSA) है। हम आवेदकों से कोई अग्रिम शुल्क नहीं लेते हैं। लोन मूल्यांकन संबंधित बैंकों/NBFCs द्वारा स्वतंत्र रूप से किया जाता है।`}
            />
          </p>
        </div>
      </div>
    </div>
  );
}
