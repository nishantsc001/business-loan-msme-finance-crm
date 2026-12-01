import React from 'react';
import Link from 'next/link';
import { 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  FileText, 
  HelpCircle, 
  Banknote, 
  Building, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { FaqAccordion, FaqItem } from './FaqAccordion';
import { EmiCalculator } from './EmiCalculator';

export interface ProductPageProps {
  title: string;
  badge: string;
  heroHeadline: string;
  heroSubheadline: string;
  loanRange: string;
  indicativeRoi: string;
  tenureRange: string;
  processingTime: string;
  productExplanation: string[];
  bestSuitedFor: string[];
  features: string[];
  eligibilityCriteria: string[];
  requiredDocuments: {
    category: string;
    items: string[];
  }[];
  faqs: FaqItem[];
  productTypeParam: string;
  image?: string;
}

export function ProductPageTemplate({
  title,
  badge,
  heroHeadline,
  heroSubheadline,
  loanRange,
  indicativeRoi,
  tenureRange,
  processingTime,
  productExplanation,
  bestSuitedFor,
  features,
  eligibilityCriteria,
  requiredDocuments,
  faqs,
  productTypeParam,
  image
}: ProductPageProps) {
  return (
    <div className="flex flex-col">
      {/* Product Hero */}
      <section className="bg-gradient-to-b from-brand-950 via-brand-900 to-brand-950 text-white pt-10 pb-12 sm:pt-16 sm:pb-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/20 text-accent-400 text-xs font-semibold mb-4 border border-accent-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" /> {badge}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {heroHeadline}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {heroSubheadline}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href={`/apply?product=${productTypeParam}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-sm shadow-xl shadow-accent-600/30 transition-all hover:-translate-y-0.5"
                >
                  <span>Apply for {title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#calculator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/20 transition-all"
                >
                  <span>Calculate Monthly EMI</span>
                </a>
              </div>

              {/* Quick Metrics Bar */}
              <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <span className="block text-[11px] text-slate-400">Available Limits</span>
                  <span className="text-base sm:text-lg font-bold text-white">{loanRange}</span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400">Indicative Rate</span>
                  <span className="text-base sm:text-lg font-bold text-accent-400">{indicativeRoi}</span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400">Flexible Tenure</span>
                  <span className="text-base sm:text-lg font-bold text-white">{tenureRange}</span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400">Est. Turnaround</span>
                  <span className="text-base sm:text-lg font-bold text-white">{processingTime}</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image */}
            {image && (
              <div className="lg:col-span-5 relative">
                <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl relative">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-64 sm:h-80 object-cover object-center brightness-90"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 bg-brand-950/80 backdrop-blur-md border border-white/15 p-3 rounded-2xl text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white block">{title}</span>
                      <span className="text-[10px] text-slate-300">Facilitated Across Bihar</span>
                    </div>
                    <span className="text-xs font-bold text-accent-400 bg-accent-500/20 px-2.5 py-1 rounded-lg">
                      {loanRange}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Disclaimers Bar */}
      <div className="bg-amber-50 border-b border-amber-200 py-3 px-4 text-xs text-amber-900">
        <div className="max-w-7xl mx-auto flex items-center gap-2 justify-center text-center">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Indicative Terms:</strong> Interest rates, sanction limits, and processing timelines are determined strictly by associated institutional Banks & NBFCs according to individual financial evaluation. We are an authorized DSA intermediary.
          </span>
        </div>
      </div>

      {/* Detailed Overview & Suitability */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
                Product Details
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
                Understanding the {title} Structure
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {productExplanation.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Key Features */}
              <div className="pt-4">
                <h3 className="text-lg font-bold text-brand-900 mb-4">Key Advantages & Features:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700">
                      <Check className="w-4 h-4 text-accent-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Suitability Box */}
            <div className="bg-slate-50 rounded-3xl p-6 sm:p-7 border border-slate-200 h-fit space-y-5">
              <div>
                <h3 className="text-base font-bold text-brand-900 mb-2">Ideal For Business Types:</h3>
                <p className="text-xs text-slate-500 mb-4">
                  Businesses across Bihar that commonly utilize this facility:
                </p>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  {bestSuitedFor.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-brand-900 text-white rounded-2xl text-xs space-y-2">
                <span className="font-bold text-accent-400 block">DSA Facilitation Benefit:</span>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  Our established Pan-Bihar network allows us to match your profile directly with credit underwriters who understand regional trade and manufacturing cycles.
                </p>
              </div>

              <Link
                href={`/apply?product=${productTypeParam}`}
                className="w-full py-3 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <span>Check Your Eligibility</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Indicative Eligibility & Required Documents */}
      <section className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
              Evaluation Criteria
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
              Indicative Eligibility & Document Checklist
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Clear parameters institutional lenders evaluate. Requirements may vary across partner institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Eligibility Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5 text-brand-900">
                <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center text-accent-600 font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold">Indicative Eligibility Parameters</h3>
              </div>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-700">
                {eligibilityCriteria.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-500 mt-2 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-400 italic">
                * Note: Meeting indicative criteria does not constitute automatic approval. Final decision rests with the lender.
              </p>
            </div>

            {/* Documents Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5 text-brand-900">
                <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center text-accent-600 font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold">Standard Documentation Required</h3>
              </div>

              <div className="space-y-4">
                {requiredDocuments.map((docGroup, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      {docGroup.category}
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-600 pl-3 border-l-2 border-accent-300">
                      {docGroup.items.map((doc, docIdx) => (
                        <li key={docIdx}>{doc}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded EMI Calculator */}
      <section className="py-12 sm:py-16 bg-white" id="calculator">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
              Estimate Your Monthly EMI
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Calculate projected monthly repayments for {title} options between ₹10 Lakh and ₹1 Crore.
            </p>
          </div>
          <EmiCalculator initialAmount={2500000} initialRate={13.0} initialTenure={36} />
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
              Frequently Asked Questions: {title}
            </h2>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 bg-brand-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Ready to Explore {title} Options in Bihar?
          </h2>
          <p className="text-sm text-slate-300">
            Submit your basic details online and our dedicated advisory team will guide you through associated bank & NBFC options.
          </p>
          <div className="pt-2">
            <Link
              href={`/apply?product=${productTypeParam}`}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-sm shadow-xl shadow-accent-600/30 transition-all"
            >
              <span>Start Your Application</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
