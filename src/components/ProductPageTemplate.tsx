'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Check, 
  ArrowRight, 
  FileText, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { FaqAccordion, FaqItem } from './FaqAccordion';
import { EmiCalculator } from './EmiCalculator';
import { useLanguage } from './LanguageContext';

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

const PRODUCT_TITLE_HI: Record<string, { title: string; headline: string; sub: string; badge: string }> = {
  'Unsecured Business Loan': {
    title: 'अनसिक्योर्ड बिज़नेस लोन',
    badge: 'बिना प्रॉपर्टी गारंटी',
    headline: 'बिना गारंटी ₹10 लाख से ₹50 लाख तक का अनसिक्योर्ड बिज़नेस लोन',
    sub: 'मकान, ज़मीन या कमर्शियल प्रॉपर्टी गिरवी रखे बिना तेज़ वर्किंग कैपिटल। आपके व्यापार के कैश फ्लो और बैंक स्टेटमेंट के आधार पर मंजूरी।'
  },
  'Secured Business Loan': {
    title: 'सिक्योर्ड बिज़नेस लोन',
    badge: 'उच्च लिमिट एवं कम ब्याज',
    headline: 'कम ब्याज पर ₹15 लाख से ₹1 करोड़ तक का सिक्योर्ड बिज़नेस लोन',
    sub: 'मशीनरी खरीद, फैक्ट्री विस्तार और बड़े स्टॉक के लिए प्रॉपर्टी आधारित कम ब्याज दर वाली फंडिंग।'
  },
  'MSME Business Loan': {
    title: 'MSME बिज़नेस लोन',
    badge: 'सरकारी योजना व उद्यम आधारित',
    headline: 'उद्यम-पंजीकृत उद्यमों के लिए ₹10 लाख से ₹1 करोड़ तक MSME लोन',
    sub: 'राइस मिल, आटा चक्की, खाद्य प्रसंस्करण और छोटे निर्माताओं के लिए प्राथमिकता क्षेत्र आधारित कम ब्याज लोन।'
  },
  'Loan Against Property (LAP)': {
    title: 'लोन अगेंस्ट प्रॉपर्टी (LAP)',
    badge: '10 वर्ष तक लंबी अवधि',
    headline: 'प्रॉपर्टी पर ₹15 लाख से ₹1 करोड़ तक का लोन (सबसे कम EMI)',
    sub: 'अपनी रिहायशी, कमर्शियल या इंडस्ट्रियल प्रॉपर्टी पर 10 साल तक की अवधि के लिए किफायती फंडिंग।'
  },
  'Business Loan': {
    title: 'बिज़नेस लोन',
    badge: 'पैन-बिहार कमर्शियल क्रेडिट',
    headline: 'बिहार के व्यापारियों के लिए ₹10 लाख से ₹1 करोड़ तक बिज़नेस लोन',
    sub: 'प्रमुख बैंकों और NBFCs के माध्यम से वर्किंग कैपिटल, माल स्टॉक और व्यापार विस्तार के लिए आसान लोन विकल्प।'
  }
};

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
  const { isHi } = useLanguage();
  const hiMap = isHi ? PRODUCT_TITLE_HI[title] : undefined;
  const displayTitle = hiMap ? hiMap.title : title;
  const displayBadge = hiMap ? hiMap.badge : badge;
  const displayHeadline = hiMap ? hiMap.headline : heroHeadline;
  const displaySub = hiMap ? hiMap.sub : heroSubheadline;

  return (
    <div className="flex flex-col">
      {/* Product Hero */}
      <section className="bg-gradient-to-b from-brand-950 via-brand-900 to-brand-950 text-white pt-10 pb-12 sm:pt-16 sm:pb-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/20 text-accent-400 text-xs font-semibold mb-4 border border-accent-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" /> {displayBadge}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {displayHeadline}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {displaySub}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href={`/apply?product=${productTypeParam}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-sm shadow-xl shadow-accent-600/30 transition-all hover:-translate-y-0.5"
                >
                  <span>{isHi ? `${displayTitle} के लिए आवेदन करें` : `Apply for ${title}`}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#calculator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/20 transition-all"
                >
                  <span>{isHi ? 'मासिक EMI की गणना करें' : 'Calculate Monthly EMI'}</span>
                </a>
              </div>

              {/* Quick Metrics Bar */}
              <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <span className="block text-[11px] text-slate-400">{isHi ? 'उपलब्ध सीमा' : 'Available Limits'}</span>
                  <span className="text-base sm:text-lg font-bold text-white">{loanRange}</span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400">{isHi ? 'सांकेतिक ब्याज दर' : 'Indicative Rate'}</span>
                  <span className="text-base sm:text-lg font-bold text-accent-400">{indicativeRoi}</span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400">{isHi ? 'लचीली अवधि' : 'Flexible Tenure'}</span>
                  <span className="text-base sm:text-lg font-bold text-white">{tenureRange}</span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400">{isHi ? 'अनुमानित समय' : 'Est. Turnaround'}</span>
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
                    alt={displayTitle}
                    className="w-full h-64 sm:h-80 object-cover object-center brightness-90"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 bg-brand-950/80 backdrop-blur-md border border-white/15 p-3 rounded-2xl text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white block">{displayTitle}</span>
                      <span className="text-[10px] text-slate-300">
                        {isHi ? 'पूरे बिहार में उपलब्ध' : 'Facilitated Across Bihar'}
                      </span>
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
            {isHi ? (
              <>
                <strong>सांकेतिक शर्तें:</strong> ब्याज दर, लोन सीमा और समय केवल सांकेतिक हैं तथा अंतिम निर्णय सहयोगी बैंकों/NBFCs के मूल्यांकन पर निर्भर करता है। हम एक अधिकृत DSA हैं।
              </>
            ) : (
              <>
                <strong>Indicative Terms:</strong> Interest rates, sanction limits, and processing timelines are determined strictly by associated institutional Banks & NBFCs according to individual financial evaluation. We are an authorized DSA intermediary.
              </>
            )}
          </span>
        </div>
      </div>

      {/* Detailed Overview & Suitability */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
                {isHi ? 'उत्पाद विवरण' : 'Product Details'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
                {isHi ? `${displayTitle} की मुख्य जानकारी` : `Understanding the ${title} Structure`}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {productExplanation.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Key Features */}
              <div className="pt-4">
                <h3 className="text-lg font-bold text-brand-900 mb-4">
                  {isHi ? 'मुख्य लाभ एवं विशेषताएं:' : 'Key Advantages & Features:'}
                </h3>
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
                <h3 className="text-base font-bold text-brand-900 mb-2">
                  {isHi ? 'किस तरह के व्यापार के लिए उपयुक्त:' : 'Ideal For Business Types:'}
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  {isHi ? 'बिहार के प्रमुख व्यवसाय जो इस लोन का उपयोग करते हैं:' : 'Businesses across Bihar that commonly utilize this facility:'}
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
                <span className="font-bold text-accent-400 block">
                  {isHi ? 'DSA सहायता का लाभ:' : 'DSA Facilitation Benefit:'}
                </span>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {isHi
                    ? 'हमारा पैन-बिहार नेटवर्क आपकी फाइल को उन क्रेडिट अधिकारियों तक पहुंचाता है जो स्थानीय व्यापार की जरूरतों को समझते हैं।'
                    : 'Our established Pan-Bihar network allows us to match your profile directly with credit underwriters who understand regional trade and manufacturing cycles.'}
                </p>
              </div>

              <Link
                href={`/apply?product=${productTypeParam}`}
                className="w-full py-3 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <span>{isHi ? 'अपनी पात्रता जांचें' : 'Check Your Eligibility'}</span>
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
              {isHi ? 'मूल्यांकन मापदंड' : 'Evaluation Criteria'}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
              {isHi ? 'सांकेतिक पात्रता एवं आवश्यक दस्तावेज़' : 'Indicative Eligibility & Document Checklist'}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              {isHi
                ? 'बैंकों द्वारा जांचे जाने वाले प्रमुख बिंदु। सहयोगी संस्थानों के अनुसार शर्तें भिन्न हो सकती हैं।'
                : 'Clear parameters institutional lenders evaluate. Requirements may vary across partner institutions.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Eligibility Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5 text-brand-900">
                <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center text-accent-600 font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold">
                  {isHi ? 'सांकेतिक पात्रता मानदंड' : 'Indicative Eligibility Parameters'}
                </h3>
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
                {isHi
                  ? '* नोट: पात्रता मानदंड पूरे करने का अर्थ स्वतः स्वीकृति नहीं है। अंतिम निर्णय संबंधित बैंक का होता है।'
                  : '* Note: Meeting indicative criteria does not constitute automatic approval. Final decision rests with the lender.'}
              </p>
            </div>

            {/* Documents Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5 text-brand-900">
                <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center text-accent-600 font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold">
                  {isHi ? 'आवश्यक दस्तावेज़ सूची' : 'Standard Documentation Required'}
                </h3>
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
              {isHi ? 'अपनी मासिक EMI की गणना करें' : 'Estimate Your Monthly EMI'}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              {isHi
                ? `${displayTitle} के लिए ₹10 लाख से ₹1 करोड़ तक की अनुमानित मासिक किस्त की गणना करें।`
                : `Calculate projected monthly repayments for ${title} options between ₹10 Lakh and ₹1 Crore.`}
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
              {isHi ? `अक्सर पूछे जाने वाले सवाल: ${displayTitle}` : `Frequently Asked Questions: ${title}`}
            </h2>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 bg-brand-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold">
            {isHi ? `क्या आप बिहार में ${displayTitle} लेना चाहते हैं?` : `Ready to Explore ${title} Options in Bihar?`}
          </h2>
          <p className="text-sm text-slate-300">
            {isHi
              ? 'ऑनलाइन अपनी जानकारी सबमिट करें और हमारी विशेषज्ञ टीम आपको उपयुक्त बैंक और NBFC विकल्पों में मार्गदर्शन करेगी।'
              : 'Submit your basic details online and our dedicated advisory team will guide you through associated bank & NBFC options.'}
          </p>
          <div className="pt-2">
            <Link
              href={`/apply?product=${productTypeParam}`}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-sm shadow-xl shadow-accent-600/30 transition-all"
            >
              <span>{isHi ? 'अपना आवेदन शुरू करें' : 'Start Your Application'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
