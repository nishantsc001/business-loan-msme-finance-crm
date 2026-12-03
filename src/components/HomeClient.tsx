'use client';

import React from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Phone, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  FileCheck2, 
  MapPin, 
  Landmark
} from 'lucide-react';
import { COMPANY_CONFIG, LOAN_PRODUCTS } from '@/lib/config';
import { ProductCard } from '@/components/ProductCard';
import { EmiCalculator } from '@/components/EmiCalculator';
import { FaqAccordion, FaqItem } from '@/components/FaqAccordion';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { BlogPost, TestimonialItem } from '@/lib/types';
import { useLanguage } from './LanguageContext';

const HOME_FAQS_EN: FaqItem[] = [
  {
    question: "What is a business loan?",
    answer: "A business loan is a formal commercial credit facility extended by a financial institution (Bank or NBFC) to a business entity—such as a proprietorship, partnership, LLP, or private limited company—specifically intended for enterprise operations like working capital, inventory procurement, expansion, or equipment acquisition."
  },
  {
    question: "What is an unsecured business loan?",
    answer: "An unsecured business loan is extended without requiring the borrower to mortgage land, buildings, or physical property collateral. Lenders evaluate sanction eligibility primarily on the business's continuous operational vintage, annual turnover, GST compliance, and cash-flow banking statements."
  },
  {
    question: "What is an MSME loan?",
    answer: "An MSME loan is a priority credit facility offered to micro, small, and medium enterprises registered with the Ministry of MSME (Udyam). These loans are designed to foster domestic manufacturing and trading with streamlined underwriting norms across partnered institutional lenders."
  },
  {
    question: "What is a Loan Against Property (LAP)?",
    answer: "A Loan Against Property (LAP) is a secured financing facility where an owned residential, commercial, or industrial property with clear legal title is mortgaged to obtain longer tenure financing (up to 10 years) at lower interest rates than unsecured loans."
  },
  {
    question: "What is the minimum and maximum loan amount facilitated?",
    answer: "We facilitate commercial business financing ranging from ₹10 Lakh up to ₹1 Crore (with higher limits available on structured Loan Against Property and manufacturing facilities depending on collateral valuation and cash flow)."
  },
  {
    question: "What documents are generally required?",
    answer: "Standard required documentation includes: Promoter KYC (PAN and Aadhaar), Business Proof (GST registration certificate, Udyam MSME certificate), Bank Statements (latest 12 months for all active business accounts), and Income Tax Returns (ITR with computation and audited balance sheets for the last 2-3 financial years)."
  },
  {
    question: "Can I apply if I already have an ongoing business loan?",
    answer: "Yes, businesses with existing loans can explore additional financing or top-up facilities provided their Debt Service Coverage Ratio (DSCR) and current cash flows comfortably demonstrate the capacity to service the additional monthly EMI."
  },
  {
    question: "How long does loan processing typically take?",
    answer: "For unsecured business loans with complete documentation, institutional lender turnaround typically takes 3 to 7 working days. For secured loans and LAP, technical valuation and legal title scrutiny usually take 10 to 18 working days."
  },
  {
    question: "Does submitting an enquiry guarantee loan approval?",
    answer: "No. As an authorized DSA and loan facilitator, we assist in structuring your file and submitting it to suitable partner Banks and NBFCs. Final credit assessment, risk verification, rate of interest, and sanction decisions rest exclusively with the respective institutional lender."
  }
];

const HOME_FAQS_HI: FaqItem[] = [
  {
    question: "बिज़नेस लोन (Business Loan) क्या है?",
    answer: "बिज़नेस लोन एक औपचारिक व्यावसायिक ऋण सुविधा है जो बैंक या NBFC द्वारा किसी व्यापारिक इकाई (प्रोप्राइटरशिप, पार्टनरशिप, LLP या प्राइवेट लिमिटेड कंपनी) को कार्यशील पूंजी, माल खरीदने, व्यापार विस्तार या नई मशीनरी खरीदने के लिए प्रदान की जाती है।"
  },
  {
    question: "अनसिक्योर्ड बिज़नेस लोन क्या होता है?",
    answer: "अनसिक्योर्ड बिज़नेस लोन बिना ज़मीन, मकान या कोई प्रॉपर्टी गिरवी रखे दिया जाता है। इसमें बैंक मुख्य रूप से आपके व्यापार की आयु, सालाना टर्नओवर, GST रिटर्न और पिछले 12 महीनों के बैंक स्टेटमेंट के आधार पर लोन मंजूर करते हैं।"
  },
  {
    question: "MSME लोन क्या है?",
    answer: "MSME लोन भारत सरकार के उद्यम (Udyam) पोर्टल पर पंजीकृत सूक्ष्म, लघु और मध्यम उद्योगों (जैसे राइस मिल, आटा चक्की, फैक्ट्री या व्यापारी) को दिया जाने वाला प्राथमिकता क्षेत्र (Priority Sector) लोन है।"
  },
  {
    question: "लोन अगेंस्ट प्रॉपर्टी (LAP) क्या है?",
    answer: "लोन अगेंस्ट प्रॉपर्टी एक सुरक्षित लोन है जिसमें आप अपनी रिहायशी, कमर्शियल या इंडस्ट्रियल प्रॉपर्टी के कागजात गिरवी रखकर 10 साल तक की लंबी अवधि के लिए काफी कम ब्याज दर पर बड़ी लोन राशि प्राप्त कर सकते हैं।"
  },
  {
    question: "न्यूनतम और अधिकतम कितना लोन मिल सकता है?",
    answer: "हम ₹10 लाख से लेकर ₹1 करोड़ तक के बिज़नेस लोन की सुविधा प्रदान करते हैं (प्रॉपर्टी और मैन्युफैक्चरिंग प्रोजेक्ट्स के लिए प्रॉपर्टी वैल्यू और कैश फ्लो के अनुसार इससे अधिक विकल्प भी उपलब्ध हैं)।"
  },
  {
    question: "आवेदन के लिए सामान्यतः किन दस्तावेजों की आवश्यकता होती है?",
    answer: "मुख्य दस्तावेजों में आवेदक का पैन व आधार कार्ड (KYC), बिज़नेस प्रमाण (GST सर्टिफिकेट व उद्यम पंजीकरण), पिछले 12 महीनों का करेंट अकाउंट बैंक स्टेटमेंट और पिछले 2-3 वर्षों का ITR (कंप्यूटेशन व बैलेंस शीट सहित) शामिल हैं।"
  },
  {
    question: "क्या पहले से कोई बिज़नेस लोन चलने पर भी मैं आवेदन कर सकता हूँ?",
    answer: "हाँ, यदि आपका वर्तमान कैश फ्लो और बैंक लेन-देन नया लोन या टॉप-अप लेने के लिए पर्याप्त क्षमता (DSCR) दर्शाता है, तो आप बिल्कुल आवेदन कर सकते हैं।"
  },
  {
    question: "लोन प्रोसेसिंग में सामान्यतः कितना समय लगता है?",
    answer: "सही दस्तावेज होने पर अनसिक्योर्ड लोन में 3 से 7 कार्य दिवस लगते हैं। प्रॉपर्टी आधारित (Secured/LAP) लोन में लीगल व टेक्निकल जांच के कारण 10 से 18 कार्य दिवस लगते हैं।"
  },
  {
    question: "क्या केवल आवेदन करने से लोन की गारंटी मिल जाती है?",
    answer: "नहीं। हम एक अधिकृत डायरेक्ट सेलिंग एजेंट (DSA) के रूप में आपकी फाइल तैयार करके उपयुक्त बैंकों व NBFCs तक पहुंचाते हैं। लोन की अंतिम स्वीकृति, ब्याज दर और राशि का निर्णय पूरी तरह संबंधित बैंक के मूल्यांकन पर निर्भर करता है।"
  }
];

export function HomeClient({ blogs, testimonials }: { blogs: BlogPost[]; testimonials: TestimonialItem[] }) {
  const { isHi } = useLanguage();

  return (
    <div className="flex flex-col">
      {/* SECTION B – HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-950 text-white pt-10 pb-12 sm:pt-16 sm:pb-20">
        {/* Subtle decorative glow circles */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-slate-200 mb-6">
                <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
                <span>
                  {isHi
                    ? 'डायरेक्ट सेलिंग एजेंट (DSA) • पूरे बिहार में सेवा'
                    : 'Direct Selling Agent (DSA) • Pan-Bihar Coverage'}
                </span>
              </div>

              {/* Main Headline */}
              <h1
                className={`font-extrabold text-white ${
                  isHi
                    ? 'font-hindi-display text-[28px] sm:text-5xl lg:text-[54px] leading-[1.3] sm:leading-[1.24]'
                    : 'text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-tight sm:leading-tight'
                }`}
              >
                {isHi
                  ? 'बिज़नेस फंडिंग जो आपके व्यापार को आगे बढ़ाए'
                  : 'Business Funding That Moves Your Business Forward'}
              </h1>

              {/* Subheadline with 1 Crore */}
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                {isHi ? (
                  <>
                    व्यापार विस्तार, वर्किंग कैपिटल, मशीनरी खरीद और स्टॉक के लिए बिहार भर में <strong className="text-white font-semibold">₹10 लाख से ₹1 करोड़</strong> तक के बेहतरीन बिज़नेस फाइनेंस विकल्प प्राप्त करें।
                  </>
                ) : (
                  <>
                    Explore business financing solutions from <strong className="text-white font-semibold">₹10 lakh to ₹1 Crore</strong> for business expansion, working capital, machinery purchases, and seasonal inventory across Bihar.
                  </>
                )}
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-accent-600/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>{isHi ? 'लोन विकल्प जांचें' : 'Check Loan Options'}</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm sm:text-base border border-white/20 backdrop-blur-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-accent-400" />
                  <span>{isHi ? 'हमारी टीम से बात करें' : 'Talk to Our Advisory Team'}</span>
                </Link>
              </div>

              {/* Trust Points */}
              <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">
                    {isHi ? '₹10L - ₹1 Cr' : '₹10L - ₹1 Cr'}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {isHi ? 'लोन सीमा' : 'Financing Range'}
                  </span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">
                    {isHi ? '12+ बैंक' : 'Multiple'}
                  </span>
                  <span className="text-xs text-slate-400">
                    {isHi ? 'सहयोगी बैंक व NBFC' : 'Partner Banks & NBFCs'}
                  </span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">
                    {isHi ? '38 जिले' : '38 Districts'}
                  </span>
                  <span className="text-xs text-slate-400">
                    {isHi ? 'पूरे बिहार में सेवा' : 'Entire Bihar Coverage'}
                  </span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-accent-400">
                    {isHi ? '₹0 अग्रिम' : '₹0 Upfront'}
                  </span>
                  <span className="text-xs text-slate-400">
                    {isHi ? 'जीरो सलाह शुल्क' : 'Zero Processing Charges'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-brand-900/40 backdrop-blur-md">
                <img
                  src="/images/hero-bihar-finance.jpg"
                  alt="Regional Bihar business loan consultation"
                  className="w-full h-80 sm:h-96 object-cover object-center brightness-95 contrast-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/30 to-transparent" />

                {/* Floating Badge 1 - Top Left */}
                <div className="absolute top-4 left-4 bg-brand-950/80 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-xl text-xs font-semibold text-white shadow-lg flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-400" />
                  <span>{isHi ? '₹1 करोड़ तक की फंडिंग' : 'Financing Upto ₹1 Crore'}</span>
                </div>

                {/* Floating Badge 2 - Bottom Content */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-xs space-y-1.5 shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">
                      {isHi ? 'पैन-बिहार कार्यक्षेत्र' : 'Pan-Bihar Operational Network'}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-accent-400 bg-accent-500/20 px-2 py-0.5 rounded">
                      Direct Selling Agent
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-snug">
                    {isHi
                      ? 'बिहार के सभी 38 जिलों में निर्माताओं, राइस मिलों, थोक विक्रेताओं और व्यापारियों की सेवा में।'
                      : 'Assisting manufacturers, rice mills, wholesalers, and traders across all 38 districts of Bihar.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REGULATORY DISCLOSURE CALLOUT */}
      <div className="bg-slate-100 border-b border-slate-200 py-3.5 px-4 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center flex-wrap">
          <ShieldCheck className="w-4 h-4 text-accent-600 shrink-0" />
          <span>
            {isHi ? (
              <>
                <strong>पारदर्शिता सूचना:</strong> {COMPANY_CONFIG.name} एक पेशेवर डायरेक्ट सेलिंग एजेंट (DSA) है। हम RBI-पंजीकृत बैंकों और NBFCs के माध्यम से लोन आवेदन में सहायता करते हैं। अंतिम स्वीकृति और ब्याज दर संबंधित बैंक द्वारा तय होती है।
              </>
            ) : (
              <>
                <strong>Transparency Notice:</strong> {COMPANY_CONFIG.name} is a professional Direct Selling Agent (DSA). We facilitate loan applications through RBI-regulated institutional lenders. Final approval, rates, and disbursements depend exclusively on lender verification.
              </>
            )}
          </span>
        </div>
      </div>

      {/* SECTION C – LOAN PRODUCTS */}
      <section className="py-12 sm:py-16 bg-white" id="products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
              {isHi ? 'सुव्यवस्थित फंडिंग विकल्प' : 'Structured Funding Options'}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
              {isHi ? 'आपके व्यापार के लिए सही फाइनेंस समाधान' : 'Financing Solutions Designed for Your Enterprise'}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {isHi
                ? 'चाहे आप राइस मिल, थोक डीलरशिप, रिटेल शोरूम या मैन्युफैक्चरिंग प्लांट चलाते हों, हम आपको सही बैंकिंग विकल्प खोजने में मदद करते हैं।'
                : 'Whether you run a rice mill in Rohtas, a wholesale dealership in Patna, a textile store in Gaya, or a fruit processing plant in Muzaffarpur, we assist you in finding suitable financing options.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {LOAN_PRODUCTS.map((product, idx) => (
              <ProductCard
                key={product.slug}
                title={product.title}
                badge={product.badge}
                shortDescription={product.shortDescription}
                minAmount={product.minAmount}
                maxAmount={product.maxAmount}
                tenure={product.tenure}
                roi={product.roi}
                features={product.features}
                slug={product.slug}
                image={product.image}
                popular={idx === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D – HOW IT WORKS */}
      <section className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
              {isHi ? 'सरल 4-चरणीय प्रक्रिया' : 'Transparent 4-Step Process'}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
              {isHi ? 'लोन प्रक्रिया कैसे काम करती है' : 'How the Loan Facilitation Works'}
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              {isHi ? 'बिना किसी छिपी शर्त या झूठे दावे के स्पष्ट मार्गदर्शन।' : 'Clear, step-by-step guidance without hidden terms or false guarantees.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8 relative">
            {/* Step 1 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm relative flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-brand-900 text-white font-black text-lg flex items-center justify-center mb-5 shadow-md">
                01
              </div>
              <h3 className="text-base font-bold text-brand-900 mb-2">
                {isHi ? 'अपनी पूछताछ सबमिट करें' : 'Submit Your Enquiry'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed flex-1">
                {isHi
                  ? 'हमारे सुरक्षित पोर्टल पर अपने व्यापार की जानकारी, आवश्यक लोन राशि (₹10L - ₹1 करोड़) और संपर्क नंबर दर्ज करें।'
                  : 'Share your basic business information, required funding amount (₹10L - ₹1 Crore), and contact details through our secure portal.'}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-accent-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {isHi ? 'सिर्फ 2 मिनट लगते हैं' : 'Takes only 2 minutes'}
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm relative flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-brand-900 text-white font-black text-lg flex items-center justify-center mb-5 shadow-md">
                02
              </div>
              <h3 className="text-base font-bold text-brand-900 mb-2">
                {isHi ? 'आवश्यकता और प्रोफाइल समीक्षा' : 'Requirement Assessment'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed flex-1">
                {isHi
                  ? 'हमारी टीम आपके वित्तीय प्रोफाइल, GST टर्नओवर, बैंकिंग रिकॉर्ड और व्यावसायिक जरूरत को समझने के लिए संपर्क करती है।'
                  : 'Our dedicated loan manager connects to review your financial profile, GST turnover, banking track record, and operational requirements.'}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-accent-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {isHi ? 'व्यक्तिगत परामर्श' : 'Personalized consultation'}
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm relative flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-brand-900 text-white font-black text-lg flex items-center justify-center mb-5 shadow-md">
                03
              </div>
              <h3 className="text-base font-bold text-brand-900 mb-2">
                {isHi ? 'उपयुक्त बैंकों की तुलना' : 'Explore Lending Partners'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed flex-1">
                {isHi
                  ? 'हम अपने सहयोगी बैंकों और NBFCs में से आपकी प्रोफाइल के लिए सबसे कम ब्याज दर वाले विकल्प चुनते हैं।'
                  : 'We identify suitable lending partner options among our associated institutional Banks & NBFCs matching your profile.'}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-accent-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {isHi ? 'मल्टी-लेंडर तुलना' : 'Multi-lender comparison'}
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm relative flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-accent-600 text-white font-black text-lg flex items-center justify-center mb-5 shadow-md">
                04
              </div>
              <h3 className="text-base font-bold text-brand-900 mb-2">
                {isHi ? 'मूल्यांकन एवं वितरण' : 'Evaluation & Decision'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed flex-1">
                {isHi
                  ? 'संबंधित बैंक आपके दस्तावेजों का सत्यापन कर लोन स्वीकृति की सूचना देता है और सीधे आपके बैंक खाते में राशि भेजता है।'
                  : 'The institutional lender completes its legal, credit, and risk checks, communicating the sanction decision and disbursing directly to your account.'}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-accent-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {isHi ? 'सीधे खाते में भुगतान' : 'Direct bank disbursement'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E – WHY CHOOSE US */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
                {isHi ? 'विश्वसनीय वित्तीय सहायता' : 'Professional Financial Intermediation'}
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight leading-tight">
                {isHi ? 'बिहार के व्यापारी हमें क्यों चुनते हैं' : 'Why Bihar Business Owners Work With Us'}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {isHi
                  ? 'कमर्शियल बिज़नेस लोन में अलग-अलग बैंकों के नियम, दस्तावेज और फॉलो-अप मुश्किल हो सकते हैं। हमारी टीम हर कदम पर आपके साथ खड़ी रहती है।'
                  : 'Navigating commercial business loans can be overwhelming with differing documentation demands, eligibility ratios, and branch follow-ups. We provide hands-on assistance every step of the way.'}
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-900 flex items-center justify-center shrink-0 mt-0.5">
                    <Landmark className="w-5 h-5 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-900">
                      {isHi ? 'अनेक बैंक एवं NBFC विकल्प' : 'Multiple Lending Partner Options'}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      {isHi
                        ? 'हम आपको केवल एक बैंक तक सीमित नहीं रखते, बल्कि प्रमुख सरकारी, निजी बैंकों और NBFCs से सही मैच खोजते हैं।'
                        : 'We match your specific profile with associated Public/Private Banks and leading NBFCs rather than restricting you to a single institution.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-900 flex items-center justify-center shrink-0 mt-0.5">
                    <FileCheck2 className="w-5 h-5 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-900">
                      {isHi ? 'दस्तावेज़ और फाइल तैयारी में पूर्ण सहायता' : 'Dedicated Application Assistance'}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      {isHi
                        ? 'हमारी अनुभवी क्रेडिट टीम आपके ITR, GST और बैंक स्टेटमेंट को व्यवस्थित करने में मदद करती है ताकि अनावश्यक देरी न हो।'
                        : 'Our experienced credit team helps curate your ITRs, GST filings, and bank statements to minimize unnecessary lender queries.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-900 flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-5 h-5 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-900">
                      {isHi ? 'पूर्ण पारदर्शिता एवं जीरो अग्रिम शुल्क' : 'Transparent Communication & Zero Upfront Fees'}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      {isHi
                        ? 'कोई झूठे वादे या गारंटी नहीं। हम ग्राहकों से कोई एडवांस सलाह शुल्क नहीं लेते हैं।'
                        : 'No deceptive promises or fake approval guarantees. We never charge advance advisory fees to borrowers.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-900 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-900">
                      {isHi ? 'पूरे बिहार में सेवा कवरेज' : 'Pan-Bihar Service Coverage'}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      {isHi
                        ? 'बिहार के सभी 38 जिलों में स्थानीय रिलेशनशिप मैनेजरों के माध्यम से डोरस्टेप और डिजिटल सहायता।'
                        : 'Dedicated doorstep and digital assistance across all 38 districts of Bihar with local relationship managers.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Box with Plain Map of Bihar */}
            <div className="bg-gradient-to-br from-brand-950 to-brand-900 rounded-3xl overflow-hidden text-white relative shadow-2xl border border-brand-800">
              <div className="aspect-[4/3] w-full relative bg-slate-100 overflow-hidden border-b border-brand-800/40">
                <img
                  src="/images/bihar-map.svg"
                  alt="Regional Map Highlighting Bihar Financing Coverage"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-3 right-3 bg-brand-900/95 text-accent-400 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md border border-accent-500/30">
                  {isHi ? '● सक्रिय क्षेत्र: बिहार (38 जिले)' : '● Available in Bihar (38 Districts)'}
                </span>
              </div>

              <div className="px-6 sm:px-8 pt-6">
                <span className="text-[10px] text-accent-400 font-bold uppercase tracking-wider block">
                  {isHi ? 'समर्पित कार्यक्षेत्र' : 'Dedicated Territory'}
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  {isHi ? 'पैन-बिहार कार्यक्षेत्र' : 'Bihar State Operations'}
                </h3>
              </div>

              <div className="p-6 sm:p-8 pt-4 space-y-4">
                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex justify-between items-baseline gap-3 py-2 border-b border-brand-800/60">
                    <span className="text-slate-400 shrink-0">{isHi ? 'कार्य क्षेत्र' : 'Coverage'}</span>
                    <span className="font-semibold text-white text-right">{isHi ? 'बिहार के सभी 38 जिले' : 'All 38 Districts of Bihar'}</span>
                  </div>
                  <div className="flex justify-between items-baseline gap-3 py-2 border-b border-brand-800/60">
                    <span className="text-slate-400 shrink-0">{isHi ? 'संपर्क अधिकारी' : 'Principal Director'}</span>
                    <span className="font-semibold text-white text-right">Gopikant Jha</span>
                  </div>
                  <div className="flex justify-between items-baseline gap-3 py-2 border-b border-brand-800/60">
                    <span className="text-slate-400 shrink-0">{isHi ? 'लोन सीमा' : 'Facility Range'}</span>
                    <span className="font-semibold text-accent-400 font-bold text-right">
                      {isHi ? '₹10 लाख से ₹1 करोड़' : '₹10 Lakh to ₹1 Crore'}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline gap-3 py-2 border-b border-brand-800/60">
                    <span className="text-slate-400 shrink-0">{isHi ? 'प्रमुख उद्योग' : 'Key Business Clusters'}</span>
                    <span className="font-semibold text-white text-right">
                      {isHi ? 'राइस मिल, एग्रो, थोक व FMCG' : 'Rice Mills, Agro, Wholesale, FMCG'}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline gap-3 py-2">
                    <span className="text-slate-400 shrink-0">{isHi ? 'मॉडल' : 'Institutional Model'}</span>
                    <span className="font-semibold text-white text-right">
                      {isHi ? 'अधिकृत मल्टी-लेंडर DSA' : 'Authorized Multi-Lender DSA'}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/apply"
                    className="w-full py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-accent-600/30 transition-all"
                  >
                    <span>{isHi ? 'लोन मूल्यांकन शुरू करें' : 'Begin Loan Assessment'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F – EMI CALCULATOR */}
      <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200" id="calculator">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
              {isHi ? 'वित्तीय योजना उपकरण' : 'Financial Planning Tool'}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
              {isHi ? 'बिज़नेस लोन EMI कैलकुलेटर' : 'Business Loan EMI Calculator'}
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              {isHi
                ? 'अपनी आवश्यक लोन राशि के अनुसार अनुमानित मासिक किस्त (EMI), कुल ब्याज और कुल भुगतान राशि की गणना करें।'
                : 'Calculate your projected monthly instalment, total interest, and total repayment obligation based on your required funding amount.'}
            </p>
          </div>

          <EmiCalculator initialAmount={2500000} initialRate={13.5} initialTenure={36} />
        </div>
      </section>

      {/* SECTION G – LEAD CTA BANNER */}
      <section className="py-12 sm:py-14 bg-brand-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-r from-brand-900 to-brand-800 rounded-3xl p-8 sm:p-12 border border-brand-700/60 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold text-accent-400 uppercase tracking-wider block mb-2">
                {isHi ? 'तेज़ एवं सुरक्षित प्रक्रिया' : 'Fast & Secure Process'}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {isHi ? 'क्या आप अपने व्यापार के लिए बिज़नेस लोन चाहते हैं?' : 'Ready to Explore Business Finance for Your Enterprise?'}
              </h2>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {isHi
                  ? 'हमारा 5-चरणीय ऑनलाइन आवेदन पूरा करें। बिना किसी अग्रिम शुल्क के हम आपको उपयुक्त बैंकों व NBFCs से जोड़ते हैं।'
                  : 'Complete our comprehensive 5-step online enquiry. We connect you with suitable associated institutional lending partners with zero upfront charges.'}
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <Link
                href="/apply"
                className="px-8 py-4 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-sm text-center shadow-lg shadow-accent-600/30 transition-all hover:-translate-y-0.5"
              >
                {isHi ? 'ऑनलाइन आवेदन शुरू करें' : 'Start Multi-Step Application'}
              </Link>
              <Link
                href="/contact"
                className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm text-center border border-white/20 transition-all"
              >
                {isHi ? 'सलाहकार टीम से जुड़ें' : 'Contact Advisory Office'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION H – BUSINESS FINANCE RESOURCES (BLOG) */}
      <section className="py-12 sm:py-16 bg-white" id="resources">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
                {isHi ? 'ज्ञान एवं मार्गदर्शन' : 'Knowledge & Insights'}
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
                {isHi ? 'बिज़नेस फाइनेंस एवं MSME गाइड्स' : 'Business Finance & MSME Guides'}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                {isHi
                  ? 'बिहार में लोन दस्तावेज़, पात्रता और कैश फ्लो प्रबंधन से जुड़े उपयोगी लेख।'
                  : 'Essential guides to navigating loan documentation, eligibility, and cash flow management in Bihar.'}
              </p>
            </div>
            <Link
              href="/blog"
              className="text-xs font-bold text-brand-900 hover:text-accent-600 flex items-center gap-1 transition-colors self-start sm:self-auto"
            >
              <span>{isHi ? 'सभी लेख देखें' : 'View All Articles'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.slice(0, 3).map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                {post.coverImage && (
                  <div className="h-44 w-full overflow-hidden bg-slate-100">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span className="font-semibold text-accent-700 bg-accent-50 px-2.5 py-0.5 rounded-lg">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-[11px]">
                      <Clock className="w-3 h-3" /> {post.readTimeMinutes} {isHi ? 'मिनट पढ़ें' : 'min read'}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-brand-900 hover:text-accent-600 transition-colors mb-3 line-clamp-2">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-6 flex-1 line-clamp-3">
                    {post.summary}
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <span className="text-[11px] text-slate-400 font-medium">{isHi ? 'लेखक:' : 'By'} {post.author}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-bold text-brand-900 hover:text-accent-600 flex items-center gap-1"
                    >
                      <span>{isHi ? 'गाइड पढ़ें' : 'Read Guide'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I – CUSTOMER TESTIMONIALS */}
      <TestimonialsSection testimonials={testimonials} />

      {/* SECTION J – FAQ */}
      <section className="py-12 sm:py-16 bg-white" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
              {isHi ? 'सामान्य प्रश्न (FAQ)' : 'Frequently Asked Questions'}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
              {isHi ? 'बिज़नेस लोन से जुड़े सवालों के स्पष्ट जवाब' : 'Clear Answers About Business Financing'}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {isHi ? 'बिहार में बिज़नेस लोन पात्रता और प्रक्रिया से जुड़ी पारदर्शी जानकारी।' : 'Honest, transparent guidance regarding business loan eligibility and processing in Bihar.'}
            </p>
          </div>

          <FaqAccordion items={isHi ? HOME_FAQS_HI : HOME_FAQS_EN} />
        </div>
      </section>
    </div>
  );
}
