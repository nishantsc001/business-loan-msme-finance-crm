import React from 'react';
import Link from 'next/link';
import { 
  Building2, 
  ArrowRight, 
  Phone, 
  ShieldCheck, 
  CheckCircle2, 
  Layers, 
  TrendingUp, 
  Clock, 
  FileCheck2, 
  MapPin, 
  HelpCircle, 
  ArrowUpRight,
  Landmark,
  Briefcase
} from 'lucide-react';
import { COMPANY_CONFIG, LOAN_PRODUCTS } from '@/lib/config';
import { BIHAR_DISTRICTS } from '@/lib/bihar-data';
import { ProductCard } from '@/components/ProductCard';
import { EmiCalculator } from '@/components/EmiCalculator';
import { FaqAccordion, FaqItem } from '@/components/FaqAccordion';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { getAllBlogPosts, getTestimonials } from '@/lib/db';

const HOME_FAQS: FaqItem[] = [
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

export default async function HomePage() {
  const blogs = await getAllBlogPosts(true);
  const testimonials = await getTestimonials(true);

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
                <span>Direct Selling Agent (DSA) • Pan-Bihar Coverage</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight sm:leading-tight">
                Business Funding That Moves Your Business Forward
              </h1>

              {/* Subheadline with 1 Crore */}
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                Explore business financing solutions from <strong className="text-white font-semibold">₹10 lakh to ₹1 Crore</strong> for business expansion, working capital, machinery purchases, and seasonal inventory across Bihar.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-accent-600/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Check Loan Options</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm sm:text-base border border-white/20 backdrop-blur-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-accent-400" />
                  <span>Talk to Our Advisory Team</span>
                </Link>
              </div>

              {/* Trust Points */}
              <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">₹10L - ₹1 Cr</span>
                  <span className="text-[11px] text-slate-400">Financing Range</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">Multiple</span>
                  <span className="text-xs text-slate-400">Partner Banks & NBFCs</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-white">38 Districts</span>
                  <span className="text-xs text-slate-400">Entire Bihar Coverage</span>
                </div>
                <div>
                  <span className="block text-xl sm:text-2xl font-black text-accent-400">₹0 Upfront</span>
                  <span className="text-xs text-slate-400">Zero Processing Charges</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-brand-900/40 backdrop-blur-md">
                <img
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80"
                  alt="Business meeting and enterprise finance consultation"
                  className="w-full h-80 sm:h-96 object-cover object-center brightness-90 contrast-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/30 to-transparent" />

                {/* Floating Badge 1 - Top Left */}
                <div className="absolute top-4 left-4 bg-brand-950/80 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-xl text-xs font-semibold text-white shadow-lg flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-400" />
                  <span>Financing Upto ₹1 Crore</span>
                </div>

                {/* Floating Badge 2 - Bottom Content */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-xs space-y-1.5 shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">Pan-Bihar Operational Network</span>
                    <span className="text-[10px] uppercase font-bold text-accent-400 bg-accent-500/20 px-2 py-0.5 rounded">
                      Direct Selling Agent
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-snug">
                    Assisting manufacturers, rice mills, wholesalers, and traders across all 38 districts of Bihar.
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
            <strong>Transparency Notice:</strong> {COMPANY_CONFIG.name} is a professional Direct Selling Agent (DSA). We facilitate loan applications through RBI-regulated institutional lenders. Final approval, rates, and disbursements depend exclusively on lender verification.
          </span>
        </div>
      </div>

      {/* SECTION C – LOAN PRODUCTS */}
      <section className="py-12 sm:py-16 bg-white" id="products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-600 bg-accent-50 px-3 py-1 rounded-full">
              Structured Funding Options
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
              Financing Solutions Designed for Your Enterprise
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Whether you run a rice mill in Rohtas, a wholesale dealership in Patna, a textile store in Gaya, or a fruit processing plant in Muzaffarpur, we assist you in finding suitable financing options.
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
              Transparent 4-Step Process
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
              How the Loan Facilitation Works
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Clear, step-by-step guidance without hidden terms or false guarantees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8 relative">
            {/* Step 1 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm relative flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-brand-900 text-white font-black text-lg flex items-center justify-center mb-5 shadow-md">
                01
              </div>
              <h3 className="text-base font-bold text-brand-900 mb-2">Submit Your Enquiry</h3>
              <p className="text-xs text-slate-600 leading-relaxed flex-1">
                Share your basic business information, required funding amount (₹10L - ₹1 Crore), and contact details through our secure portal.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-accent-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Takes only 2 minutes
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm relative flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-brand-900 text-white font-black text-lg flex items-center justify-center mb-5 shadow-md">
                02
              </div>
              <h3 className="text-base font-bold text-brand-900 mb-2">Requirement Assessment</h3>
              <p className="text-xs text-slate-600 leading-relaxed flex-1">
                Our dedicated loan manager connects to review your financial profile, GST turnover, banking track record, and operational requirements.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-accent-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Personalized consultation
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm relative flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-brand-900 text-white font-black text-lg flex items-center justify-center mb-5 shadow-md">
                03
              </div>
              <h3 className="text-base font-bold text-brand-900 mb-2">Explore Lending Partners</h3>
              <p className="text-xs text-slate-600 leading-relaxed flex-1">
                We identify suitable lending partner options among our associated institutional Banks & NBFCs matching your profile.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-accent-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Multi-lender comparison
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm relative flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-accent-600 text-white font-black text-lg flex items-center justify-center mb-5 shadow-md">
                04
              </div>
              <h3 className="text-base font-bold text-brand-900 mb-2">Evaluation & Decision</h3>
              <p className="text-xs text-slate-600 leading-relaxed flex-1">
                The institutional lender completes its legal, credit, and risk checks, communicating the sanction decision and disbursing directly to your account.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-accent-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Direct bank disbursement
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
                Professional Financial Intermediation
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight leading-tight">
                Why Bihar Business Owners Work With Us
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Navigating commercial business loans can be overwhelming with differing documentation demands, eligibility ratios, and branch follow-ups. We provide hands-on assistance every step of the way.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-900 flex items-center justify-center shrink-0 mt-0.5">
                    <Landmark className="w-5 h-5 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-900">Multiple Lending Partner Options</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      We match your specific profile with associated Public/Private Banks and leading NBFCs rather than restricting you to a single institution.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-900 flex items-center justify-center shrink-0 mt-0.5">
                    <FileCheck2 className="w-5 h-5 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-900">Dedicated Application Assistance</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      Our experienced credit team helps curate your ITRs, GST filings, and bank statements to minimize unnecessary lender queries.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-900 flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-5 h-5 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-900">Transparent Communication & Zero Upfront Fees</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      No deceptive promises or fake approval guarantees. We never charge advance advisory fees to borrowers.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-900 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-900">Pan-Bihar Service Coverage</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      Dedicated doorstep and digital assistance across all 38 districts of Bihar with local relationship managers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Box */}
            <div className="bg-gradient-to-br from-brand-950 to-brand-900 rounded-3xl overflow-hidden text-white relative shadow-2xl border border-brand-800">
              <div className="h-44 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80"
                  alt="Enterprise business growth in Bihar"
                  className="w-full h-full object-cover brightness-75"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950 to-transparent" />
                <div className="absolute bottom-3 left-6">
                  <span className="text-[10px] text-accent-400 font-bold uppercase tracking-wider block">Dedicated Territory</span>
                  <h3 className="text-xl font-bold text-white">Bihar State Operations</h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex justify-between py-2 border-b border-brand-800/60">
                    <span className="text-slate-400">Headquarters</span>
                    <span className="font-semibold text-white">Gaya, Bihar</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-brand-800/60">
                    <span className="text-slate-400">Regional Coordination Office</span>
                    <span className="font-semibold text-white">Fraser Road, Patna</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-brand-800/60">
                    <span className="text-slate-400">Facility Range</span>
                    <span className="font-semibold text-accent-400 font-bold">₹10 Lakh to ₹1 Crore</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-brand-800/60">
                    <span className="text-slate-400">Key Business Clusters</span>
                    <span className="font-semibold text-white">Rice Mills, Agro, Wholesale, FMCG</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-slate-400">Institutional Model</span>
                    <span className="font-semibold text-white">Authorized Multi-Lender DSA</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/apply"
                    className="w-full py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-accent-600/30 transition-all"
                  >
                    <span>Begin Loan Assessment</span>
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
              Financial Planning Tool
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-900 tracking-tight">
              Business Loan EMI Calculator
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Calculate your projected monthly instalment, total interest, and total repayment obligation based on your required funding amount.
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
                Fast & Secure Process
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Ready to Explore Business Finance for Your Enterprise?
              </h2>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Complete our comprehensive 5-step online enquiry. We connect you with suitable associated institutional lending partners with zero upfront charges.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <Link
                href="/apply"
                className="px-8 py-4 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-sm text-center shadow-lg shadow-accent-600/30 transition-all hover:-translate-y-0.5"
              >
                Start Multi-Step Application
              </Link>
              <Link
                href="/contact"
                className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm text-center border border-white/20 transition-all"
              >
                Contact Advisory Office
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
                Knowledge & Insights
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
                Business Finance & MSME Guides
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Essential guides to navigating loan documentation, eligibility, and cash flow management in Bihar.
              </p>
            </div>
            <Link
              href="/blog"
              className="text-xs font-bold text-brand-900 hover:text-accent-600 flex items-center gap-1 transition-colors self-start sm:self-auto"
            >
              <span>View All Articles</span>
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
                      <Clock className="w-3 h-3" /> {post.readTimeMinutes} min read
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
                    <span className="text-[11px] text-slate-400 font-medium">By {post.author}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-bold text-brand-900 hover:text-accent-600 flex items-center gap-1"
                    >
                      <span>Read Guide</span>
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
              Frequently Asked Questions
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
              Clear Answers About Business Financing
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Honest, transparent guidance regarding business loan eligibility and processing in Bihar.
            </p>
          </div>

          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>
    </div>
  );
}
